import argparse
import json
import math
import struct
import tempfile
from pathlib import Path

import matplotlib

matplotlib.use("Agg")

import cartopy.crs as ccrs
import cartopy.feature as cfeature
import matplotlib.pyplot as plt
import numpy as np
from shapely.geometry import box, mapping


ROOT = Path(__file__).resolve().parents[1]
SNAPSHOT = ROOT / "data" / "gezani-ocean-analysis.json"
OUTPUT_DIR = ROOT / "data" / "maps"
AREA = {"west": 30, "east": 42, "north": -10, "south": -26}
STATIONS = {
    "Beira": (-19.8, 34.9),
    "Inhambane/Tofo": (-23.9, 35.5),
    "Xai-Xai": (-25.0, 33.6),
    "Maputo": (-25.9, 32.6),
}
PHASES = ("PRE", "CYCLONE", "POST")
PHASE_FIELDS = {
    "physical": {
        "sst_c": ("Sea-surface temperature", "°C", "coolwarm"),
        "current_speed_ms": ("Surface current speed", "m s⁻¹", "viridis"),
    },
    "chlorophyll": {
        "chlor_a_mg_m3": ("Chlorophyll-a", "mg m⁻³", "YlGn"),
    },
    "waves": {
        "hs_max_m": ("Maximum significant wave height", "m", "plasma"),
        "wave_energy_max_j_m2": ("Maximum wave energy density", "J m⁻²", "magma"),
    },
}


def _draw_map(ax, snapshot):
    bounds = snapshot.get("study_area") or AREA
    west = float(bounds.get("west", AREA["west"]))
    east = float(bounds.get("east", AREA["east"]))
    south = float(bounds.get("south", AREA["south"]))
    north = float(bounds.get("north", AREA["north"]))
    ax.set_extent([west, east, south, north], crs=ccrs.PlateCarree())
    ax.add_feature(cfeature.OCEAN.with_scale("10m"), facecolor="#e7f3f5", zorder=0)
    ax.add_feature(cfeature.LAND.with_scale("10m"), facecolor="#eee9dc", edgecolor="#8c9b91", linewidth=0.4, zorder=1)
    ax.add_feature(cfeature.BORDERS.with_scale("10m"), edgecolor="#a5aaa0", linewidth=0.3, zorder=2)
    ax.coastlines(resolution="10m", color="#344f55", linewidth=1.0, zorder=3)
    gridlines = ax.gridlines(
        crs=ccrs.PlateCarree(),
        draw_labels=True,
        linewidth=0.25,
        color="#738891",
        alpha=0.28,
        linestyle=":",
    )
    gridlines.top_labels = False
    gridlines.right_labels = False
    gridlines.xlabel_style = {"size": 7, "color": "#526d79"}
    gridlines.ylabel_style = {"size": 7, "color": "#526d79"}

    stations = snapshot.get("stations") or []
    positions = []
    for station in stations:
        coordinates = station.get("requested_coordinates") or {}
        latitude = coordinates.get("latitude")
        longitude = coordinates.get("longitude")
        if isinstance(latitude, (int, float)) and isinstance(longitude, (int, float)):
            positions.append((station.get("name") or "Reference point", latitude, longitude))
    if not positions:
        positions = [(name, latitude, longitude) for name, (latitude, longitude) in STATIONS.items()]

    for name, latitude, longitude in positions:
        ax.scatter(
            longitude,
            latitude,
            s=20,
            marker="o",
            facecolor="#d46b45",
            edgecolor="white",
            linewidth=0.7,
            transform=ccrs.PlateCarree(),
            zorder=5,
        )
        ax.annotate(
            name,
            (longitude, latitude),
            xytext=(4, 4),
            textcoords="offset points",
            fontsize=6,
            color="#263f4c",
            zorder=6,
        )


