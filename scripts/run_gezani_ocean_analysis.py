import argparse
import io
import json
import math
import os
import shutil
import tempfile
import zipfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

import cdsapi
import copernicusmarine
import numpy as np
import pandas as pd
import requests
import xarray as xr


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "data" / "gezani-ocean-analysis.json"
CMEMS_DATASET = "cmems_mod_glo_phy_my_0.083deg_P1D-m"
CMEMS_URL = "https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_PHY_001_030/description"
NOAA_URL = "https://coastwatch.noaa.gov/erddap/griddap/noaacwNPPN20S3ASCIDINEOF2kmDaily"
NOAA_PRODUCT_URL = "https://coastwatch.noaa.gov/erddap/info/noaacwNPPN20S3ASCIDINEOF2kmDaily/index.html"
ERA5_URL = "https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels"
PHASES = {
    "PRE": ("2026-02-08", "2026-02-09"),
    "CYCLONE": ("2026-02-10", "2026-02-16"),
    "POST": ("2026-02-17", "2026-02-18"),
}
STATIONS = {
    "Beira": (-19.8, 34.9),
    "Inhambane/Tofo": (-23.9, 35.5),
    "Xai-Xai": (-25.0, 33.6),
    "Maputo": (-25.9, 32.6),
}
AREA = {"west": 30, "east": 42, "north": -10, "south": -26}


def phase_masks(times):
    index = pd.DatetimeIndex(pd.to_datetime(times, utc=True))
    masks = {}
    for phase, (start, end) in PHASES.items():
        start_time = pd.Timestamp(f"{start}T00:00:00Z")
        end_time = pd.Timestamp(f"{end}T00:00:00Z") + pd.Timedelta(days=1)
        masks[phase] = np.asarray((index >= start_time) & (index < end_time))
    return index, masks


def find_coordinate(dataset, choices):
    for name in choices:
        if name in dataset.coords or name in dataset.dims:
            return name
    raise ValueError(f"Dataset has none of the required coordinates: {', '.join(choices)}")


def distance_km(latitude, longitude, target_latitude, target_longitude):
    lat_km = (latitude - target_latitude) * 111.32
    lon_km = (longitude - target_longitude) * 111.32 * math.cos(math.radians(target_latitude))
    return math.hypot(lat_km, lon_km)


def choose_grid_cell(latitudes, longitudes, valid, phase_mask_map, target, radius_km):
    target_latitude, target_longitude = target
    candidates = []
    for lat_index, latitude in enumerate(latitudes):
        for lon_index, longitude in enumerate(longitudes):
            distance = distance_km(latitude, longitude, target_latitude, target_longitude)
            if distance > radius_km:
                continue
            point_valid = valid[:, lat_index, lon_index]
            phase_counts = {
                phase: int(np.count_nonzero(point_valid & mask))
                for phase, mask in phase_mask_map.items()
            }
            if all(count > 0 for count in phase_counts.values()):
                candidates.append((distance, -sum(phase_counts.values()), lat_index, lon_index))
    if not candidates:
        return None
    distance, _, lat_index, lon_index = min(candidates)
    return {
        "latitude_index": lat_index,
        "longitude_index": lon_index,
        "latitude": float(latitudes[lat_index]),
        "longitude": float(longitudes[lon_index]),
        "distance_from_requested_km": round(distance, 2),
    }


def round_or_none(value, digits=3):
    if value is None or not np.isfinite(value):
        return None
    return round(float(value), digits)


def reduce_grid(values, mask, mode="mean"):
    selected = values[mask]
    if not selected.shape[0]:
        return np.full(values.shape[1:], np.nan, dtype=float)
    valid = np.isfinite(selected)
    if mode == "max":
        reduced = np.max(np.where(valid, selected, -np.inf), axis=0)
        reduced[~np.any(valid, axis=0)] = np.nan
        return reduced
    counts = np.sum(valid, axis=0)
    totals = np.sum(np.where(valid, selected, 0), axis=0)
    return np.divide(
        totals,
        counts,
        out=np.full(totals.shape, np.nan, dtype=float),
        where=counts > 0,
    )


def sampled_grid(latitudes, longitudes, stride):
    latitude_indices = np.arange(0, len(latitudes), stride)
    longitude_indices = np.arange(0, len(longitudes), stride)
    if latitude_indices[-1] != len(latitudes) - 1:
        latitude_indices = np.append(latitude_indices, len(latitudes) - 1)
    if longitude_indices[-1] != len(longitudes) - 1:
        longitude_indices = np.append(longitude_indices, len(longitudes) - 1)
    grid = {
        "latitudes": [round(float(latitudes[index]), 5) for index in latitude_indices],
        "longitudes": [round(float(longitudes[index]), 5) for index in longitude_indices],
        "resolution_degrees": round(
            stride * float(np.median(np.abs(np.diff(longitudes)))),
            4,
        ) if len(longitudes) > 1 else None,
    }
    return grid, latitude_indices, longitude_indices


def serialize_grid(values, latitude_indices, longitude_indices, digits=3):
    sampled = values[np.ix_(latitude_indices, longitude_indices)]
    return [
        [round_or_none(value, digits) for value in row]
        for row in sampled
    ]


def build_phase_maps(times, latitudes, longitudes, fields, stride=1, modes=None):
    _, phase_masks_by_name = phase_masks(times)
    grid, latitude_indices, longitude_indices = sampled_grid(latitudes, longitudes, stride)
    phase_data = {}
    for phase, mask in phase_masks_by_name.items():
        phase_data[phase] = {
            name: serialize_grid(
                reduce_grid(values, mask, mode=(modes or {}).get(name, "mean")),
                latitude_indices,
                longitude_indices,
            )
            for name, values in fields.items()
        }

    return {
        "grid": grid,
        "phases": phase_data,
    }


