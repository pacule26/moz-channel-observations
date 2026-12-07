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