def _render_figure(snapshot, output_file, title, grid=None, matrix=None, unit="", cmap="viridis", diverging=False):
    output_file.parent.mkdir(parents=True, exist_ok=True)
    figure, axis = plt.subplots(
        figsize=(9, 7.5),
        subplot_kw={"projection": ccrs.PlateCarree()},
        constrained_layout=True,
    )
    _draw_map(axis, snapshot)
    figure.suptitle(title, fontsize=12, fontweight="bold", color="#18384b")
    if grid and matrix is not None:
        latitudes = np.asarray(grid.get("latitudes", []), dtype=float)
        longitudes = np.asarray(grid.get("longitudes", []), dtype=float)
        values = np.asarray(matrix, dtype=float)
        if (
            latitudes.ndim == 1
            and longitudes.ndim == 1
            and values.shape == (latitudes.size, longitudes.size)
            and latitudes.size > 0
            and longitudes.size > 0
            and np.isfinite(values).any()
        ):
            finite = values[np.isfinite(values)]
            vmin = float(np.min(finite))
            vmax = float(np.max(finite))
            if diverging:
                limit = max(abs(vmin), abs(vmax))
                if math.isclose(limit, 0.0):
                    limit = 0.01
                vmin, vmax = -limit, limit
            elif math.isclose(vmin, vmax):
                padding = max(abs(vmin) * 0.01, 0.01)
                vmin -= padding
                vmax += padding
            if latitudes.size > 1 and longitudes.size > 1 and np.isfinite(values).sum() >= 4:
                if latitudes[0] > latitudes[-1]:
                    latitudes = latitudes[::-1]
                    values = values[::-1, :]
                if longitudes[0] > longitudes[-1]:
                    longitudes = longitudes[::-1]
                    values = values[:, ::-1]
                levels = np.linspace(vmin, vmax, 64)
                field = axis.contourf(
                    longitudes,
                    latitudes,
                    np.ma.masked_invalid(values),
                    levels=levels,
                    transform=ccrs.PlateCarree(),
                    cmap=cmap,
                    extend="both",
                    corner_mask=True,
                    antialiased=True,
                    alpha=0.96,
                    zorder=2.5,
                )
            else:
                field = axis.pcolormesh(
                    longitudes,
                    latitudes,
                    values,
                    transform=ccrs.PlateCarree(),
                    shading="auto",
                    cmap=cmap,
                    vmin=vmin,
                    vmax=vmax,
                    alpha=0.96,
                    zorder=2.5,
                )
            # Mask interpolated contours over land, then redraw a crisp shoreline.
            axis.add_feature(cfeature.LAND.with_scale("10m"), facecolor="#eee9dc", edgecolor="none", zorder=3.5)
            axis.add_feature(cfeature.BORDERS.with_scale("10m"), edgecolor="#a5aaa0", linewidth=0.3, zorder=4)
            axis.coastlines(resolution="10m", color="#344f55", linewidth=1.0, zorder=4.5)
            colorbar = figure.colorbar(field, ax=axis, orientation="horizontal", pad=0.08, shrink=0.78)
            colorbar.set_label(unit, fontsize=8)
            colorbar.ax.tick_params(labelsize=7)
    figure.savefig(output_file, dpi=300, facecolor="white")
    plt.close(figure)