def build_daily_max_maps(times, latitudes, longitudes, values, start_date, end_date, stride=2):
    index = pd.DatetimeIndex(pd.to_datetime(times, utc=True))
    grid, latitude_indices, longitude_indices = sampled_grid(latitudes, longitudes, stride)
    daily_maps = {}
    for day in pd.date_range(start_date, end_date, freq="D", tz="UTC"):
        day_key = day.strftime("%Y-%m-%d")
        daily_mask = np.asarray(index.strftime("%Y-%m-%d") == day_key)
        daily_maps[day_key] = serialize_grid(
            reduce_grid(values, daily_mask, mode="max"),
            latitude_indices,
            longitude_indices,
        )
    return {"grid": grid, "daily_max_c": daily_maps}


def build_sst_anomaly_maps(times, latitudes, longitudes, sea_surface_temperature, stride=2):
    _, masks = phase_masks(times)
    grid, latitude_indices, longitude_indices = sampled_grid(latitudes, longitudes, stride)
    phase_means = {
        phase: reduce_grid(sea_surface_temperature, mask)
        for phase, mask in masks.items()
    }
    pre_cyclone = phase_means["PRE"]
    anomalies = {}
    for phase in ("CYCLONE", "POST"):
        phase_mean = phase_means[phase]
        valid = np.isfinite(phase_mean) & np.isfinite(pre_cyclone)
        anomaly = np.where(valid, phase_mean - pre_cyclone, np.nan)
        anomalies[f"{phase}_MINUS_PRE"] = serialize_grid(
            anomaly,
            latitude_indices,
            longitude_indices,
            digits=2,
        )
    return {
        "grid": grid,
        "phase_mean_c": {
            phase: serialize_grid(values, latitude_indices, longitude_indices, digits=2)
            for phase, values in phase_means.items()
        },
        "anomalies_c": anomalies,
        "anomaly_definition": "CYCLONE or POST phase-mean ERA5 SST minus PRE phase-mean ERA5 SST.",
    }


def wave_energy_density(significant_wave_height):
    return (1025 * 9.81 / 16) * np.square(significant_wave_height)


def physical_daily_series(times, temperature, u_current, v_current):
    records = []
    for position, timestamp in enumerate(times):
        if not (PHASES["PRE"][0] <= timestamp.strftime("%Y-%m-%d") <= PHASES["POST"][1]):
            continue
        temp = temperature[position]
        u_value = u_current[position]
        v_value = v_current[position]
        records.append({
            "date": timestamp.strftime("%Y-%m-%d"),
            "sst_c": round_or_none(temp, 2),
            "u_mean_ms": round_or_none(u_value, 3),
            "v_mean_ms": round_or_none(v_value, 3),
            "current_speed_ms": round_or_none(
                math.hypot(u_value, v_value) if np.isfinite(u_value) and np.isfinite(v_value) else None,
                3,
            ),
        })
    return records


def summarize_physical_point(times, temperature, u_current, v_current):
    _, masks = phase_masks(times)
    valid = np.isfinite(temperature) & np.isfinite(u_current) & np.isfinite(v_current)
    result = {}
    for phase, phase_mask in masks.items():
        selected = phase_mask & valid
        if not np.any(selected):
            result[phase] = {
                "temperature_c": None,
                "u_mean_ms": None,
                "v_mean_ms": None,
                "mean_current_speed_ms": None,
                "vector_mean_speed_ms": None,
                "samples": 0,
            }
            continue
        selected_u = u_current[selected]
        selected_v = v_current[selected]
        mean_u = float(np.mean(selected_u))
        mean_v = float(np.mean(selected_v))
        result[phase] = {
            "temperature_c": round_or_none(np.mean(temperature[selected]), 2),
            "u_mean_ms": round_or_none(mean_u, 3),
            "v_mean_ms": round_or_none(mean_v, 3),
            "mean_current_speed_ms": round_or_none(np.mean(np.hypot(selected_u, selected_v)), 3),
            "vector_mean_speed_ms": round_or_none(math.hypot(mean_u, mean_v), 3),
            "samples": int(np.count_nonzero(selected)),
        }
    return result


