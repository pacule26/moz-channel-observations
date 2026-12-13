# Marineink Service

A bilingual public marine-science workspace for João Pacule. Its operational dashboard integrates live marine and weather model guidance at Nacala, Beira and Maputo; GitHub Pages hosts the site and Supabase provides owner authentication, analysis metadata and file storage.

## Run locally

Open `index.html` in a browser or use VS Code Live Server. The operations dashboard requires an internet connection to query Open-Meteo. The analysis workspace requires a valid `supabase-config.js`.

## Operational oceanography dashboard

- Marine API: current model guidance and a seven-day hourly outlook for significant wave height, wave direction/period, sea-surface temperature, surface-current speed/direction and tide-inclusive sea level.
- Weather API: current and seven-day hourly 10 m wind, gusts and precipitation probability.
- The page requests current and hourly data and refreshes every 30 minutes; this is the client polling interval, not a guarantee of the provider's model update cycle.
- Regional sample points: Nacala, Beira and Maputo. The dashboard displays the provider's nearest marine and weather model-grid coordinates separately; either may differ from the requested coastal coordinates.
- Integrated diagnosis combines significant wave height, 10 m wind and gusts for the 72-hour screening, with current, tide-inclusive sea level, sea-surface temperature and precipitation probability as context. The seven-day chart and deterministic stress test provide the prospective component. Two published analysis records provide separate scientific diagnostics with figures, methods and interpretation.
- The risk screen uses the maximum forecast wave, wind and gust values over the next 72 hours. Its transparent demonstration bands are elevated at Hs ≥1.25 m, wind ≥25 km/h or gusts ≥35 km/h, and high at Hs ≥2.5 m, wind ≥40 km/h or gusts ≥55 km/h. They are not locally calibrated thresholds or official warnings.
- The operational brief reports the current situation, 72-hour outlook, indicative impact band, qualitative confidence, uncertainty and potential users. Event probability is explicitly not estimated: the display uses a single deterministic forecast and has no local probabilistic calibration. Rain probability is a separate provider variable and must not be interpreted as the probability of marine risk.
- The scenario controls multiply the forecast peaks by user-selected increments. They are deterministic sensitivity tests, not forecasts or probabilities.
- Model nowcasts are not direct buoy observations. Coastal currents, waves and sea level have limited accuracy; tide-inclusive sea level is not storm surge. Treat 0–48 h as near-term guidance, days 3–5 cautiously and beyond day 5 as scenario context only; no calibrated forecast probability is implied. Confirm decisions with local measurements and official notices.
- Continuous-improvement protocol: record forecast issue time, lead time, observed value, observation time and observation source in a verification analysis through the owner workspace. Compare forecast errors by variable and lead time; review screening bands only when a sufficient, documented set of matched observations supports a change. The dashboard does not yet perform automatic forecast verification or threshold recalibration.
- Attribution: [Open-Meteo Marine API](https://open-meteo.com/en/docs/marine-weather-api), [Open-Meteo Weather API](https://open-meteo.com/en/docs) and [CC BY 4.0 licence](https://open-meteo.com/en/licence). The public non-commercial API terms and usage limits apply.

## Configure the analysis workspace

1. Create a Supabase project.
2. In **SQL Editor**, run the contents of `supabase-schema.sql`. This creates the `analyses` table, row-level security policies and the public `analysis-assets` storage bucket.
3. In **Authentication > Users**, create the owner's account. Disable public sign-ups in the Auth provider settings; only the owner should be able to authenticate.
4. In **Project Settings > API**, copy the project URL and the public anon/publishable key into `supabase-config.js`:

   ```js
   window.MARINEINK_SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
   window.MARINEINK_SUPABASE_ANON_KEY = "YOUR-PUBLIC-ANON-OR-PUBLISHABLE-KEY";
   ```

5. Commit the configured file to the public repository and wait for GitHub Pages to redeploy. The public key is intended for browser use and is restricted by the SQL policies. **Never put a service-role key, password or other secret in this file or the public repository.**
6. Sign in at **Research Workspace** to create, edit, publish or remove an analysis. Each entry supports English and Portuguese text, period, study area, methods, source URL, and up to 8 attachments (PNG/JPG/WEBP/TIFF, PDF, CSV, XLSX or NetCDF; 50 MB per file). Confirm the project's global upload limit also allows files of this size in **Project Settings > Storage**.

Published analyses and uploaded attachments are public. Draft metadata is private to the authenticated owner, but files in the public storage bucket can be accessed by anyone who has their URL. Upload only material you are allowed to share; do not upload private, personal or restricted datasets.

## Publish the site

The public site is deployed from `main` / `/(root)` using GitHub Pages:

`https://pacule26.github.io/moz-channel-observations/`

## Data sources

The site also links to Copernicus Climate Data Store, NASA Earthdata, Copernicus Marine and USGS EarthExplorer. Check each portal's access requirements and licence, and cite the exact product, version, time period and retrieval date in every analysis.

## Cyclone watch and official forecasts

- The site reads the public [INAM CAP RSS feed](https://inam.gov.mz/api/cap/rss.xml) through a GitHub Actions workflow once per hour. The workflow downloads CAP XML for up to the 30 newest feed entries and includes only `Actual` `Alert`/`Update` messages that are unexpired and whose event text identifies a cyclone. CAP cancellations remove referenced alerts. The workflow writes only `data/cyclone-watch.json`.
- The website reload button refreshes the latest published JSON snapshot; it does not force an immediate INAM request. GitHub's scheduled runs may be delayed. The panel marks snapshots older than three hours as stale and links to the INAM alerts portal for immediate verification.
- To enable the workflow, upload `.github/workflows/update-cyclone-feed.yml`, `scripts/update-cyclone-feed.ps1` and `data/cyclone-watch.json` to the repository's `main` branch. In **Settings > Actions > General > Workflow permissions**, allow read/write access so the workflow can commit changes to the snapshot. The workflow runs on upload, hourly, or manually from **Actions > Update cyclone watch feed > Run workflow**.
- The INAM CAP list is a filtered alert snapshot, not an independent forecast, and its feed may omit older still-valid notices. A zero-alert result does not mean there is no cyclone risk. Confirm current warnings directly with INAM.
- The RSMC La Réunion / Météo-France and JTWC buttons open their official forecast pages. Their content is not scraped or rewritten because the sites do not permit cross-origin browser access; compare each agency's issue time, forecast period and wind scale. The site does not issue or modify an official warning.
- NOAA NCEI IBTrACS is used for historical best-track review only, not for current forecast guidance.

## Gezani study case

The research section includes a Mozambique-focused best-track plot for 8–18 February 2026. Its display bounds are 30–42°E and 10–26°S; positions outside those bounds are intentionally clipped. The study references Beira, Inhambane/Tofo, Xai-Xai and Maputo, with 1–28 February as the data context period.

- Track source: [NOAA NCEI IBTrACS](https://www.ncei.noaa.gov/products/international-best-track-archive), version v04r01. The 14 February 00 UTC record is at 24.1°S, 35.7°E, with 20 km distance-to-land. The archive reports 85 kt in its WMO/RSMC field and 93 kt in its USA field. This indicates a close coastal passage, not a confirmed landfall in Mozambique.
- Agency values must be attributed separately. At Toamasina on 10 February 18 UTC, the archive has 95 kt (WMO/RSMC) and 89 kt (USA); do not assign Category 4 without another verified agency source and scale.
- The archive's last Gezani record is 21 February 18 UTC. A 25 February dissipation date is not confirmed by this version.
- Candidate physical dataset: [Copernicus Marine GLORYS12V1, GLOBAL_MULTIYEAR_PHY_001_030](https://data.marine.copernicus.eu/product/GLOBAL_MULTIYEAR_PHY_001_030/description), for surface temperature and U/V currents.
- Candidate ocean-colour dataset: [NOAA CoastWatch DINEOF VIIRS/OLCI daily chlorophyll-a](https://coastwatch.noaa.gov/erddap/info/noaacwNPPN20S3ASCIDINEOF2kmDaily/index.html), a global 2 km gap-filled product. Gap-filling can smooth short-lived features.
- Candidate wave verification: [Copernicus ERA5 single levels](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels?tab=download#manage-licences). Record the selected wave variable and product metadata before interpreting the reported 16 February peak.

The `update-gezani-ocean-analysis.yml` workflow calculates station diagnostics, daily series and regional maps from GLORYS, NOAA CoastWatch DINEOF and ERA5. Its phase windows are PRE (8–9 February), CYCLONE (10–16 February) and POST (17–18 February 2026). The research section uses OpenStreetMap tiles for its interactive map and Cartopy/Natural Earth to render static maps from the same source grids. The workflow publishes the Cartopy PNGs and clipped Natural Earth land geometry in `data/maps/`; if the current snapshot has no gridded fields, it publishes a geographic overview with reference stations instead. OSM tiles are credited on the map and are subject to the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/). The map offers phase composites for sea-surface temperature, current speed, chlorophyll-a, significant wave height and wave-energy density; ERA5 hourly SST daily maxima; and ERA5 SST phase anomalies (CYCLONE−PRE or POST−PRE). Wave energy is derived from significant wave height using `E = ρgHs²/16` with `ρ = 1025 kg m⁻³` and `g = 9.81 m s⁻²`; it is not an independent observed field. Daily SST maxima use the hourly ERA5 series, while anomaly layers compare phase-mean SST against the PRE mean.

To publish fresh spatial layers, run **Actions → Update Gezani ocean diagnostics → Run workflow** after configuring the three repository secrets above. The workflow downloads the source data, updates the JSON grids and regenerates the Cartopy figures. Cartopy figures are static; the OpenStreetMap view remains interactive.

The map uses each product's source grid. Filled contours and the interactive map's bilinear shading provide visual interpolation between source cells for readability only; they do not add data resolution or represent direct observations, and missing values remain unfilled. Cartopy renders at 300 dpi with detailed Natural Earth land and coastline drawn over the data; the interactive layer also overlays Natural Earth land polygons, masking the shaded field over land and outlining the coast. The basemap has no bathymetry, and values should not be interpreted as exact shoreline conditions. Configure `COPERNICUSMARINE_SERVICE_USERNAME`, `COPERNICUSMARINE_SERVICE_PASSWORD` and `CDS_API_KEY` as repository Actions secrets, then run **Update Gezani ocean diagnostics** from **Actions** to publish a fresh snapshot; never put credentials in the JSON or website files. An older snapshot continues to show its tables and a notice when map values or daily series are unavailable. The 16 February wave peak remains a separate result to verify against ERA5; it is not inferred from the cyclone track.

The CDS may deliver the requested ERA5 NetCDF inside a ZIP archive even when the download path ends in `.nc`; the archive may contain separate NetCDF files for requested variables. The analysis script detects ZIP responses, safely extracts the NetCDF members and merges compatible datasets with xarray before analysis. Its deterministic self-test covers both single-file and multi-file archives.