def render_snapshot(snapshot, output_dir):
    output_dir.mkdir(parents=True, exist_ok=True)
    bounds = snapshot.get("study_area") or AREA
    west = float(bounds.get("west", AREA["west"]))
    east = float(bounds.get("east", AREA["east"]))
    south = float(bounds.get("south", AREA["south"]))
    north = float(bounds.get("north", AREA["north"]))
    study_area = box(west, south, east, north)
    land_features = []
    for geometry in cfeature.LAND.with_scale("10m").geometries():
        clipped = geometry.intersection(study_area)
        if not clipped.is_empty:
            land_features.append({
                "type": "Feature",
                "properties": {},
                "geometry": mapping(clipped),
            })
    land_path = output_dir / "gezani-land.geojson"
    land_path.write_text(
        json.dumps({"type": "FeatureCollection", "features": land_features}),
        encoding="utf-8",
    )

    output_names = set()
    overview = "gezani_overview.png"
    _render_figure(snapshot, output_dir / overview, "Mozambique Channel · reference locations")
    output_names.add(overview)

    maps = snapshot.get("maps") or {}
    for source, fields in PHASE_FIELDS.items():
        source_maps = maps.get(source) or {}
        grid = source_maps.get("grid")
        phases = source_maps.get("phases") or {}
        for field, (label, unit, cmap) in fields.items():
            for phase in PHASES:
                matrix = (phases.get(phase) or {}).get(field)
                name = f"gezani_{source}_{field}_{phase}.png"
                if not grid or not isinstance(matrix, list):
                    continue
                if not any(value is not None and math.isfinite(float(value)) for row in matrix for value in row):
                    continue
                _render_figure(
                    snapshot,
                    output_dir / name,
                    f"{label} · {phase.title()} phase",
                    grid,
                    matrix,
                    unit,
                    cmap,
                )
                output_names.add(name)

    era5_maps = maps.get("era5_sst") or {}
    era5_grid = era5_maps.get("grid")
    for date, matrix in (era5_maps.get("daily_max_c") or {}).items():
        name = f"gezani_era5_sst_daily_{date}.png"
        if era5_grid and isinstance(matrix, list):
            _render_figure(snapshot, output_dir / name, f"ERA5 daily maximum SST · {date}", era5_grid, matrix, "°C", "coolwarm")
            output_names.add(name)
    for comparison, matrix in (era5_maps.get("anomalies_c") or {}).items():
        name = f"gezani_era5_sst_anomaly_{comparison}.png"
        if era5_grid and isinstance(matrix, list):
            _render_figure(
                snapshot,
                output_dir / name,
                f"ERA5 sea-surface temperature anomaly · {comparison.replace('_', ' ').title()}",
                era5_grid,
                matrix,
                "°C",
                "RdBu_r",
                diverging=True,
            )
            output_names.add(name)

    manifest_path = output_dir / "gezani-map-manifest.json"
    previous_names = []
    if manifest_path.exists():
        previous = json.loads(manifest_path.read_text(encoding="utf-8"))
        previous_names = previous.get("files", []) if isinstance(previous, dict) else []
    for old_name in previous_names:
        if (
            isinstance(old_name, str)
            and Path(old_name).name == old_name
            and old_name.startswith("gezani_")
            and old_name.endswith(".png")
            and old_name not in output_names
        ):
            (output_dir / old_name).unlink(missing_ok=True)

    manifest_path.write_text(
        json.dumps({"files": sorted(output_names)}, indent=2) + "\n",
        encoding="utf-8",
    )
    return output_names


def run_self_test():
    sample = {
        "study_area": AREA,
        "stations": [{"name": "Beira", "requested_coordinates": {"latitude": -19.8, "longitude": 34.9}}],
        "maps": {
            "physical": {
                "grid": {"latitudes": [-20.0, -19.5, -19.0], "longitudes": [34.0, 34.5, 35.0]},
                "phases": {"PRE": {"sst_c": [[27.0, 28.0, 29.0], [28.0, 29.0, 30.0], [29.0, 30.0, None]]}},
            },
            "era5_sst": {
                "grid": {"latitudes": [-20.0, -19.5, -19.0], "longitudes": [34.0, 34.5, 35.0]},
                "daily_max_c": {"2026-02-08": [[28.0, 29.0, 30.0], [29.0, 30.0, 31.0], [30.0, 31.0, 32.0]]},
                "anomalies_c": {"CYCLONE_MINUS_PRE": [[-1.0, 0.0, 1.0], [0.0, 1.0, 2.0], [1.0, 2.0, 3.0]]},
            },
        },
    }
    with tempfile.TemporaryDirectory() as temporary_directory:
        generated = render_snapshot(sample, Path(temporary_directory))
        assert "gezani_overview.png" in generated
        assert "gezani_physical_sst_c_PRE.png" in generated
        assert "gezani_era5_sst_daily_2026-02-08.png" in generated
        assert "gezani_era5_sst_anomaly_CYCLONE_MINUS_PRE.png" in generated
        image = (Path(temporary_directory) / "gezani_physical_sst_c_PRE.png").read_bytes()
        assert image.startswith(b"\x89PNG\r\n\x1a\n")
        width, height = struct.unpack(">II", image[16:24])
        assert width >= 2400 and height >= 2000
        land = json.loads((Path(temporary_directory) / "gezani-land.geojson").read_text(encoding="utf-8"))
        assert land["type"] == "FeatureCollection" and land["features"]
    print("Cartopy map-rendering self-test passed.")


def main():
    parser = argparse.ArgumentParser(description="Render Cartopy maps from the published Gezani analysis snapshot.")
    parser.add_argument("--snapshot", type=Path, default=SNAPSHOT)
    parser.add_argument("--output-dir", type=Path, default=OUTPUT_DIR)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        run_self_test()
        return
    snapshot = json.loads(args.snapshot.read_text(encoding="utf-8"))
    generated = render_snapshot(snapshot, args.output_dir)
    print(f"Rendered {len(generated)} Cartopy map(s) to {args.output_dir}.")


if __name__ == "__main__":
    main()