def summarize_chlorophyll(frame, target, radius_km):
    frame = frame.copy()
    frame["time"] = pd.to_datetime(frame["time"], utc=True, errors="coerce")
    frame["chlor_a"] = pd.to_numeric(frame["chlor_a"], errors="coerce")
    frame = frame.dropna(subset=["time", "latitude", "longitude"])
    frame["chlor_a"] = frame["chlor_a"].where(
        np.isfinite(frame["chlor_a"]) & (frame["chlor_a"] > 0)
    )
    candidates = []
    for (latitude, longitude), group in frame.groupby(["latitude", "longitude"], sort=False):
        group = group.sort_values("time")
        group_times = pd.DatetimeIndex(group["time"])
        group_valid = group["chlor_a"].notna().to_numpy()
        counts = {}
        for phase, (start, end) in PHASES.items():
            start_time = pd.Timestamp(f"{start}T00:00:00Z")
            end_time = pd.Timestamp(f"{end}T00:00:00Z") + pd.Timedelta(days=1)
            counts[phase] = int(np.count_nonzero(
                group_valid & np.asarray((group_times >= start_time) & (group_times < end_time))
            ))
        if all(count > 0 for count in counts.values()):
            distance = distance_km(float(latitude), float(longitude), *target)
            if distance <= radius_km:
                candidates.append((distance, -sum(counts.values()), float(latitude), float(longitude), group))
    if not candidates:
        return None

    distance, _, latitude, longitude, selected = min(candidates, key=lambda item: item[:2])
    selected_times = pd.DatetimeIndex(selected["time"])
    selected_values = selected["chlor_a"].to_numpy(dtype=float)
    phases = {}
    for phase, (start, end) in PHASES.items():
        start_time = pd.Timestamp(f"{start}T00:00:00Z")
        end_time = pd.Timestamp(f"{end}T00:00:00Z") + pd.Timedelta(days=1)
        mask = np.asarray((selected_times >= start_time) & (selected_times < end_time))
        values = selected_values[mask]
        values = values[np.isfinite(values)]
        phases[phase] = {
            "mean_mg_m3": round_or_none(np.mean(values), 3) if values.size else None,
            "samples": int(values.size),
        }
    return {
        "status": "ok",
        "grid_coordinates": {
            "latitude": latitude,
            "longitude": longitude,
            "distance_from_requested_km": round(distance, 2),
        },
        "phases": phases,
        "daily_series": [
            {
                "date": timestamp.strftime("%Y-%m-%d"),
                "chlor_a_mg_m3": round_or_none(value, 3),
            }
            for timestamp, value in zip(selected_times, selected_values)
            if PHASES["PRE"][0] <= timestamp.strftime("%Y-%m-%d") <= PHASES["POST"][1]
        ],
    }


def summarize_wave_point(times, significant_wave_height, mean_wave_period):
    index, masks = phase_masks(times)
    valid = np.isfinite(significant_wave_height) & (significant_wave_height > 0)
    if not np.any(valid):
        return None

    def peak_for(mask):
        positions = np.flatnonzero(mask & valid)
        if not positions.size:
            return {"hs_max_m": None, "time_utc": None, "mean_wave_period_s": None}
        position = positions[int(np.argmax(significant_wave_height[positions]))]
        period = mean_wave_period[position] if mean_wave_period is not None else np.nan
        if not np.isfinite(period) or period < 0 or period >= 100:
            period = np.nan
        return {
            "hs_max_m": round_or_none(significant_wave_height[position], 2),
            "time_utc": index[position].isoformat().replace("+00:00", "Z"),
            "mean_wave_period_s": round_or_none(period, 2),
        }

    february_mask = (index >= pd.Timestamp("2026-02-01T00:00:00Z")) & (
        index < pd.Timestamp("2026-03-01T00:00:00Z")
    )
    return {
        "phases": {phase: peak_for(mask) for phase, mask in masks.items()},
        "february_max": peak_for(np.asarray(february_mask)),
        "daily_max_hs": [
            {"date": str(day), **peak_for(np.asarray(index.date == day))}
            for day in sorted(set(index.date))
            if np.any(np.asarray(index.date == day) & valid)
        ],
    }


def load_cmems(tmp_dir):
    username = os.environ.get("COPERNICUSMARINE_SERVICE_USERNAME")
    password = os.environ.get("COPERNICUSMARINE_SERVICE_PASSWORD")
    if not username or not password:
        raise RuntimeError(
            "Set COPERNICUSMARINE_SERVICE_USERNAME and COPERNICUSMARINE_SERVICE_PASSWORD "
            "as GitHub Actions secrets."
        )
    output_dir = Path(tmp_dir) / "cmems"
    output_dir.mkdir(parents=True, exist_ok=True)
    copernicusmarine.subset(
        dataset_id=CMEMS_DATASET,
        variables=["thetao", "uo", "vo"],
        minimum_longitude=AREA["west"],
        maximum_longitude=AREA["east"],
        minimum_latitude=AREA["south"],
        maximum_latitude=AREA["north"],
        start_datetime="2026-02-01T00:00:00",
        end_datetime="2026-02-28T23:59:59",
        minimum_depth=0,
        maximum_depth=1,
        output_filename="gezani_glorys.nc",
        output_directory=str(output_dir),
        disable_progress_bar=True,
    )
    file_path = output_dir / "gezani_glorys.nc"
    if not file_path.is_file():
        raise FileNotFoundError(f"Copernicus Marine did not create the expected file: {file_path}")
    return xr.open_dataset(file_path).load()


