# Marineink Service

A bilingual, static public website for João Pacule's marine science profile and published data analyses. GitHub Pages hosts the site; Supabase provides owner authentication, analysis metadata and file storage.

## Run locally

Open `index.html` in a browser or use VS Code Live Server. Supabase features remain disabled until `supabase-config.js` is configured.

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

`https://pacule26.github.io/portfolio-oceanografia/`

## Data sources

The site links to Copernicus Climate Data Store, NASA Earthdata, Copernicus Marine and USGS EarthExplorer. Check each portal's access requirements and licence, and cite the exact product, version, time period and retrieval date in every analysis.