def analyze_physical(dataset):
    time_name = find_coordinate(dataset, ["time"])
    latitude_name = find_coordinate(dataset, ["latitude", "lat"])
    longitude_name = find_coordinate(dataset, ["longitude", "lon"])
    depth_name = next((name for name in ["depth", "deptht"] if name in dataset.dims), None)
    if depth_name:
        depths = np.asarray(dataset[depth_name].values, dtype=float)
        dataset = dataset.isel({depth_name: int(np.argmin(np.abs(depths - 0.5)))}, drop=True)

    temperature_variable = dataset["thetao"]
    temperature_units = str(temperature_variable.attrs.get("units", "")).lower()
    if temperature_units in {"k", "kelvin"}:
        temperature_variable = temperature_variable - 273.15
    elif "c" not in temperature_units:
        raise ValueError(f"Unexpected GLORYS thetao units: {temperature_units or 'missing'}")

    times = pd.DatetimeIndex(pd.to_datetime(dataset[time_name].values, utc=True))
    month_mask = np.asarray(
        (times >= pd.Timestamp("2026-02-01T00:00:00Z"))
        & (times < pd.Timestamp("2026-03-01T00:00:00Z"))
    )
    if not np.any(month_mask):
        raise ValueError("GLORYS returned no samples for February 2026.")
    times = times[month_mask]
    temperature = temperature_variable.transpose(time_name, latitude_name, longitude_name).values[month_mask].astype(float)
    u_current = dataset["uo"].transpose(time_name, latitude_name, longitude_name).values[month_mask].astype(float)
    v_current = dataset["vo"].transpose(time_name, latitude_name, longitude_name).values[month_mask].astype(float)
    valid = np.isfinite(temperature) & np.isfinite(u_current) & np.isfinite(v_current)
    latitudes = np.asarray(dataset[latitude_name].values, dtype=float)
    longitudes = np.asarray(dataset[longitude_name].values, dtype=float)
    _, masks = phase_masks(times)
    results = {}
    physical_maps = build_phase_maps(
        times,
        latitudes,
        longitudes,
        {
            "sst_c": temperature,
            "current_speed_ms": np.hypot(u_current, v_current),
            "u_mean_ms": u_current,
            "v_mean_ms": v_current,
        },
        stride=3,
    )

    for name, target in STATIONS.items():
        cell = choose_grid_cell(latitudes, longitudes, valid, masks, target, 60)
        if not cell:
            results[name] = {
                "status": "no_valid_grid_cell",
                "reason": "No joint SST/current grid cell within 60 km has samples in all three phases.",
            }
            continue
        i = cell["latitude_index"]
        j = cell["longitude_index"]
        results[name] = {
            "status": "ok",
            "grid_coordinates": {
                "latitude": cell["latitude"],
                "longitude": cell["longitude"],
                "distance_from_requested_km": cell["distance_from_requested_km"],
            },
            "phases": summarize_physical_point(
                times, temperature[:, i, j], u_current[:, i, j], v_current[:, i, j]
            ),
            "daily_series": physical_daily_series(
                times, temperature[:, i, j], u_current[:, i, j], v_current[:, i, j]
            ),
        }
    return results, physical_maps


def fetch_chlorophyll_station(session, target):
    target_latitude, target_longitude = target
    start = "2026-02-08T12:00:00Z"
    end = "2026-02-18T12:00:00Z"
    for radius in (0.2, 0.6):
        query = (
            f"chlor_a[({start}):1:({end})][(0.0)]"
            f"[({target_latitude + radius:.4f}):1:({target_latitude - radius:.4f})]"
            f"[({target_longitude - radius:.4f}):1:({target_longitude + radius:.4f})]"
        )
        url = f"{NOAA_URL}.csv?{quote(query, safe='(),:')}"
        response = session.get(url, timeout=90)
        response.raise_for_status()
        frame = pd.read_csv(io.StringIO(response.text), skiprows=[1])
        required = {"time", "latitude", "longitude", "chlor_a"}
        missing = required.difference(frame.columns)
        if missing:
            raise ValueError(f"NOAA ERDDAP response is missing columns: {', '.join(sorted(missing))}")
        frame["latitude"] = pd.to_numeric(frame["latitude"], errors="coerce")
        frame["longitude"] = pd.to_numeric(frame["longitude"], errors="coerce")
        selected = summarize_chlorophyll(frame, target, radius * 111.32)
        if selected:
            selected["source_url"] = url
            selected["search_radius_km"] = round(radius * 111.32, 1)
            return selected
    return {
        "status": "no_valid_grid_cell",
        "reason": f"No valid DINEOF pixel within {0.6 * 111.32:.1f} km has samples in every phase.",
    }


def fetch_chlorophyll_map(session):
    start = "2026-02-08T12:00:00Z"
    end = "2026-02-18T12:00:00Z"
    stride = 12
    query = (
        f"chlor_a[({start}):1:({end})][(0.0)]"
        f"[({AREA['north']}):{stride}:({AREA['south']})]"
        f"[({AREA['west']}):{stride}:({AREA['east']})]"
    )
    url = f"{NOAA_URL}.csv?{quote(query, safe='(),:')}"
    response = session.get(url, timeout=180)
    response.raise_for_status()
    frame = pd.read_csv(io.StringIO(response.text), skiprows=[1])
    required = {"time", "latitude", "longitude", "chlor_a"}
    missing = required.difference(frame.columns)
    if missing:
        raise ValueError(f"NOAA map response is missing columns: {', '.join(sorted(missing))}")
    frame["time"] = pd.to_datetime(frame["time"], utc=True, errors="coerce")
    for column in ("latitude", "longitude", "chlor_a"):
        frame[column] = pd.to_numeric(frame[column], errors="coerce")
    frame["chlor_a"] = frame["chlor_a"].where(
        np.isfinite(frame["chlor_a"]) & (frame["chlor_a"] > 0)
    )
    frame = frame.dropna(subset=["time", "latitude", "longitude"])
    latitudes = sorted(frame["latitude"].unique())
    longitudes = sorted(frame["longitude"].unique())
    _, phase_masks_by_name = phase_masks(frame["time"])
    phase_data = {}

    for phase, mask in phase_masks_by_name.items():
        selected = frame.loc[mask].dropna(subset=["chlor_a"])
        if selected.empty:
            matrix = np.full((len(latitudes), len(longitudes)), np.nan)
        else:
            averaged = selected.groupby(["latitude", "longitude"])["chlor_a"].mean()
            matrix = averaged.unstack("longitude").reindex(
                index=latitudes,
                columns=longitudes,
            ).to_numpy(dtype=float)
        phase_data[phase] = {
            "chlor_a_mg_m3": [
                [round_or_none(value, 3) for value in row]
                for row in matrix
            ]
        }

    return {
        "grid": {
            "latitudes": [round(float(value), 5) for value in latitudes],
            "longitudes": [round(float(value), 5) for value in longitudes],
            "resolution_degrees": round(
                stride * float(np.median(np.diff(longitudes))),
                4,
            ) if len(longitudes) > 1 else None,
        },
        "phases": phase_data,
        "source_url": url,
        "native_stride": stride,
    }


def load_chlorophyll():
    session = requests.Session()
    session.headers.update({"User-Agent": "Marineink-Gezani-Analysis/1.0"})
    stations = {
        name: fetch_chlorophyll_station(session, target)
        for name, target in STATIONS.items()
    }
    return stations, fetch_chlorophyll_map(session)


def normalize_era5_netcdf(download_path):
    download_path = Path(download_path)
    if not zipfile.is_zipfile(download_path):
        return download_path

    with zipfile.ZipFile(download_path) as archive:
        netcdf_members = [
            member
            for member in archive.infolist()
            if not member.is_dir() and Path(member.filename).suffix.lower() == ".nc"
        ]
        if not netcdf_members:
            raise ValueError("The CDS archive does not contain any NetCDF files.")
        extracted_paths = []
        for index, member in enumerate(netcdf_members):
            suffix = "extracted" if len(netcdf_members) == 1 else f"part_{index}"
            extracted_path = download_path.with_name(f"{download_path.stem}_{suffix}.nc")
            with archive.open(member) as source, extracted_path.open("wb") as destination:
                shutil.copyfileobj(source, destination)
            extracted_paths.append(extracted_path)
    if len(extracted_paths) == 1:
        return extracted_paths[0]

    merged_path = download_path.with_name(f"{download_path.stem}_merged.nc")
    datasets = [xr.open_dataset(path) for path in extracted_paths]
    try:
        merged = xr.merge(datasets, compat="no_conflicts", join="outer")
        merged.to_netcdf(merged_path)
    finally:
        for dataset in datasets:
            dataset.close()
    return merged_path


def load_era5(tmp_dir):
    api_key = os.environ.get("CDS_API_KEY")
    if not api_key:
        raise RuntimeError("Set CDS_API_KEY as a GitHub Actions secret.")
    output_path = Path(tmp_dir) / "gezani_era5_waves.nc"
    client = cdsapi.Client(
        url=os.environ.get("CDS_API_URL", "https://cds.climate.copernicus.eu/api"),
        key=api_key,
    )
    client.retrieve(
        "reanalysis-era5-single-levels",
        {
            "product_type": ["reanalysis"],
            "variable": [
                "significant_height_of_combined_wind_waves_and_swell",
                "mean_wave_period",
                "sea_surface_temperature",
            ],
            "year": ["2026"],
            "month": ["02"],
            "day": [f"{day:02d}" for day in range(1, 29)],
            "time": [f"{hour:02d}:00" for hour in range(24)],
            "area": [-10, 30, -26, 42],
            "data_format": "netcdf",
        },
        str(output_path),
    )
    if not output_path.is_file():
        raise FileNotFoundError(f"CDS did not create the expected file: {output_path}")
    netcdf_path = normalize_era5_netcdf(output_path)
    return xr.open_dataset(netcdf_path).load()


def analyze_waves(dataset):
    time_name = find_coordinate(dataset, ["time", "valid_time"])
    latitude_name = find_coordinate(dataset, ["latitude", "lat"])
    longitude_name = find_coordinate(dataset, ["longitude", "lon"])
    hs_name = next(
        (name for name in ["swh", "significant_height_of_combined_wind_waves_and_swell"] if name in dataset.data_vars),
        None,
    )
    if not hs_name:
        raise ValueError("ERA5 NetCDF does not contain significant wave height (swh).")
    period_name = next(
        (name for name in ["mwp", "mean_wave_period"] if name in dataset.data_vars),
        None,
    )
    sst_name = next(
        (name for name in ["sst", "sea_surface_temperature"] if name in dataset.data_vars),
        None,
    )
    if not sst_name:
        raise ValueError("ERA5 NetCDF does not contain sea-surface temperature (sst).")

    times = pd.DatetimeIndex(pd.to_datetime(dataset[time_name].values, utc=True))
    hs = dataset[hs_name].squeeze(drop=True).transpose(time_name, latitude_name, longitude_name).values.astype(float)
    period = None
    if period_name:
        period = dataset[period_name].squeeze(drop=True).transpose(time_name, latitude_name, longitude_name).values.astype(float)
    sea_surface_temperature = dataset[sst_name]
    sst_units = str(sea_surface_temperature.attrs.get("units", "")).lower()
    if sst_units in {"k", "kelvin"}:
        sea_surface_temperature = sea_surface_temperature - 273.15
    elif "c" not in sst_units:
        raise ValueError(f"Unexpected ERA5 sea-surface temperature units: {sst_units or 'missing'}")
    sea_surface_temperature = sea_surface_temperature.squeeze(drop=True).transpose(
        time_name,
        latitude_name,
        longitude_name,
    ).values.astype(float)
    sea_surface_temperature = np.where(
        np.isfinite(sea_surface_temperature)
        & (sea_surface_temperature >= -5)
        & (sea_surface_temperature <= 45),
        sea_surface_temperature,
        np.nan,
    )
    hs = np.where(np.isfinite(hs) & (hs >= 0) & (hs < 100), hs, np.nan)
    if period is not None:
        period = np.where(np.isfinite(period) & (period >= 0) & (period < 100), period, np.nan)
    valid = np.isfinite(hs) & (hs > 0)
    latitudes = np.asarray(dataset[latitude_name].values, dtype=float)
    longitudes = np.asarray(dataset[longitude_name].values, dtype=float)
    _, masks = phase_masks(times)
    results = {}
    wave_energy = wave_energy_density(hs)
    waves_maps = build_phase_maps(
        times,
        latitudes,
        longitudes,
        {
            "hs_mean_m": hs,
            "hs_max_m": hs,
            "wave_energy_max_j_m2": wave_energy,
            "mean_wave_period_s": period if period is not None else np.full_like(hs, np.nan),
        },
        # ERA5 wave data is 0.5°; the merged SST grid inserts 0.25° coordinates.
        stride=2,
        modes={"hs_max_m": "max", "wave_energy_max_j_m2": "max"},
    )
    era5_sst_maps = build_sst_anomaly_maps(
        times,
        latitudes,
        longitudes,
        sea_surface_temperature,
    )
    era5_sst_maps.update(build_daily_max_maps(
        times,
        latitudes,
        longitudes,
        sea_surface_temperature,
        PHASES["PRE"][0],
        PHASES["POST"][1],
    ))

    for name, target in STATIONS.items():
        cell = choose_grid_cell(latitudes, longitudes, valid, masks, target, 60)
        if not cell:
            results[name] = {
                "status": "no_valid_grid_cell",
                "reason": "No positive ERA5 wave-height grid cell within 60 km has data in all three phases.",
            }
            continue
        i = cell["latitude_index"]
        j = cell["longitude_index"]
        summary = summarize_wave_point(
            times,
            hs[:, i, j],
            period[:, i, j] if period is not None else None,
        )
        if not summary:
            results[name] = {"status": "no_valid_wave_data"}
            continue
        results[name] = {
            "status": "ok",
            "grid_coordinates": {
                "latitude": cell["latitude"],
                "longitude": cell["longitude"],
                "distance_from_requested_km": cell["distance_from_requested_km"],
            },
            **summary,
        }
    return results, waves_maps, era5_sst_maps


def build_snapshot(physical, chlorophyll, waves, maps, generated_at=None):
    warnings = []
    stations = []
    for name, (latitude, longitude) in STATIONS.items():
        station = {
            "name": name,
            "requested_coordinates": {"latitude": latitude, "longitude": longitude},
            "physical": physical[name],
            "chlorophyll": chlorophyll[name],
            "waves": waves[name],
        }
        for product in ("physical", "chlorophyll", "waves"):
            if station[product].get("status") != "ok":
                warnings.append(f"{name}: {product} unavailable: {station[product].get('reason', 'no valid samples')}")
        stations.append(station)

    for product, label in (
        ("physical", "GLORYS"),
        ("chlorophyll", "NOAA chlorophyll"),
        ("waves", "ERA5 waves"),
        ("era5_sst", "ERA5 SST"),
    ):
        map_data = maps.get(product)
        if product == "era5_sst":
            grid_fields = [
                *map_data.get("daily_max_c", {}).values(),
                *map_data.get("phase_mean_c", {}).values(),
                *map_data.get("anomalies_c", {}).values(),
            ] if map_data else []
        else:
            grid_fields = [
                field
                for phase in (map_data or {}).get("phases", {}).values()
                for field in phase.values()
            ]
        has_values = any(
            value is not None
            for field in grid_fields
            for row in field
            for value in row
        )
        if not has_values:
            warnings.append(f"{label} regional map has no valid grid values.")

    wave_peaks = [
        (station["waves"]["february_max"]["hs_max_m"], station["waves"]["february_max"]["time_utc"], station["name"])
        for station in stations
        if station["waves"].get("status") == "ok" and station["waves"].get("february_max", {}).get("hs_max_m") is not None
    ]
    regional_peak = None
    if wave_peaks:
        height, time_utc, station_name = max(wave_peaks, key=lambda item: item[0])
        regional_peak = {
            "hs_max_m": height,
            "time_utc": time_utc,
            "reference_station": station_name,
            "scope": "maximum among the four reference-point grid cells, not the full regional domain",
            "reported_16_february_peak": "confirmed" if time_utc.startswith("2026-02-16") else "not_confirmed",
        }

    complete_products = sum(
        station[product].get("status") == "ok"
        for station in stations
        for product in ("physical", "chlorophyll", "waves")
    )
    total_products = len(stations) * 3
    return {
        "schema_version": 3,
        "status": "complete" if complete_products == total_products and len(warnings) == 0 else "partial",
        "generated_at": generated_at or datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "study_period": {"start": "2026-02-01", "end": "2026-02-28"},
        "phases": PHASES,
        "study_area": AREA,
        "sources": {
            "physical": {
                "name": "Copernicus Marine GLORYS12V1",
                "dataset_id": CMEMS_DATASET,
                "url": CMEMS_URL,
                "variables": ["thetao", "uo", "vo"],
                "sampling": "daily; depth nearest 0.5 m within the requested 0–1 m range",
            },
            "chlorophyll": {
                "name": "NOAA CoastWatch VIIRS / OLCI DINEOF",
                "dataset_id": "noaacwNPPN20S3ASCIDINEOF2kmDaily",
                "url": NOAA_PRODUCT_URL,
                "variable": "chlor_a",
                "units": "mg m-3",
                "limitation": "Daily gap-filled product; DINEOF may smooth short-lived features.",
            },
            "waves": {
                "name": "Copernicus Climate Change Service ERA5",
                "dataset": "reanalysis-era5-single-levels",
                "url": ERA5_URL,
                "variables": ["significant wave height (swh)", "mean wave period (mwp)", "sea-surface temperature (sst)"],
                "sampling": "hourly; nearest valid grid cell to each reference point",
                "wave_energy_method": "Derived energy density E = rho*g*Hs^2/16 using rho=1025 kg m-3 and g=9.81 m s-2.",
            },
            "era5_sst": {
                "name": "Copernicus Climate Change Service ERA5",
                "dataset": "reanalysis-era5-single-levels",
                "url": ERA5_URL,
                "variable": "sea-surface temperature (sst)",
                "sampling": "hourly; daily maximum maps and phase-mean anomaly comparisons",
                "anomaly_baseline": "Cyclone and post-cyclone phase means minus the pre-cyclone phase mean.",
            },
        },
        "wind_units": "m s-1",
        "wave_units": "m",
        "current_speed_note": "Mean current speed is the mean of pointwise vector magnitudes; vector-mean speed is computed from phase-mean U and V.",
        "wave_peak_check": regional_peak,
        "maps": maps,
        "map_note": "Spatial fields are gridded model/reanalysis values, not point observations. Grid spacing differs by source. ERA5 SST anomalies are phase means relative to PRE; wave energy is derived from ERA5 significant wave height.",
        "warnings": warnings,
        "stations": stations,
    }


def run_self_tests():
    with tempfile.TemporaryDirectory() as test_dir:
        download_path = Path(test_dir) / "cds-download.nc"
        with zipfile.ZipFile(download_path, "w") as archive:
            archive.writestr("nested/era5-data.nc", b"netcdf fixture")
            archive.writestr("README.txt", "CDS archive fixture")
        normalized_path = normalize_era5_netcdf(download_path)
        assert normalized_path.name == "cds-download_extracted.nc"
        assert normalized_path.read_bytes() == b"netcdf fixture"

        first_path = Path(test_dir) / "era5-waves.nc"
        second_path = Path(test_dir) / "era5-period.nc"
        coordinates = {
            "time": pd.to_datetime(["2026-02-08T00:00:00"]),
            "latitude": [-20.0],
            "longitude": [35.0],
        }
        xr.Dataset(
            {"swh": (("time", "latitude", "longitude"), np.asarray([[[2.5]]]))},
            coords=coordinates,
        ).to_netcdf(first_path)
        xr.Dataset(
            {"mwp": (("time", "latitude", "longitude"), np.asarray([[[8.0]]]))},
            coords=coordinates,
        ).to_netcdf(second_path)
        multi_file_archive = Path(test_dir) / "cds-multiple.nc"
        with zipfile.ZipFile(multi_file_archive, "w") as archive:
            archive.write(first_path, "nested/waves.nc")
            archive.write(second_path, "nested/period.nc")
        merged_path = normalize_era5_netcdf(multi_file_archive)
        with xr.open_dataset(merged_path) as merged:
            assert set(merged.data_vars) == {"swh", "mwp"}
            assert float(merged["swh"].values[0, 0, 0]) == 2.5
            assert float(merged["mwp"].values[0, 0, 0]) == 8.0

    times = pd.to_datetime([
        "2026-02-08T12:00:00Z", "2026-02-09T12:00:00Z",
        "2026-02-10T12:00:00Z", "2026-02-16T12:00:00Z",
        "2026-02-17T12:00:00Z", "2026-02-18T12:00:00Z",
        "2026-02-19T12:00:00Z",
    ], utc=True)
    index, masks = phase_masks(times)
    assert len(index) == 7
    assert [int(mask.sum()) for mask in masks.values()] == [2, 2, 2]

    physical = summarize_physical_point(
        times[:6],
        np.asarray([28, 29, 30, 31, 32, 33], dtype=float),
        np.asarray([3, -3, 0, 0, 3, 0], dtype=float),
        np.asarray([4, -4, 0, 0, 4, 0], dtype=float),
    )
    assert physical["PRE"]["samples"] == 2
    assert physical["PRE"]["mean_current_speed_ms"] == 5.0
    assert physical["PRE"]["vector_mean_speed_ms"] == 0.0
    assert physical["CYCLONE"]["temperature_c"] == 30.5
    daily = physical_daily_series(
        times[:6],
        np.asarray([28, 29, 30, 31, 32, 33], dtype=float),
        np.asarray([3, -3, 0, 0, 3, 0], dtype=float),
        np.asarray([4, -4, 0, 0, 4, 0], dtype=float),
    )
    assert daily[0]["date"] == "2026-02-08"
    assert daily[0]["current_speed_ms"] == 5.0

    sample_maps = build_phase_maps(
        times[:6],
        np.asarray([-20.0, -20.1]),
        np.asarray([35.0, 35.1]),
        {"sst_c": np.arange(24, dtype=float).reshape(6, 2, 2)},
    )
    assert sample_maps["phases"]["PRE"]["sst_c"][0][0] == 2.0
    wave_values = np.full((6, 5, 5), np.nan)
    wave_values[:, ::2, ::2] = np.arange(6, dtype=float)[:, None, None]
    wave_maps = build_phase_maps(
        times[:6],
        np.arange(-20.0, -18.75, 0.25),
        np.arange(35.0, 36.25, 0.25),
        {"hs_max_m": wave_values},
        stride=2,
        modes={"hs_max_m": "max"},
    )
    assert wave_maps["grid"]["resolution_degrees"] == 0.5
    assert len(wave_maps["phases"]["CYCLONE"]["hs_max_m"]) == 3
    assert wave_maps["phases"]["CYCLONE"]["hs_max_m"][0] == [3.0, 3.0, 3.0]
    map_sst_times = times[:6]
    map_sst_values = np.asarray([28, 29, 30, 31, 32, 33], dtype=float).reshape(6, 1, 1)
    daily_sst_maps = build_daily_max_maps(
        map_sst_times,
        np.asarray([-20.0]),
        np.asarray([35.0]),
        map_sst_values,
        "2026-02-08",
        "2026-02-18",
    )
    assert daily_sst_maps["daily_max_c"]["2026-02-08"][0][0] == 28.0
    sst_anomalies = build_sst_anomaly_maps(
        map_sst_times,
        np.asarray([-20.0]),
        np.asarray([35.0]),
        map_sst_values,
    )
    assert sst_anomalies["anomalies_c"]["CYCLONE_MINUS_PRE"][0][0] == 2.0
    assert sst_anomalies["anomalies_c"]["POST_MINUS_PRE"][0][0] == 4.0
    assert np.isclose(wave_energy_density(4.0), 1025 * 9.81)
    empty_phase_map = build_phase_maps(
        times[:2],
        np.asarray([-20.0, -20.1]),
        np.asarray([35.0, 35.1]),
        {"sst_c": np.arange(8, dtype=float).reshape(2, 2, 2)},
        modes={"sst_c": "max"},
    )
    assert empty_phase_map["phases"]["CYCLONE"]["sst_c"][0][0] is None
    json.dumps(empty_phase_map, allow_nan=False)

    chlorophyll_rows = []
    for latitude, longitude, values in (
        (-20.0, 35.0, [np.nan] * 6),
        (-20.0, 35.1, [1, 2, 3, 4, 5, 6]),
    ):
        for timestamp, value in zip(times[:6], values):
            chlorophyll_rows.append({
                "time": timestamp,
                "latitude": latitude,
                "longitude": longitude,
                "chlor_a": value,
            })
    chlorophyll = summarize_chlorophyll(
        pd.DataFrame(chlorophyll_rows),
        (-20.0, 35.0),
        20,
    )
    assert chlorophyll["grid_coordinates"]["longitude"] == 35.1
    assert chlorophyll["phases"]["PRE"]["mean_mg_m3"] == 1.5
    assert chlorophyll["daily_series"][0]["chlor_a_mg_m3"] == 1.0

    wave = summarize_wave_point(
        times,
        np.asarray([1, 2, 3, 4, 5, 6, 7], dtype=float),
        np.asarray([8, 8, 8, 8, 8, 8, 8], dtype=float),
    )
    assert wave["phases"]["CYCLONE"]["hs_max_m"] == 4.0
    assert wave["february_max"]["time_utc"].startswith("2026-02-19")
    assert wave["daily_max_hs"][0]["date"] == "2026-02-08"
    assert wave["daily_max_hs"][0]["hs_max_m"] == 1.0
    assert choose_grid_cell(
        np.asarray([-20.0, -20.1]),
        np.asarray([35.0, 35.1]),
        np.ones((7, 2, 2), dtype=bool),
        masks,
        (-20.0, 35.0),
        60,
    )["latitude_index"] == 0
    print("Gezani ocean-analysis self-test passed.")


def run_analysis():
    missing = [
        name for name in (
            "COPERNICUSMARINE_SERVICE_USERNAME",
            "COPERNICUSMARINE_SERVICE_PASSWORD",
            "CDS_API_KEY",
        ) if not os.environ.get(name)
    ]
    if missing:
        raise RuntimeError(f"Missing required GitHub Secrets: {', '.join(missing)}")

    with tempfile.TemporaryDirectory(prefix="gezani-ocean-analysis-") as tmp_dir:
        physical_dataset = load_cmems(tmp_dir)
        try:
            physical, physical_maps = analyze_physical(physical_dataset)
        finally:
            physical_dataset.close()

        chlorophyll, chlorophyll_map = load_chlorophyll()

        wave_dataset = load_era5(tmp_dir)
        try:
            waves, waves_map, era5_sst_map = analyze_waves(wave_dataset)
        finally:
            wave_dataset.close()

    snapshot = build_snapshot(
        physical,
        chlorophyll,
        waves,
        {
            "physical": physical_maps,
            "chlorophyll": chlorophyll_map,
            "waves": waves_map,
            "era5_sst": era5_sst_map,
        },
    )
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    temporary_output = OUTPUT.with_suffix(".json.tmp")
    temporary_output.write_text(
        json.dumps(snapshot, ensure_ascii=False, indent=2, allow_nan=False) + "\n",
        encoding="utf-8",
    )
    temporary_output.replace(OUTPUT)
    print(
        f"Updated {OUTPUT.relative_to(ROOT)}: {snapshot['status']} "
        f"({len(snapshot['warnings'])} station/product gaps)."
    )


def main():
    parser = argparse.ArgumentParser(description="Build Gezani event diagnostics from operational ocean datasets.")
    parser.add_argument("--self-test", action="store_true", help="Run deterministic tests without downloading datasets.")
    args = parser.parse_args()
    if args.self_test:
        run_self_tests()
    else:
        run_analysis()


if __name__ == "__main__":
    main()
