const translations = {
  en: {
    navHome: "Home", navOperations: "Operations", navCyclones: "Cyclones", navAbout: "About", navResearch: "Research", navSources: "Data sources", navWorkspace: "Workspace", navContact: "Submit data",
    heroEyebrow: "MARINE SCIENCE · OCEAN DATA · COASTAL INSIGHT", heroTitle: "Making ocean data<br><em>matter for coasts.</em>",
    heroLead: "I’m João Pacule — an Oceanography MSc student and Marine Geology graduate exploring the ocean through real, well-documented data.",
    credentialMSc: "MSc student · Oceanography", credentialBSc: "BSc · Marine Geology", heroCta: "Explore my research", heroMore: "Meet João",
    visualLive: "OCEAN OBSERVATION", visualCaption: "From observations to insight", visualChip: "Mozambique Channel", heroBottom: "INDEPENDENT RESEARCH · MOZAMBIQUE", scrollHint: "SCROLL TO EXPLORE ↓",
    aboutLabel: "ABOUT", aboutTitle: "Curiosity guided<br>by evidence.",
    aboutLead: "I’m João Pacule, currently pursuing a Master’s degree in Oceanography, with a Bachelor’s degree in Marine Geology.",
    aboutText: "Marineink Service is my space to share processed ocean and coastal data as clear, reproducible analyses. I work with satellite observations, geospatial tools and marine datasets to explore questions relevant to Mozambique’s coasts.",
    cycloneLabel: "CYCLONE WATCH", cycloneTitle: "Cyclone watch & forecasts.", cycloneIntro: "Source-linked monitoring for Mozambique and the southwest Indian Ocean. Marineink does not generate an independent cyclone track forecast.",
    cycloneFeedLoading: "Loading the INAM cyclone-alert snapshot…", cycloneFeedWaiting: "Waiting for the first automated source snapshot.",
    cycloneFeedPending: "The automated INAM snapshot is waiting for its first workflow run.",
    cycloneFeedActive: "{count} active cyclone-related INAM CAP alert(s) found in the latest feed sample.",
    cycloneFeedNone: "No active cyclone-specific CAP alert found in the latest INAM feed sample. This is not a forecast or a guarantee of no cyclone risk.",
    cycloneFeedPartial: "The INAM feed could not be fully checked; results may be incomplete. Verify directly with INAM.",
    cycloneFeedStale: "This INAM snapshot is older than three hours. Check the official source for updates.",
    cycloneFeedLoadError: "Could not load the published INAM snapshot.",
    cycloneFeedSnapshotTime: "Snapshot retrieved {snapshot}; INAM feed published {published} (UTC).",
    cycloneRefresh: "Reload published snapshot", cycloneDisclaimerTitle: "How to use this panel",
    cycloneDisclaimer: "The hourly snapshot filters INAM CAP alerts for cyclone-related events. It may miss notices outside the latest feed entries; check INAM directly. RSMC La Réunion and JTWC publish the forecast bulletins and track guidance linked below. They remain the authorities for their products.",
    cycloneUnknownTime: "time unavailable", cycloneAlertSource: "Open original INAM alert", cycloneAlertEvent: "Event", cycloneAlertSeverity: "Severity",
    cycloneAlertUrgency: "Urgency", cycloneAlertCertainty: "Certainty", cycloneAlertAreas: "Areas",
    cycloneAlertExpires: "Expires",
    cycloneHistoryLink: "Open the Gezani historical case study",
    cycloneHistoryTitle: "Automated historical tracks in the Mozambique Channel",
    cycloneHistoryIntro: "This table is refreshed from NOAA NCEI IBTrACS v04r01 since 1980. It includes storms with at least one best-track position inside 30–42°E, 10–26°S. Wind estimates are kept separate by agency; distance is to nearest land, not specifically the Mozambique coast.",
    cycloneHistoryLoading: "Loading the automated historical track summary…",
    cycloneHistoryPending: "The historical track summary is waiting for its first automated run.",
    cycloneHistoryLoadError: "Could not load the automated historical track summary.",
    cycloneHistoryUpdated: "Updated {date} UTC · Systems with positions in the study area: {count}.",
    cycloneHistoryCaption: "Cyclone positions and intensity within the study area",
    cycloneHistorySeason: "Season", cycloneHistoryStorm: "Storm", cycloneHistoryPositions: "Positions in area",
    cycloneHistoryPeriod: "Track period (UTC)", cycloneHistoryNearestLand: "Nearest land (km)",
    cycloneHistoryWinds: "Peak wind (kt): WMO · Réunion · USA",
    cycloneHistorySourceLabel: "Quantitative track source:",
    cycloneHistorySourceNote: "Météo-France La Réunion retrospective reports are used for event context, not as the source of these computed track values.",
    cycloneInamType: "MOZAMBIQUE · ALERTS", cycloneInamText: "View current CAP warnings and the original alert text. The site checks the CAP feed hourly.",
    cycloneRsmcType: "SOUTHWEST INDIAN OCEAN · RSMC", cycloneRsmcText: "Regional cyclone activity, official advisories and forecast-track information.",
    cycloneJtwcType: "SUPPLEMENTARY · JTWC", cycloneJtwcText: "Supplementary tropical-cyclone warnings and forecast guidance; compare agency estimates and issue times.",
    cycloneIbtracsType: "HISTORICAL · BEST TRACK", cycloneIbtracsText: "Use the multi-agency archive for retrospective track analysis, not for current forecast guidance.",
    researchLabel: "RESEARCH & ANALYSIS", researchTitle: "Evidence from the ocean.", researchIntro: "Published analyses, with their methods, source datasets and visual results.",
    gezaniEyebrow: "EVENT CASE · TROPICAL CYCLONE GEZANI", gezaniTitle: "Mozambique Channel, 8–18 February 2026",
    gezaniIntro: "A Mozambique-focused reconstruction using the NOAA IBTrACS best-track archive. The spatial domain is 30–42°E, 10–26°S; positions outside it are shown only as context.",
    gezaniWindowLabel: "Study window", gezaniWindowValue: "8–18 Feb 2026 (context data: 1–28 Feb)", gezaniDomainLabel: "Spatial domain",
    gezaniCoastLabel: "Reference coast", gezaniCoastValue: "Beira · Inhambane/Tofo · Xai-Xai · Maputo",
    gezaniTrackTitle: "Best-track positions inside the study frame", gezaniTrackCaption: "Longitude–latitude plot from selected six-hourly IBTrACS positions. The broken line indicates that the track leaves the displayed bounds.",
    gezaniSvgTitle: "Gezani best-track coordinate plot", gezaniSvgDesc: "Two track segments within 30 to 42 degrees east and 10 to 26 degrees south. The closest coastal point is marked at 14 February 00 UTC.",
    gezaniLongitude: "Longitude", gezaniLatitude: "Latitude", gezaniClosest: "14 Feb 00 UTC · 20 km from land",
    gezaniPlotNote: "Coordinate plot only; no coastline or landfall is inferred from this graphic.",
    gezaniTimelineTitle: "Operational timeline", gezaniPassageTitle: "Closest recorded coastal approach",
    gezaniPassageText: "IBTrACS places the centre at 24.1°S, 35.7°E, with distance-to-land of 20 km. Wind fields differ by agency: WMO/RSMC 85 kt; USA 93 kt. This supports a close passage, not a confirmed Mozambique landfall.",
    gezaniWaveTitle: "Wave peak: separate evidence",
    gezaniWaveText: "The reported wave-energy peak on 16 February is kept separate from the 14 February coastal passage. Verify it against the selected wave dataset; the cyclone track alone cannot establish wave conditions.",
    gezaniLifecycleTitle: "Track is clipped to Mozambique",
    gezaniLifecycleText: "Positions outside 30–42°E and 10–26°S are omitted from the plot. IBTrACS v04r01 continues to 21 February 18 UTC; a 25 February dissipation date is not verified by this track file.",
    gezaniDiagnosticsTitle: "Automated ocean diagnostics",
    gezaniDiagnosticsText: "A monthly workflow calculates temperature, currents, chlorophyll-a and wave statistics for the event phases. It publishes only values retrieved from the cited datasets and reports missing samples explicitly.",
    gezaniAnalysisLoading: "Loading the automated ocean analysis…",
    gezaniAnalysisPending: "The automated ocean analysis is waiting for its first workflow run.",
    gezaniAnalysisLoadError: "Could not load the automated ocean analysis.",
    gezaniAnalysisComplete: "Retrieved {date} UTC · Available point/product combinations: {available}/{total}.",
    gezaniAnalysisPartial: "Partial result retrieved {date} UTC · Available point/product combinations: {available}/{total}. Check the per-source gaps below.",
    gezaniMapTitle: "Spatial distribution · Mozambique Channel", gezaniMapIntro: "Interactive OpenStreetMap map. Choose a product and phase to view the filled spatial field across the event.",
            gezaniAlertTitle: "Alert thresholds · Hs + current",
        gezaniScenarioTitle: "Future scenario · Conceptual ",
    gezaniScenarioIntro: "Conceptual scenario, built from the Gezani (Feb 2026) sequence. No new model run: it describes the expected chain of events if a cyclone like Gezani approaches the Sofala–Inhambane–Gaza coast again.",
    gezaniScenarioT1: "T − 48 h — Approach", gezaniScenarioT1Text: ": wind strengthens offshore; Hs rises first at the outer stations. Fishers: 🟡 Caution.",
    gezaniScenarioT2: "T − 24 h — Agitation", gezaniScenarioT2Text: ": Hs reaches 3–5 m, current accelerates to 1.0–1.5 m/s. Fishers: 🟠 Alert. Bathers: 🔴 Danger.",
    gezaniScenarioT3: "T 0 — Peak", gezaniScenarioT3Text: ": in Gezani, Hs_max reached 7.1 m and wave energy 32,000 J/m² in the CYCLONE phase. All groups: 🔴 Danger. Avoid open sea; protect low coastal zones.",
    gezaniScenarioT4: "T + 24–48 h — Relaxation", gezaniScenarioT4Text: ": Hs falls, but current and turbidity/chlorophyll signals persist. SST cooling becomes visible after passage. Return to sea only after Hs drops below the thresholds above.",
    gezaniScenarioNote: "Key mechanism: wind → waves → current → SST/chlorophyll response. Waves respond first; the biological and thermal response comes later. That is why the wave alert must come before the SST signal.",
    gezaniRiskTitle: "Risk assessment",
    gezaniRiskIntro: "What can happen, to whom, with what probability, severity and confidence — for a Gezani-like event. Confidence is medium: based on reanalysis and phase composites, not real-time forecasting.",
    gezaniRiskWho: "Who", gezaniRiskWhat: "Hazard", gezaniRiskProb: "Probability", gezaniRiskSev: "Severity", gezaniRiskConf: "Confidence",
    gezaniRiskFishers: "Fishers (small boats)", gezaniRiskFishersHazard: "Hs > 5 m, current > 1.5 m/s — capsizing / drift",
    gezaniRiskSailors: "Navigators (ferry / cargo)", gezaniRiskSailorsHazard: "Hs > 6 m, strong cross-current — route delay / cargo shift",
    gezaniRiskSwimmers: "Bathers", gezaniRiskSwimmersHazard: "Hs > 2.5 m, rip currents — drowning",
    gezaniRiskCoast: "Coastal communities (Beira, Inhambane, Xai-Xai)", gezaniRiskCoastHazard: "Wave overtopping + strong current in low zones",
    gezaniRiskHigh: "High during cyclone", gezaniRiskMed: "Medium", gezaniRiskSevHigh: "High", gezaniRiskConfMed: "Medium", gezaniRiskConfLow: "Medium–Low",
    gezaniRiskNote: "Uncertainty: reanalysis smooths short-lived peaks; local bathymetry and exposure (beach, estuary, port) change the real impact. Treat thresholds as guidance, not as a forecast of exact local values.",
    gezaniOpinionTitle: "Operational opinion",
    gezaniOpinionCurrent: "Current situation", gezaniOpinionCurrentText: "Reference state from the Gezani analysis (8–18 Feb 2026): the coast is exposed to fast wave growth during cyclone approach. The system is in monitoring mode — no active cyclone at the time of this assessment. Baseline thresholds above remain valid for the next event.",
    gezaniOpinionFuture: "Future scenario", gezaniOpinionFutureText: "If a Gezani-like cyclone approaches again: expect Hs 3–5 m within 24 h of approach, peak above 5 m at the coast, and persistent currents after the wind relaxes. Bathers reach 🔴 first, then fishers, then navigators.",
    gezaniOpinionRec: "Recommendations",
    gezaniOpinionRec1: "Issue the wave alert at Hs 3 m, not at Hs 5 m — the 3 m level already puts fishers in 🟠 and bathers in 🔴.",
    gezaniOpinionRec2: "Communicate per group (fishers / navigators / bathers), not one generic message.",
    gezaniOpinionRec3: "Align every public message with INAM, the official authority.",
    gezaniOpinionPriority: "Priority actions",
    gezaniOpinionPri1: "Keep Hs + current monitoring per anchor (Beira, Inhambane, Xai-Xai, Maputo) with the fixed thresholds above.",
    gezaniOpinionPri2: "Validate thresholds against Dineo (2017) and Gezani (2026) before operational use.",
    gezaniOpinionPri3: "Set up a fast channel (WhatsApp / radio) for 🟠 and 🔴 levels.",
    gezaniAlertIntro: "Small guide for sea users. The level is set by the worst of the two values: if either Hs or current reaches a level, that level applies. These are guidance thresholds, not an official warning — INAM remains the official authority.",
    gezaniAlertRule: "Rule: level = worst(Hs, current) · Check the map above for your area.",
    gezaniAlertFishers: "🎣 Fishers", gezaniAlertSailors: "🚢 Navigators", gezaniAlertSwimmers: "🏊 Bathers",
    gezaniAlertLevel: "Level", gezaniAlertCurrent: "Current", gezaniAlertAction: "Action",
    gezaniAlertGreen: "🟢 Normal", gezaniAlertYellow: "🟡 Caution", gezaniAlertOrange: "🟠 Alert", gezaniAlertRed: "🔴 Danger",
    gezaniAlertFishersGreen: "Normal activity", gezaniAlertFishersYellow: "Stay near coast, check updates", gezaniAlertFishersOrange: "Avoid open sea", gezaniAlertFishersRed: "Do not go to sea",
    gezaniAlertSailorsGreen: "Normal navigation", gezaniAlertSailorsYellow: "Reduce speed, secure cargo", gezaniAlertSailorsOrange: "Consider delaying / rerouting", gezaniAlertSailorsRed: "Do not sail, stay in port",
    gezaniAlertSwimmersGreen: "Safe to swim", gezaniAlertSwimmersYellow: "Swim near shore, watch children", gezaniAlertSwimmersOrange: "Avoid swimming", gezaniAlertSwimmersRed: "Stay out of the water",
    gezaniAlertNote: "Example: Hs 4 m + current 0.8 m/s → fishers = 🟠 Alert (Hs rules), bathers = 🔴 Danger. Always take the worst value.",
    gezaniMapMode: "Map product", gezaniMapModePhases: "Phase composites", gezaniMapModeDailySst: "Daily maximum SST", gezaniMapModeAnomaly: "SST phase anomalies",
    gezaniMapVariable: "Map variable", gezaniSeriesVariable: "Series variable", gezaniMapDate: "Date", gezaniAnomalyComparison: "Phase comparison",
    gezaniMapAnomalyCyclonePre: "Cyclone minus pre-cyclone", gezaniMapAnomalyPostPre: "Post-cyclone minus pre-cyclone",
    gezaniMapPhasePre: "Pre-cyclone · 8–9 Feb", gezaniMapPhaseCyclone: "Cyclone · 10–16 Feb", gezaniMapPhasePost: "Post-cyclone · 17–18 Feb",
    gezaniMapSst: "Sea-surface temperature (°C)", gezaniMapCurrent: "Current speed (m s⁻¹)",
    gezaniMapChlorophyll: "Chlorophyll-a (mg m⁻³)", gezaniMapWaves: "Maximum significant wave height (m)",
    gezaniMapWaveEnergy: "Maximum wave energy density (J m⁻²)", gezaniDailySst: "Daily maximum SST (°C)", gezaniSstAnomaly: "SST anomaly (°C)",
    gezaniSeriesTitle: "Event time series", gezaniSeriesIntro: "Daily values at the four reference points from 8–18 February 2026.",
    gezaniVisualNote: "Basemap: © OpenStreetMap contributors. Filled contours visualize gridded model/reanalysis data, not direct observations; smooth shading does not add data resolution. Daily SST maxima use hourly ERA5; phase anomalies are cyclone/post phase means minus the pre-cyclone mean. Wave energy is derived as E = ρgHs²/16 (ρ=1025 kg m⁻³). No bathymetry is shown; grid resolution differs by product.",
    gezaniMapUnavailable: "This snapshot has no regional data layer yet. The basemap still shows the real Mozambique Channel; run the updated workflow to add source-grid values.",
    gezaniMapLibraryUnavailable: "The interactive basemap could not load. Check the internet connection; no substitute or estimated geography is shown.",
    gezaniMapTileError: "Map tiles could not be loaded from OpenStreetMap. Check the internet connection.",
    gezaniMapNoDates: "Daily SST maps are unavailable in this snapshot.",
    gezaniSeriesUnavailable: "Daily series are not included in this snapshot. Run the updated data workflow to generate the chart.",
    gezaniMapCaption: "{source} · {phase} phase · approximate grid spacing {resolution}°.",
    gezaniDailySstCaption: "ERA5 hourly daily maximum SST · {date} UTC · grid spacing ≈{resolution}°.",
    gezaniAnomalyCaption: "ERA5 SST · {comparison} · pre-cyclone mean as reference · grid spacing ≈{resolution}°.",
    gezaniMapNoValues: "No valid values for the selected map product.",
    gezaniSeriesCaption: "{variable} · daily values · 8–18 February 2026.",
    gezaniMapLongitude: "Longitude", gezaniMapLatitude: "Latitude", gezaniNoData: "No data",
    gezaniMapSourcePhysical: "GLORYS", gezaniMapSourceChlorophyll: "NOAA DINEOF",
    gezaniMapSourceWaves: "ERA5", gezaniMapSourceEra5Sst: "ERA5 SST",
    gezaniPhysicalCaption: "Daily physical and chlorophyll means by phase",
    gezaniWavesCaption: "ERA5 maximum Hs · time (UTC) · mean period at peak",
    gezaniStation: "Reference point", gezaniPhase: "Phase",
    gezaniPhasePre: "Before", gezaniPhaseCyclone: "Cyclone", gezaniPhasePost: "After",
    gezaniMeanCurrent: "Mean speed", gezaniVectorMean: "Vector-mean speed", gezaniSamples: "Samples (physical / chl)",
    gezaniBefore: "Before · 8–9 Feb", gezaniDuring: "Cyclone · 10–16 Feb",
    gezaniAfter: "After · 17–18 Feb", gezaniFebruaryMax: "February maximum",
    gezaniResultsNote: "U is eastward and V northward. Mean speed averages daily vector magnitudes; vector-mean speed is calculated from phase-mean U/V and can be lower when currents change direction. Actual grid coordinates, offsets and sample counts are shown. ERA5's comparison covers these four reference points only.",
    gezaniPeakCheckConfirmed: "Among the four reference points, February's highest ERA5 Hs was {height} m at {date} ({station}); the reported 16 February peak is confirmed at these points.",
    gezaniPeakCheckNotConfirmed: "Among the four reference points, February's highest ERA5 Hs was {height} m at {date} ({station}); this comparison does not confirm a 16 February maximum.",
    gezaniPeakCheckUnavailable: "The February ERA5 peak comparison is unavailable because none of the reference points had valid wave data.",
    gezaniPhysicsVars: "— daily surface temperature and U/V currents from a reanalysis.",
    gezaniChlVars: "— daily gap-filled chlorophyll-a, global 2 km; gap-filling can smooth short-lived features.",
    gezaniWaveVars: "— hourly significant wave height and mean wave period; nearest valid grid cell.",
    gezaniRsmcTitle: "RSMC retrospective: 2025–2026 season",
    gezaniRsmcSummary: "Météo-France La Réunion’s seasonal review counted 11 named storms (10 tropical and 1 subtropical); 6 reached tropical-cyclone status and 4 became intense tropical cyclones. For Gezani, it describes rapid intensification before landfall at Toamasina on 10 February, followed by re-intensification in the Mozambique Channel and a close passage near Inhambane on the night of 13–14 February, with significant but localized impacts. This is regional retrospective context; the plotted positions and agency-specific wind fields remain attributed to IBTrACS.",
    gezaniRsmcSourceLabel: "RSMC retrospective source:",
    gezaniRsmcSourceName: "Météo-France La Réunion, 2025–2026 cyclone-season review (5 May 2026)",
    gezaniRsmcActivityLink: "Open the RSMC cyclone activity page",
    gezaniCorrectionTitle: "Best-track note",
    gezaniCorrectionText: "At Toamasina on 10 February 18 UTC, IBTrACS records WMO/RSMC 95 kt and USA 89 kt. Do not label this Category 4 without a separately verified agency source and scale.",
    gezaniSourceLabel: "Track source:", gezaniAccessDate: "accessed 7 December 2026",
    gezaniCitation: "Coordinates and agency wind fields are attributed to the archive; agency estimates and wind averaging scales are not interchangeable.",
    emptyTitle: "Research is being prepared.", emptyText: "Published analyses will appear here with their data sources, methods, charts and files.",
    sourcesLabel: "DATA SOURCES", sourcesTitle: "Start with trusted data.", sourcesIntro: "Explore these portals to find, download and cite datasets for your own analysis.",
    sourceCds: "ERA5 reanalysis and climate variables. Review the licence and cite the dataset.",
    sourceNasa: "Earth-observation data access and account management for NASA datasets.",
    sourceMarine: "Marine observations and model products for physical and biogeochemical analysis.",
    sourceUsgs: "Search and download satellite imagery and geospatial datasets.",
    sourceNote: "Some portals require an account. Always record the product name, version, time period, access date and licence with your analysis.",
    workflowLabel: "FROM DATA TO INSIGHT", workflowTitle: "A clear trail from<br>source to result.",
    stepOneTitle: "Source", stepOneText: "Choose and cite an authoritative dataset.",
    stepTwoTitle: "Process", stepTwoText: "Document methods, variables and time range.",
    stepThreeTitle: "Interpret", stepThreeText: "Explain the finding, uncertainty and limitations.",
    stepFourTitle: "Share", stepFourText: "Publish charts, maps, tables and supporting files.",
    workspaceLabel: "RESEARCH WORKSPACE", workspaceTitle: "Your next analysis<br>starts here.",
    workspaceIntro: "Sign in to add a bilingual analysis and upload processed figures, maps, tables or supporting data files.",
    privacyNote: "Only the site owner can sign in. Files attached to a published analysis are publicly accessible. Do not upload private or restricted data.",
    backendMissing: "The upload workspace needs Supabase configuration. See the setup guide in the public repository.",
    backendReady: "Supabase is connected. Sign in with the owner account to manage analyses.",
    backendLibraryMissing: "The Supabase client could not load. Check your internet connection and reload the page.",
    backendConfigInvalid: "Supabase configuration is invalid: ",
    loginTitle: "Owner sign in", emailLabel: "Email", passwordLabel: "Password", loginButton: "Sign in securely",
    editorTitle: "Analysis editor", signOut: "Sign out", formBasics: "Analysis details",
    titleEn: "Title (English)", titlePt: "Title (Português)", periodLabel: "Period", locationLabel: "Study area",
    summaryEn: "Summary (English)", summaryPt: "Summary (Português)", questionEn: "Research question (English)", questionPt: "Research question (Português)",
    methodsEn: "Data and methods (English)", methodsPt: "Data and methods (Português)", resultsEn: "Findings (English)", resultsPt: "Findings (Português)",
    sourceNameLabel: "Dataset / product", sourceUrlLabel: "Dataset URL", filesLabel: "Figures, maps, tables and supporting files",
    filesHint: "Up to 8 files, 50 MB each. Attachments are public when uploaded; use only data you are allowed to share.",
    statusLabel: "Visibility", draftOption: "Draft", publishedOption: "Publish publicly", saveAnalysis: "Save analysis",
    cancelEdit: "Cancel edit", myAnalyses: "My analyses", footerCredentials: "MSc student in Oceanography · BSc in Marine Geology", existingFiles: "Existing attachments are kept when you save this analysis.",
    loginRequired: "Connect Supabase and sign in to manage your work.", signedInAs: "Signed in as ",
    statusDraft: "Draft", statusPublished: "Published", edit: "Edit", remove: "Delete", confirmDelete: "Delete this analysis and its uploaded files?",
    questionLabel: "Research question", methodsLabel: "Data and methods", findingsLabel: "Findings",
    sourcePrefix: "Dataset: ", periodPrefix: "Period: ", locationPrefix: "Study area: ", attachmentsLabel: "Files and figures",
    saveSuccess: "Analysis saved.", deleteSuccess: "Analysis and files deleted.", noOwnerRows: "No analyses in your workspace yet.",
    loginError: "Sign-in failed: ", loadError: "Could not load analyses: ", saveError: "Could not save analysis: ",
    deleteError: "Could not delete analysis: ", fileLimitError: "Choose no more than 8 files, including files already attached.",
    fileTypeError: "One or more files have an unsupported file type.", fileSizeError: "Each file must be 50 MB or smaller.",
    secureUrlError: "The dataset link must use HTTPS.", chooseFilesError: "Please select a supported file before saving.",
    uploading: "Uploading files and saving analysis…", signInProgress: "Signing in…",
    opsLabel: "OPERATIONAL OCEANOGRAPHY", opsTitle: "Mozambique Channel<br>operational picture.",
    opsIntro: "Operational met-ocean screening to support coastal and maritime planning at Nacala, Beira and Maputo; it is not an official warning.",
    opsLoading: "Loading live model guidance…", opsNotUpdated: "Waiting for data", opsRefresh: "Refresh data",
    opsSevenDay: "SEVEN-DAY OUTLOOK", opsSelectLocation: "Select a coastal location", opsWaveHeight: "Significant wave height (m)",
    opsWindSpeed: "Wind at 10 m (km/h)", opsRiskScreen: "72-HOUR RISK SCREEN", opsAwaiting: "Awaiting data",
    opsNoAssessment: "NO ASSESSMENT", opsRiskWaiting: "A screening will be shown when forecast data are available.",
    opsRecommendation: "Decision support", opsRecommendationWaiting: "Use local observations and official notices before taking action.",
    opsScenarioKicker: "WHAT-IF STRESS TEST", opsScenarioTitle: "Explore a more energetic sea state.",
    opsScenarioIntro: "Apply transparent increases to the selected location’s next-72-hour wind and wave peaks. This is a sensitivity test, not a forecast.",
    opsWaveIncrease: "Wave-height increase", opsWindIncrease: "Wind-speed increase", opsScenarioOutcome: "Scenario screening",
    opsScenarioWaiting: "Waiting for selected location", opsDataNoteTitle: "Data and limitations",
    opsDataNote: "Marine model nowcasts and forecasts are not direct buoy observations. Wave/current/sea-level coastal accuracy is limited; sea level includes tides and is not storm surge. Use the nearest valid grid coordinates shown above.",
    opsRiskMethodTitle: "Risk method",
    opsRiskMethod: "Indicative screening bands only: elevated at waves ≥1.25 m or wind ≥25 km/h or gusts ≥35 km/h; high at waves ≥2.5 m or wind ≥40 km/h or gusts ≥55 km/h. These are not locally calibrated thresholds or official warnings. Treat 0–48 h as near-term guidance, days 3–5 cautiously and beyond day 5 as scenario context only; no calibrated probability is implied.",
    opsSourcesTitle: "Integrated sources", opsLoaded: "Model guidance loaded for {count} of 3 locations.",
    opsPartial: "Partial data: {message}", opsFailed: "Could not load operational data: {message}",
    opsLastModelTime: "Model time: {time}", opsNoData: "No current value",
    opsModelNowcast: "MODEL NOWCAST", opsWaveShort: "Waves", opsWindShort: "10 m wind", opsSstShort: "Sea temperature",
    opsCurrentShort: "Surface current", opsNoForecast: "Forecast unavailable", opsMarineGrid: "Marine grid", opsWeatherGrid: "Weather grid",
    opsPeak72: "Next 72 h forecast peak", opsRiskLow: "LOW", opsRiskModerate: "MODERATE", opsRiskHigh: "HIGH",
    opsRiskUnknown: "UNKNOWN", opsWavePeak: "Wave peak", opsWindPeak: "10 m wind peak", opsGustPeak: "Wind gust peak",
    opsSeaLevel: "Sea level incl. tide", opsRainChance: "Rain probability (context)",
    opsSstRange: "Modelled sea-surface temperature differs by {range} °C across the available sites; this is a spatial contrast, not an anomaly.",
    opsBriefKicker: "OPERATIONAL OPINION", opsBriefTitle: "Operational decision brief",
    opsBriefScope: "Marine safety and coastal planning support for Nacala, Beira and Maputo.",
    opsBriefCurrentLabel: "Current situation", opsBriefFutureLabel: "Future scenario",
    opsBriefRiskLabel: "Risk, impact and probability", opsBriefConfidenceLabel: "Confidence and uncertainty",
    opsBriefDecisionLabel: "Users and decisions", opsBriefFeedbackLabel: "Feedback and improvement",
    opsBriefWaiting: "Waiting for selected location data.",
    opsBriefCurrent: "{site}: modelled current conditions — waves {wave} m, 10 m wind {wind} km/h, sea-surface temperature {sst} °C and surface current {current} m/s.",
    opsBriefFuture: "Next 72 h model peaks: waves {wave} m at {waveTime}; wind {wind} km/h and gusts {gust} km/h. Beyond 48 h, use the outlook cautiously.",
    opsBriefRisk: "{risk} screening band; potential impact severity: {impact}. Potentially affected: port operations and small-vessel users. Event probability is not estimated from this single deterministic forecast.",
    opsImpactLow: "conditions below demonstration thresholds; risk is not ruled out",
    opsImpactModerate: "possible delays or disruption to exposed activities",
    opsImpactHigh: "potentially hazardous conditions requiring local authority assessment",
    opsBriefConfidence: "Qualitative confidence is limited: this is single-model guidance without local validation. Confidence decreases with lead time; coastal grid mismatch and missing observations are key uncertainties.",
    opsBriefDecision: "Maritime authorities, ports, small-vessel operators, fishing communities and coastal tourism operators can use this screening to plan, check local observations and consult official notices before operations.",
    opsBriefFeedback: "After each forecast window, document matched local observations, their source and time in a verification analysis. Compare forecast errors by variable and lead time; review screening bands only when supported by evidence.",
    opsBriefFeedbackLink: "Record a verification",
    opsObservationSystem: "Observation system: marine wave height/direction/period, sea-surface temperature, surface current speed/direction and tide-inclusive sea level; weather 10 m wind, gusts and precipitation probability. The page requests current and hourly data and refreshes every 30 minutes; provider model cycles may differ. Values are model estimates at the separate grid coordinates shown above.",
    opsRecHigh: "Elevated modelled conditions: check official marine warnings and port notices. Defer small-craft activity if local authorities advise; confirm with local observations.",
    opsRecModerate: "Reassess before departure, check local observations and official notices, and update this forecast close to the operation.",
    opsRecLow: "Within this dashboard’s indicative screening bands. Continue checking local observations and official marine notices.",
    opsScenarioSame: "Scenario remains {risk} (baseline {base}).",
    opsScenarioChanged: "Scenario moves from {base} to {risk}. This is a deterministic stress test, not a probability.",
    opsScenarioMetrics: "Stress peaks: waves {wave} m · wind {wind} km/h · gusts {gust} km/h.",
    stationNacala: "Nacala", stationBeira: "Beira", stationMaputo: "Maputo",
    opsChartDescription: "Hourly wave-height and 10-metre wind model guidance for seven days."
  },
  pt: {
    navHome: "Início", navOperations: "Operação", navCyclones: "Ciclones", navAbout: "Sobre", navResearch: "Pesquisa", navSources: "Fontes de dados", navWorkspace: "Área de trabalho", navContact: "Enviar dados",
    heroEyebrow: "CIÊNCIA MARINHA · DADOS OCEÂNICOS · CONHECIMENTO COSTEIRO", heroTitle: "Dados oceânicos<br><em>ao serviço da costa.</em>",
    heroLead: "Sou João Pacule — estudante de mestrado em Oceanografia e licenciado em Geologia Marinha. Exploro o oceano com dados reais e bem documentados.",
    credentialMSc: "Mestrando · Oceanografia", credentialBSc: "Licenciado · Geologia Marinha", heroCta: "Explorar pesquisas", heroMore: "Conhecer João",
    visualLive: "OBSERVAÇÃO OCEÂNICA", visualCaption: "Da observação ao conhecimento", visualChip: "Canal de Moçambique", heroBottom: "PESQUISA INDEPENDENTE · MOÇAMBIQUE", scrollHint: "DESLIZE PARA EXPLORAR ↓",
    aboutLabel: "SOBRE", aboutTitle: "Curiosidade guiada<br>pela evidência.",
    aboutLead: "Sou João Pacule, atualmente estudante de mestrado em Oceanografia e licenciado em Geologia Marinha.",
    aboutText: "Marineink Service é o meu espaço para partilhar dados oceânicos e costeiros processados em análises claras e reproduzíveis. Trabalho com observações de satélite, ferramentas geoespaciais e conjuntos de dados marinhos para explorar questões relevantes para a costa de Moçambique.",
    cycloneLabel: "VIGILÂNCIA DE CICLONES", cycloneTitle: "Vigilância e previsões de ciclones.", cycloneIntro: "Acompanhamento com ligação às fontes oficiais para Moçambique e o sudoeste do Oceano Índico. O Marineink não gera uma previsão independente da trajetória do ciclone.",
    cycloneFeedLoading: "A carregar o resumo de alertas de ciclones do INAM…", cycloneFeedWaiting: "À espera da primeira atualização automática da fonte.",
    cycloneFeedPending: "O resumo automático do INAM aguarda a primeira execução do workflow.",
    cycloneFeedActive: "Foram encontrados {count} alerta(s) CAP ativo(s) do INAM relacionado(s) com ciclones nas entradas mais recentes do feed.",
    cycloneFeedNone: "Não foi encontrado um alerta CAP ativo especificamente relacionado com ciclones nas entradas mais recentes do feed do INAM. Isto não é uma previsão nem garante ausência de risco.",
    cycloneFeedPartial: "Não foi possível verificar completamente o feed do INAM; os resultados podem estar incompletos. Confirme diretamente com o INAM.",
    cycloneFeedStale: "Este resumo do INAM tem mais de três horas. Consulte a fonte oficial para atualizações.",
    cycloneFeedLoadError: "Não foi possível carregar o resumo publicado do INAM.",
    cycloneFeedSnapshotTime: "Resumo obtido em {snapshot}; feed do INAM publicado em {published} (UTC).",
    cycloneRefresh: "Recarregar resumo publicado", cycloneDisclaimerTitle: "Como usar este painel",
    cycloneDisclaimer: "O resumo horário filtra alertas CAP do INAM relacionados com ciclones. Pode não incluir avisos fora das entradas mais recentes do feed; consulte diretamente o INAM. O RSMC La Réunion e o JTWC publicam os boletins e a orientação de trajetória nas ligações abaixo e são as autoridades para os respetivos produtos.",
    cycloneUnknownTime: "hora indisponível", cycloneAlertSource: "Abrir alerta original do INAM", cycloneAlertEvent: "Evento", cycloneAlertSeverity: "Gravidade",
    cycloneAlertUrgency: "Urgência", cycloneAlertCertainty: "Certeza", cycloneAlertAreas: "Áreas",
    cycloneAlertExpires: "Expira",
    cycloneHistoryLink: "Abrir o estudo histórico do ciclone Gezani",
    cycloneHistoryTitle: "Trajetos históricos automáticos no Canal de Moçambique",
    cycloneHistoryIntro: "Esta tabela é atualizada a partir do NOAA NCEI IBTrACS v04r01 desde 1980. Inclui ciclones com pelo menos uma posição do melhor trajeto entre 30–42°E e 10–26°S. Os ventos são apresentados separadamente por agência; a distância é até terra mais próxima, não especificamente à costa moçambicana.",
    cycloneHistoryLoading: "A carregar o resumo automático dos trajetos históricos…",
    cycloneHistoryPending: "O resumo dos trajetos históricos aguarda a primeira execução automática.",
    cycloneHistoryLoadError: "Não foi possível carregar o resumo automático dos trajetos históricos.",
    cycloneHistoryUpdated: "Atualizado em {date} UTC · Sistemas com posições na área de estudo: {count}.",
    cycloneHistoryCaption: "Posições e intensidade dos ciclones na área de estudo",
    cycloneHistorySeason: "Temporada", cycloneHistoryStorm: "Ciclone", cycloneHistoryPositions: "Posições na área",
    cycloneHistoryPeriod: "Período do trajeto (UTC)", cycloneHistoryNearestLand: "Terra mais próxima (km)",
    cycloneHistoryWinds: "Vento máximo (kt): WMO · Reunião · USA",
    cycloneHistorySourceLabel: "Fonte quantitativa dos trajetos:",
    cycloneHistorySourceNote: "Os relatórios retrospetivos da Météo-France La Réunion dão contexto aos eventos; não são a fonte destes valores calculados dos trajetos.",
    cycloneInamType: "MOÇAMBIQUE · ALERTAS", cycloneInamText: "Consulte os avisos CAP atuais e o texto original. O site verifica o feed CAP de hora a hora.",
    cycloneRsmcType: "SUDOESTE DO OCEANO ÍNDICO · RSMC", cycloneRsmcText: "Atividade ciclónica regional, avisos oficiais e informação sobre trajetórias previstas.",
    cycloneJtwcType: "COMPLEMENTAR · JTWC", cycloneJtwcText: "Avisos e orientação de previsão complementar; compare as estimativas das agências e as horas de emissão.",
    cycloneIbtracsType: "HISTÓRICO · MELHOR TRAJETO", cycloneIbtracsText: "Use o arquivo multiagência para análises retrospetivas do trajeto, não como orientação de previsão atual.",
    researchLabel: "PESQUISA E ANÁLISE", researchTitle: "Evidências do oceano.", researchIntro: "Análises publicadas, com os respetivos métodos, fontes de dados e resultados visuais.",
    gezaniEyebrow: "CASO DE EVENTO · CICLONE TROPICAL GEZANI", gezaniTitle: "Canal de Moçambique, 8–18 de fevereiro de 2026",
    gezaniIntro: "Reconstrução centrada em Moçambique, baseada no arquivo de melhores trajetos NOAA IBTrACS. A área espacial é 30–42°E, 10–26°S; as posições fora dela são apenas contexto.",
    gezaniWindowLabel: "Janela de estudo", gezaniWindowValue: "8–18 fev. 2026 (dados de contexto: 1–28 fev.)", gezaniDomainLabel: "Área espacial",
    gezaniCoastLabel: "Costa de referência", gezaniCoastValue: "Beira · Inhambane/Tofo · Xai-Xai · Maputo",
    gezaniTrackTitle: "Posições do melhor trajeto dentro da área", gezaniTrackCaption: "Gráfico longitude–latitude com posições IBTrACS selecionadas de seis em seis horas. A linha interrompida indica que o trajeto sai dos limites apresentados.",
    gezaniSvgTitle: "Gráfico de coordenadas do melhor trajeto de Gezani", gezaniSvgDesc: "Dois segmentos do trajeto entre 30 e 42 graus Este e 10 e 26 graus Sul. O ponto costeiro mais próximo está assinalado em 14 de fevereiro às 00 UTC.",
    gezaniLongitude: "Longitude", gezaniLatitude: "Latitude", gezaniClosest: "14 fev. 00 UTC · 20 km da costa",
    gezaniPlotNote: "Gráfico de coordenadas; não mostra a linha de costa nem permite inferir um landfall.",
    gezaniTimelineTitle: "Cronologia operacional", gezaniPassageTitle: "Aproximação costeira mais próxima registada",
    gezaniPassageText: "O IBTrACS situa o centro em 24,1°S, 35,7°E, a 20 km de terra. Os campos de vento variam por agência: WMO/RSMC 85 kt; USA 93 kt. Isto sustenta uma passagem próxima, não um landfall confirmado em Moçambique.",
    gezaniWaveTitle: "Pico das ondas: evidência separada",
    gezaniWaveText: "O pico de energia das ondas referido para 16 de fevereiro é mantido separado da passagem costeira de 14 de fevereiro. Deve ser verificado com o conjunto de dados de ondas escolhido; o trajeto do ciclone, por si só, não determina as condições das ondas.",
    gezaniLifecycleTitle: "Trajeto limitado à área de Moçambique",
    gezaniLifecycleText: "As posições fora de 30–42°E e 10–26°S foram omitidas do gráfico. O IBTrACS v04r01 prossegue até 21 de fevereiro às 18 UTC; este ficheiro não confirma uma data de dissipação em 25 de fevereiro.",
    gezaniDiagnosticsTitle: "Diagnóstico oceânico automatizado",
    gezaniDiagnosticsText: "Um workflow mensal calcula temperatura, correntes, clorofila-a e estatísticas de ondas para as fases do evento. Publica apenas valores obtidos nas fontes citadas e assinala explicitamente as amostras em falta.",
    gezaniAnalysisLoading: "A carregar a análise oceânica automatizada…",
    gezaniAnalysisPending: "A análise oceânica automatizada aguarda a primeira execução do workflow.",
    gezaniAnalysisLoadError: "Não foi possível carregar a análise oceânica automatizada.",
    gezaniAnalysisComplete: "Dados obtidos em {date} UTC · Combinações ponto/produto disponíveis: {available}/{total}.",
    gezaniAnalysisPartial: "Resultado parcial obtido em {date} UTC · Combinações ponto/produto disponíveis: {available}/{total}. Consulte as lacunas por fonte abaixo.",
    gezaniMapTitle: "Distribuição espacial · Canal de Moçambique", gezaniMapIntro: "Mapa interativo OpenStreetMap. Escolha um produto e a fase para ver o campo espacial preenchido.",
        gezaniAlertTitle: "Limiares de alerta · Hs + corrente",
        gezaniScenarioTitle: "Cenário futuro · Conceptual ",
    gezaniScenarioIntro: "Cenário conceptual, construído a partir da sequência do Gezani (Fev 2026). Sem correr modelo novo: descreve a cadeia de eventos esperada se um ciclone como o Gezani se aproximar de novo da costa Sofala–Inhambane–Gaza.",
    gezaniScenarioT1: "T − 48 h — Aproximação", gezaniScenarioT1Text: ": vento reforça ao largo; Hs sobe primeiro nas estações exteriores. Pescadores: 🟡 Atenção.",
    gezaniScenarioT2: "T − 24 h — Agitação", gezaniScenarioT2Text: ": Hs atinge 3–5 m, corrente acelera para 1,0–1,5 m/s. Pescadores: 🟠 Alerta. Banhistas: 🔴 Perigo.",
    gezaniScenarioT3: "T 0 — Pico", gezaniScenarioT3Text: ": no Gezani, Hs_max chegou a 7,1 m e a energia das ondas a 32 000 J/m² na fase CICLONE. Todos os grupos: 🔴 Perigo. Evitar mar aberto; proteger zonas baixas.",
    gezaniScenarioT4: "T + 24–48 h — Relaxamento", gezaniScenarioT4Text: ": Hs desce, mas corrente e sinais de turbidez/clorofila persistem. O arrefecimento da SST torna-se visível após a passagem. Voltar ao mar só depois de Hs descer abaixo dos limiares acima.",
    gezaniScenarioNote: "Mecanismo-chave: vento → ondas → corrente → resposta SST/clorofila. As ondas respondem primeiro; a resposta biológica e térmica vem depois. Por isso o alerta de ondas deve vir antes do sinal de SST.",
    gezaniRiskTitle: "Avaliação de risco",
    gezaniRiskIntro: "O que pode acontecer, a quem, com que probabilidade, severidade e confiança — para um evento tipo Gezani. Confiança média: com base em reanálise e compósitos por fase, não em previsão em tempo real.",
    gezaniRiskWho: "Quem", gezaniRiskWhat: "Perigo", gezaniRiskProb: "Probabilidade", gezaniRiskSev: "Severidade", gezaniRiskConf: "Confiança",
    gezaniRiskFishers: "Pescadores (barcos pequenos)", gezaniRiskFishersHazard: "Hs > 5 m, corrente > 1,5 m/s — capotamento / deriva",
    gezaniRiskSailors: "Navegadores (ferry / carga)", gezaniRiskSailorsHazard: "Hs > 6 m, corrente cruzada forte — atraso de rota / deslocação de carga",
    gezaniRiskSwimmers: "Banhistas", gezaniRiskSwimmersHazard: "Hs > 2,5 m, correntes de retorno — afogamento",
    gezaniRiskCoast: "Comunidades costeiras (Beira, Inhambane, Xai-Xai)", gezaniRiskCoastHazard: "Galgamento de ondas + corrente forte em zonas baixas",
    gezaniRiskHigh: "Alta durante ciclone", gezaniRiskMed: "Média", gezaniRiskSevHigh: "Alta", gezaniRiskConfMed: "Média", gezaniRiskConfLow: "Média–Baixa",
    gezaniRiskNote: "Incerteza: a reanálise suaviza picos curtos; a batimetria local e a exposição (praia, estuário, porto) mudam o impacto real. Tratar os limiares como orientação, não como previsão de valores locais exatos.",
    gezaniOpinionTitle: "Parecer operacional",
    gezaniOpinionCurrent: "Situação atual", gezaniOpinionCurrentText: "Estado de referência da análise Gezani (8–18 Fev 2026): a costa está exposta a crescimento rápido das ondas durante a aproximação de ciclone. O sistema está em modo de monitorização — sem ciclone ativo no momento desta avaliação. Os limiares acima continuam válidos para o próximo evento.",
    gezaniOpinionFuture: "Cenário futuro", gezaniOpinionFutureText: "Se um ciclone tipo Gezani se aproximar de novo: esperar Hs 3–5 m dentro de 24 h da aproximação, pico acima de 5 m na costa e correntes persistentes após o vento acalmar. Banhistas atingem 🔴 primeiro, depois pescadores, depois navegadores.",
    gezaniOpinionRec: "Recomendações",
    gezaniOpinionRec1: "Emitir o alerta de ondas a Hs 3 m, não a Hs 5 m — o nível 3 m já põe pescadores em 🟠 e banhistas em 🔴.",
    gezaniOpinionRec2: "Comunicar por grupo (pescadores / navegadores / banhistas), não uma mensagem genérica.",
    gezaniOpinionRec3: "Alinhar cada mensagem pública com o INAM, a autoridade oficial.",
    gezaniOpinionPriority: "Ações prioritárias",
    gezaniOpinionPri1: "Manter monitorização Hs + corrente por âncora (Beira, Inhambane, Xai-Xai, Maputo) com os limiares fixos acima.",
    gezaniOpinionPri2: "Validar limiares contra Dineo (2017) e Gezani (2026) antes do uso operacional.",
    gezaniOpinionPri3: "Criar canal rápido (WhatsApp / rádio) para níveis 🟠 e 🔴.",
    gezaniAlertIntro: "Guia rápido para utilizadores do mar. O nível é dado pelo pior dos dois valores: se Hs ou corrente atingir um nível, vale esse nível. São limiares de orientação, não um aviso oficial — o INAM continua a ser a autoridade oficial.",
    gezaniAlertRule: "Regra: nível = pior(Hs, corrente) · Confirma a tua zona no mapa acima.",
    gezaniAlertFishers: "🎣 Pescadores", gezaniAlertSailors: "🚢 Navegadores", gezaniAlertSwimmers: "🏊 Banhistas",
    gezaniAlertLevel: "Nível", gezaniAlertCurrent: "Corrente", gezaniAlertAction: "Ação",
    gezaniAlertGreen: "🟢 Normal", gezaniAlertYellow: "🟡 Atenção", gezaniAlertOrange: "🟠 Alerta", gezaniAlertRed: "🔴 Perigo",
    gezaniAlertFishersGreen: "Atividade normal", gezaniAlertFishersYellow: "Ficar perto da costa, acompanhar atualizações", gezaniAlertFishersOrange: "Evitar mar aberto", gezaniAlertFishersRed: "Não sair para o mar",
    gezaniAlertSailorsGreen: "Navegação normal", gezaniAlertSailorsYellow: "Reduzir velocidade, segurar carga", gezaniAlertSailorsOrange: "Considerar adiar / desviar rota", gezaniAlertSailorsRed: "Não navegar, ficar no porto",
    gezaniAlertSwimmersGreen: "Seguro nadar", gezaniAlertSwimmersYellow: "Nadar perto da margem, vigiar crianças", gezaniAlertSwimmersOrange: "Evitar nadar", gezaniAlertSwimmersRed: "Não entrar na água",
    gezaniAlertNote: "Exemplo: Hs 4 m + corrente 0,8 m/s → pescadores = 🟠 Alerta (Hs manda), banhistas = 🔴 Perigo. Vale sempre o pior valor.",
    gezaniMapMode: "Produto do mapa", gezaniMapModePhases: "Composições por fase", gezaniMapModeDailySst: "SST máxima diária", gezaniMapModeAnomaly: "Anomalias de SST por fase",
    gezaniMapVariable: "Variável do mapa", gezaniSeriesVariable: "Variável da série", gezaniMapDate: "Data", gezaniAnomalyComparison: "Comparação entre fases",
    gezaniMapAnomalyCyclonePre: "Ciclone menos pré-ciclone", gezaniMapAnomalyPostPre: "Pós-ciclone menos pré-ciclone",
    gezaniMapPhasePre: "Pré-ciclone · 8–9 fev.", gezaniMapPhaseCyclone: "Ciclone · 10–16 fev.", gezaniMapPhasePost: "Pós-ciclone · 17–18 fev.",
    gezaniMapSst: "Temperatura da superfície do mar (°C)", gezaniMapCurrent: "Velocidade da corrente (m s⁻¹)",
    gezaniMapChlorophyll: "Clorofila-a (mg m⁻³)", gezaniMapWaves: "Altura máxima significativa das ondas (m)",
    gezaniMapWaveEnergy: "Densidade máxima da energia das ondas (J m⁻²)", gezaniDailySst: "SST máxima diária (°C)", gezaniSstAnomaly: "Anomalia de SST (°C)",
    gezaniSeriesTitle: "Séries temporais do evento", gezaniSeriesIntro: "Valores diários nos quatro pontos de referência, de 8 a 18 de fevereiro de 2026.",
    gezaniVisualNote: "Mapa-base: © contribuidores do OpenStreetMap. Os contornos preenchidos representam dados de modelos/reanálises em grelha, não observações diretas; o sombreado suave não aumenta a resolução dos dados. Os máximos diários de SST usam ERA5 horário; as anomalias são as médias das fases de ciclone/pós-ciclone menos a média pré-ciclone. A energia das ondas é derivada por E = ρgHs²/16 (ρ=1025 kg m⁻³). Não é mostrada batimetria e a resolução varia entre produtos.",
    gezaniMapUnavailable: "Este instantâneo ainda não tem a camada regional de dados. O mapa-base continua a mostrar o Canal de Moçambique real; execute o workflow atualizado para acrescentar valores das grelhas.",
    gezaniMapLibraryUnavailable: "Não foi possível carregar o mapa-base interativo. Verifique a ligação à internet; não será mostrada geografia estimada ou substituta.",
    gezaniMapTileError: "Não foi possível carregar os mosaicos do OpenStreetMap. Verifique a ligação à internet.",
    gezaniMapNoDates: "Os mapas diários de SST não estão disponíveis neste instantâneo.",
    gezaniSeriesUnavailable: "Este instantâneo não inclui séries diárias. Execute o workflow de dados atualizado para gerar o gráfico.",
    gezaniMapCaption: "{source} · fase {phase} · espaçamento aproximado da grelha: {resolution}°.",
    gezaniDailySstCaption: "Máximo diário de SST horário ERA5 · {date} UTC · espaçamento da grelha ≈{resolution}°.",
    gezaniAnomalyCaption: "SST ERA5 · {comparison} · média pré-ciclone como referência · espaçamento da grelha ≈{resolution}°.",
    gezaniMapNoValues: "Sem valores válidos para o produto de mapa selecionado.",
    gezaniSeriesCaption: "{variable} · valores diários · 8–18 de fevereiro de 2026.",
    gezaniMapLongitude: "Longitude", gezaniMapLatitude: "Latitude", gezaniNoData: "Sem dados",
    gezaniMapSourcePhysical: "GLORYS", gezaniMapSourceChlorophyll: "NOAA DINEOF",
    gezaniMapSourceWaves: "ERA5", gezaniMapSourceEra5Sst: "SST ERA5",
    gezaniPhysicalCaption: "Médias diárias físicas e de clorofila por fase",
    gezaniWavesCaption: "Hs máximo ERA5 · hora (UTC) · período médio no pico",
    gezaniStation: "Ponto de referência", gezaniPhase: "Fase",
    gezaniPhasePre: "Antes", gezaniPhaseCyclone: "Ciclone", gezaniPhasePost: "Depois",
    gezaniMeanCurrent: "Velocidade média", gezaniVectorMean: "Velocidade da corrente média vetorial", gezaniSamples: "Amostras (física / clorofila)",
    gezaniBefore: "Antes · 8–9 fev.", gezaniDuring: "Ciclone · 10–16 fev.",
    gezaniAfter: "Depois · 17–18 fev.", gezaniFebruaryMax: "Máximo de fevereiro",
    gezaniResultsNote: "U representa a direção para este e V para norte. A velocidade média é a média das magnitudes diárias; a velocidade da corrente média vetorial é calculada a partir das médias de U/V por fase e pode ser menor quando a corrente muda de direção. São mostrados as coordenadas efetivas, os desvios e as amostras. A comparação ERA5 abrange apenas estes quatro pontos.",
    gezaniPeakCheckConfirmed: "Entre os quatro pontos de referência, o maior Hs ERA5 de fevereiro foi {height} m às {date} ({station}); o pico referido em 16 de fevereiro é confirmado nestes pontos.",
    gezaniPeakCheckNotConfirmed: "Entre os quatro pontos de referência, o maior Hs ERA5 de fevereiro foi {height} m às {date} ({station}); esta comparação não confirma um máximo em 16 de fevereiro.",
    gezaniPeakCheckUnavailable: "A comparação do pico ERA5 de fevereiro não está disponível porque nenhum ponto de referência teve dados de ondas válidos.",
    gezaniPhysicsVars: "— temperatura superficial e correntes U/V diárias de uma reanálise.",
    gezaniChlVars: "— clorofila-a diária interpolada, global a 2 km; o preenchimento de lacunas pode suavizar sinais de curta duração.",
    gezaniWaveVars: "— altura significativa das ondas e período médio horários; célula de grelha válida mais próxima.",
    gezaniRsmcTitle: "Retrospectiva do RSMC: temporada 2025–2026",
    gezaniRsmcSummary: "A revisão sazonal da Météo-France La Réunion contabilizou 11 tempestades nomeadas (10 tropicais e 1 subtropical); 6 atingiram o estágio de ciclone tropical e 4 tornaram-se ciclones tropicais intensos. Sobre Gezani, descreve uma rápida intensificação antes do landfall em Toamasina, a 10 de fevereiro, seguida de reintensificação no Canal de Moçambique e passagem próxima de Inhambane na noite de 13 para 14 de fevereiro, com impactos significativos mas localizados. Este é contexto retrospetivo regional; as posições do gráfico e os campos de vento por agência continuam atribuídos ao IBTrACS.",
    gezaniRsmcSourceLabel: "Fonte da retrospectiva do RSMC:",
    gezaniRsmcSourceName: "Météo-France La Réunion, balanço da temporada ciclónica 2025–2026 (5 de maio de 2026)",
    gezaniRsmcActivityLink: "Abrir a página de atividade ciclónica do RSMC",
    gezaniCorrectionTitle: "Nota sobre o melhor trajeto",
    gezaniCorrectionText: "Em Toamasina, a 10 de fevereiro às 18 UTC, o IBTrACS regista 95 kt no campo WMO/RSMC e 89 kt no campo USA. Não classificar como Categoria 4 sem confirmar separadamente a agência e a escala utilizadas.",
    gezaniSourceLabel: "Fonte do trajeto:", gezaniAccessDate: "consultado em 7 de dezembro de 2026",
    gezaniCitation: "As coordenadas e os campos de vento por agência são atribuídos ao arquivo; as estimativas das agências e as escalas de média do vento não são diretamente intercambiáveis.",
    emptyTitle: "As análises estão a ser preparadas.", emptyText: "As análises publicadas aparecerão aqui com fontes de dados, métodos, gráficos e ficheiros.",
    sourcesLabel: "FONTES DE DADOS", sourcesTitle: "Começar com dados fiáveis.", sourcesIntro: "Explore estes portais para encontrar, descarregar e citar dados para as suas análises.",
    sourceCds: "Reanálise ERA5 e variáveis climáticas. Consulte a licença e cite o conjunto de dados.",
    sourceNasa: "Acesso a dados de observação da Terra e gestão de conta para conjuntos NASA.",
    sourceMarine: "Observações oceânicas e produtos de modelos para análise física e biogeoquímica.",
    sourceUsgs: "Pesquise e descarregue imagens de satélite e conjuntos de dados geoespaciais.",
    sourceNote: "Alguns portais exigem uma conta. Registe sempre o nome do produto, versão, período, data de acesso e licença.",
    workflowLabel: "DOS DADOS AO CONHECIMENTO", workflowTitle: "Um caminho claro<br>da fonte ao resultado.",
    stepOneTitle: "Fonte", stepOneText: "Escolher e citar um conjunto de dados fidedigno.",
    stepTwoTitle: "Processamento", stepTwoText: "Documentar métodos, variáveis e período.",
    stepThreeTitle: "Interpretação", stepThreeText: "Explicar resultados, incertezas e limitações.",
    stepFourTitle: "Partilha", stepFourText: "Publicar gráficos, mapas, tabelas e ficheiros de apoio.",
    workspaceLabel: "ÁREA DE PESQUISA", workspaceTitle: "A sua próxima análise<br>começa aqui.",
    workspaceIntro: "Inicie sessão para adicionar uma análise bilingue e carregar figuras, mapas, tabelas ou ficheiros de dados processados.",
    privacyNote: "Apenas o proprietário do site pode iniciar sessão. Ficheiros associados a análises publicadas ficam acessíveis publicamente. Não carregue dados privados ou restritos.",
    backendMissing: "A área de carregamento precisa de configuração do Supabase. Consulte o guia no repositório público.",
    backendReady: "Supabase ligado. Inicie sessão com a conta do proprietário para gerir análises.",
    backendLibraryMissing: "Não foi possível carregar o cliente Supabase. Verifique a ligação à internet e atualize a página.",
    backendConfigInvalid: "Configuração inválida do Supabase: ",
    loginTitle: "Acesso do proprietário", emailLabel: "Email", passwordLabel: "Palavra-passe", loginButton: "Iniciar sessão com segurança",
    editorTitle: "Editor de análises", signOut: "Terminar sessão", formBasics: "Detalhes da análise",
    titleEn: "Título (English)", titlePt: "Título (Português)", periodLabel: "Período", locationLabel: "Área de estudo",
    summaryEn: "Resumo (English)", summaryPt: "Resumo (Português)", questionEn: "Pergunta de investigação (English)", questionPt: "Pergunta de investigação (Português)",
    methodsEn: "Dados e métodos (English)", methodsPt: "Dados e métodos (Português)", resultsEn: "Resultados (English)", resultsPt: "Resultados (Português)",
    sourceNameLabel: "Conjunto de dados / produto", sourceUrlLabel: "URL dos dados", filesLabel: "Figuras, mapas, tabelas e ficheiros de apoio",
    filesHint: "Até 8 ficheiros, com 50 MB no máximo cada. Os anexos ficam públicos; carregue apenas dados que possa partilhar.",
    statusLabel: "Visibilidade", draftOption: "Rascunho", publishedOption: "Publicar publicamente", saveAnalysis: "Guardar análise",
    cancelEdit: "Cancelar edição", myAnalyses: "As minhas análises", footerCredentials: "Mestrando em Oceanografia · Licenciado em Geologia Marinha", existingFiles: "Os anexos existentes serão mantidos ao guardar esta análise.",
    loginRequired: "Ligue o Supabase e inicie sessão para gerir o seu trabalho.", signedInAs: "Sessão iniciada como ",
    statusDraft: "Rascunho", statusPublished: "Publicado", edit: "Editar", remove: "Apagar", confirmDelete: "Apagar esta análise e os ficheiros carregados?",
    questionLabel: "Pergunta de investigação", methodsLabel: "Dados e métodos", findingsLabel: "Resultados",
    sourcePrefix: "Dados: ", periodPrefix: "Período: ", locationPrefix: "Área de estudo: ", attachmentsLabel: "Ficheiros e figuras",
    saveSuccess: "Análise guardada.", deleteSuccess: "Análise e ficheiros apagados.", noOwnerRows: "Ainda não há análises na sua área.",
    loginError: "Falha ao iniciar sessão: ", loadError: "Não foi possível carregar as análises: ", saveError: "Não foi possível guardar a análise: ",
    deleteError: "Não foi possível apagar a análise: ", fileLimitError: "Escolha até 8 ficheiros, incluindo os anexos existentes.",
    fileTypeError: "Um ou mais ficheiros têm um formato não permitido.", fileSizeError: "Cada ficheiro deve ter no máximo 50 MB.",
    secureUrlError: "O link dos dados tem de usar HTTPS.", chooseFilesError: "Selecione um ficheiro permitido antes de guardar.",
    uploading: "A carregar ficheiros e a guardar a análise…", signInProgress: "A iniciar sessão…",
    opsLabel: "OCEANOGRAFIA OPERACIONAL", opsTitle: "Canal de Moçambique<br>quadro operacional.",
    opsIntro: "Triagem meteo-oceanográfica para apoiar o planeamento costeiro e marítimo em Nacala, Beira e Maputo; não é um aviso oficial.",
    opsLoading: "A carregar dados dos modelos…", opsNotUpdated: "À espera de dados", opsRefresh: "Atualizar dados",
    opsSevenDay: "PREVISÃO A SETE DIAS", opsSelectLocation: "Selecione uma localização costeira", opsWaveHeight: "Altura significativa das ondas (m)",
    opsWindSpeed: "Vento a 10 m (km/h)", opsRiskScreen: "TRIAGEM DE RISCO · 72 HORAS", opsAwaiting: "À espera de dados",
    opsNoAssessment: "SEM AVALIAÇÃO", opsRiskWaiting: "A triagem será apresentada quando os dados de previsão estiverem disponíveis.",
    opsRecommendation: "Apoio à decisão", opsRecommendationWaiting: "Consulte observações locais e avisos oficiais antes de agir.",
    opsScenarioKicker: "TESTE DE CENÁRIO", opsScenarioTitle: "Explore um estado do mar mais energético.",
    opsScenarioIntro: "Aplique aumentos transparentes aos picos previstos de vento e ondas nas próximas 72 horas. É um teste de sensibilidade, não uma previsão.",
    opsWaveIncrease: "Aumento da altura das ondas", opsWindIncrease: "Aumento da velocidade do vento", opsScenarioOutcome: "Triagem do cenário",
    opsScenarioWaiting: "À espera da localização selecionada", opsDataNoteTitle: "Dados e limitações",
    opsDataNote: "As estimativas e previsões dos modelos marinhos não são observações diretas de boias. A precisão costeira de ondas/correntes/nível do mar é limitada; o nível inclui maré e não é sobre-elevação de tempestade. Consulte as coordenadas da grelha mais próxima.",
    opsRiskMethodTitle: "Método de risco",
    opsRiskMethod: "Apenas bandas indicativas: atenção elevada com ondas ≥1,25 m ou vento ≥25 km/h ou rajadas ≥35 km/h; alta com ondas ≥2,5 m ou vento ≥40 km/h ou rajadas ≥55 km/h. Não são limites calibrados localmente nem avisos oficiais. Trate 0–48 h como orientação de curto prazo, os dias 3–5 com cautela e além do dia 5 apenas como contexto de cenário; não se indica probabilidade calibrada.",
    opsSourcesTitle: "Fontes integradas", opsLoaded: "Orientação dos modelos carregada para {count} de 3 locais.",
    opsPartial: "Dados parciais: {message}", opsFailed: "Não foi possível carregar os dados operacionais: {message}",
    opsLastModelTime: "Hora do modelo: {time}", opsNoData: "Sem valor atual",
    opsModelNowcast: "ESTIMATIVA DO MODELO", opsWaveShort: "Ondas", opsWindShort: "Vento a 10 m", opsSstShort: "Temperatura do mar",
    opsCurrentShort: "Corrente à superfície", opsNoForecast: "Previsão indisponível", opsMarineGrid: "Grelha marinha", opsWeatherGrid: "Grelha meteorológica",
    opsPeak72: "Pico previsto nas próximas 72 h", opsRiskLow: "BAIXO", opsRiskModerate: "MODERADO", opsRiskHigh: "ELEVADO",
    opsRiskUnknown: "DESCONHECIDO", opsWavePeak: "Pico de ondas", opsWindPeak: "Pico de vento a 10 m", opsGustPeak: "Pico de rajada",
    opsSeaLevel: "Nível do mar incl. maré", opsRainChance: "Probabilidade de chuva (contexto)",
    opsSstRange: "A temperatura superficial do mar modelada difere {range} °C entre os locais disponíveis; é um contraste espacial, não uma anomalia.",
    opsBriefKicker: "PARECER OPERACIONAL", opsBriefTitle: "Síntese para apoio à decisão",
    opsBriefScope: "Apoio à segurança marítima e ao planeamento costeiro em Nacala, Beira e Maputo.",
    opsBriefCurrentLabel: "Situação atual", opsBriefFutureLabel: "Cenário futuro",
    opsBriefRiskLabel: "Risco, impacto e probabilidade", opsBriefConfidenceLabel: "Confiança e incerteza",
    opsBriefDecisionLabel: "Utilizadores e decisões", opsBriefFeedbackLabel: "Retroalimentação e melhoria",
    opsBriefWaiting: "À espera dos dados da localização selecionada.",
    opsBriefCurrent: "{site}: condições atuais modeladas — ondas {wave} m, vento a 10 m {wind} km/h, temperatura superficial do mar {sst} °C e corrente superficial {current} m/s.",
    opsBriefFuture: "Picos modelados nas próximas 72 h: ondas {wave} m às {waveTime}; vento {wind} km/h e rajadas {gust} km/h. Use a previsão para além de 48 h com cautela.",
    opsBriefRisk: "Banda de triagem {risk}; severidade potencial do impacto: {impact}. Possíveis afetados: operações portuárias e utilizadores de pequenas embarcações. Não é estimada a probabilidade do evento com esta previsão determinística única.",
    opsImpactLow: "condições abaixo das bandas demonstrativas; o risco não é excluído",
    opsImpactModerate: "possíveis atrasos ou perturbações em atividades expostas",
    opsImpactHigh: "condições potencialmente perigosas que exigem avaliação das autoridades locais",
    opsBriefConfidence: "Confiança qualitativa limitada: orientação de um modelo sem validação local. A confiança diminui com o horizonte; a diferença entre grelhas costeiras e a ausência de observações locais são incertezas importantes.",
    opsBriefDecision: "Autoridades marítimas, portos, operadores de pequenas embarcações, comunidades piscatórias e operadores turísticos costeiros podem usar esta triagem no planeamento, consultando observações locais e avisos oficiais antes das operações.",
    opsBriefFeedback: "Após cada período de previsão, documente observações locais correspondentes, com a respetiva fonte e hora, numa análise de verificação. Compare os erros por variável e horizonte; reveja as bandas de triagem apenas quando houver evidência suficiente.",
    opsBriefFeedbackLink: "Registar uma verificação",
    opsObservationSystem: "Sistema de observação: altura/direção/período das ondas, temperatura superficial do mar, velocidade/direção da corrente e nível do mar com maré; vento a 10 m, rajadas e probabilidade de precipitação. A página solicita dados atuais e horários e atualiza-os a cada 30 minutos; os ciclos dos modelos do fornecedor podem ser diferentes. São estimativas de modelo nas grelhas separadas indicadas acima.",
    opsRecHigh: "Condições modeladas elevadas: consulte avisos marítimos oficiais e da autoridade portuária. Adie atividade de pequenas embarcações se recomendado pelas autoridades locais; confirme com observações locais.",
    opsRecModerate: "Reavalie antes da saída, consulte observações locais e avisos oficiais e atualize a previsão perto da operação.",
    opsRecLow: "Dentro das bandas indicativas deste painel. Continue a acompanhar observações locais e avisos marítimos oficiais.",
    opsScenarioSame: "O cenário mantém-se {risk} (base {base}).",
    opsScenarioChanged: "O cenário passa de {base} para {risk}. É um teste determinístico de stress, não uma probabilidade.",
    opsScenarioMetrics: "Picos no cenário: ondas {wave} m · vento {wind} km/h · rajadas {gust} km/h.",
    stationNacala: "Nacala", stationBeira: "Beira", stationMaputo: "Maputo",
    opsChartDescription: "Orientação horária do modelo para ondas e vento a 10 m durante sete dias."
  }
};

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const languageButton = document.querySelector(".language-toggle");
let language = "en";
let cycloneFeedSnapshot = null;
let cycloneFeedError = "";
let cycloneFeedLoading = false;
let cycloneHistorySnapshot = null;
let cycloneHistoryError = "";
let cycloneHistoryLoading = false;
let gezaniOceanSnapshot = null;
let gezaniOceanError = "";
let gezaniOceanLoading = false;
let client = null;
let session = null;
let backendProblem = "";
let backendProblemDetail = "";
let analysisBeingEdited = null;
let existingAssets = [];
let ownerRows = [];
const operationalLocations = [
  { id: "nacala", nameKey: "stationNacala", latitude: -14.54, longitude: 40.67 },
  { id: "beira", nameKey: "stationBeira", latitude: -19.84, longitude: 34.84 },
  { id: "maputo", nameKey: "stationMaputo", latitude: -25.97, longitude: 32.58 }
];
const operationalData = new Map();
let selectedOperationalLocation = "beira";
let operationalLoadInProgress = false;
let operationalStatusMode = "loading";
let operationalStatusDetail = "";
let operationalSuccessCount = 0;
let operationalModelTime = "";

const backendStatus = document.getElementById("backend-status");
const loginForm = document.getElementById("login-form");
const editor = document.getElementById("workspace-editor");
const publicList = document.getElementById("published-analyses");
const ownerList = document.getElementById("owner-analyses");
const analysisForm = document.getElementById("analysis-form");

function t(key) {
  return translations[language][key] || translations.en[key] || key;
}

function formatCycloneUtc(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return t("cycloneUnknownTime");
  return `${new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC"
  }).format(date)} UTC`;
}

function safeInamAlertUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.hostname === "inam.gov.mz") return url.href;
  } catch {
    return "";
  }
  return "";
}

function appendAlertDetail(list, labelKey, value) {
  if (typeof value !== "string" || !value.trim()) return;
  const row = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = t(labelKey);
  description.textContent = value.trim().slice(0, 500);
  row.append(term, description);
  list.append(row);
}

function createCycloneAlertCard(alert) {
  const article = document.createElement("article");
  article.className = "cyclone-alert-card";

  const event = document.createElement("p");
  event.className = "cyclone-alert-event";
  event.textContent = alert.event || "INAM CAP";
  article.append(event);

  const heading = document.createElement("h3");
  heading.textContent = alert.headline || alert.title || alert.event || "INAM CAP alert";
  article.append(heading);

  if (alert.description) {
    const description = document.createElement("p");
    description.className = "cyclone-alert-description";
    description.textContent = alert.description.slice(0, 1800);
    article.append(description);
  }

  const details = document.createElement("dl");
  appendAlertDetail(details, "cycloneAlertSeverity", alert.severity);
  appendAlertDetail(details, "cycloneAlertUrgency", alert.urgency);
  appendAlertDetail(details, "cycloneAlertCertainty", alert.certainty);
  appendAlertDetail(details, "cycloneAlertAreas", Array.isArray(alert.areas) ? alert.areas.join(", ") : "");
  appendAlertDetail(details, "cycloneAlertExpires", alert.expires ? formatCycloneUtc(alert.expires) : "");
  if (details.childElementCount) article.append(details);

  const linkUrl = safeInamAlertUrl(alert.web_url);
  if (linkUrl) {
    const link = document.createElement("a");
    link.href = linkUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = t("cycloneAlertSource");
    article.append(link);
  }
  return article;
}

function formatCycloneHistoryDate(value) {
  const text = String(value || "").trim();
  const normalized = text.includes("T")
    ? (/Z$|[+-]\d{2}:\d{2}$/.test(text) ? text : `${text}Z`)
    : `${text.replace(" ", "T")}Z`;
  const date = new Date(normalized);
  if (!Number.isFinite(date.getTime())) return "—";
  return new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC"
  }).format(date);
}

function formatHistoryWind(peak) {
  if (!peak || !Number.isFinite(Number(peak.value))) return "—";
  return `${Math.round(Number(peak.value))}`;
}

function renderCycloneHistory() {
  const status = document.getElementById("cyclone-history-status");
  const tableBody = document.getElementById("cyclone-history-table-body");
  if (!status || !tableBody) return;

  tableBody.replaceChildren();
  if (cycloneHistoryLoading && !cycloneHistorySnapshot) {
    status.textContent = t("cycloneHistoryLoading");
    return;
  }
  if (!cycloneHistorySnapshot) {
    status.textContent = cycloneHistoryError
      ? `${t("cycloneHistoryLoadError")} ${cycloneHistoryError}`
      : t("cycloneHistoryPending");
    return;
  }
  if (cycloneHistorySnapshot.status === "pending") {
    status.textContent = t("cycloneHistoryPending");
    return;
  }

  const storms = cycloneHistorySnapshot.storms;
  status.textContent = t("cycloneHistoryUpdated")
    .replace("{date}", formatCycloneHistoryDate(cycloneHistorySnapshot.generated_at))
    .replace("{count}", String(storms.length));
  if (cycloneHistoryError) status.textContent += ` ${cycloneHistoryError}`;

  for (const storm of storms) {
    const row = document.createElement("tr");
    const values = [
      storm.season,
      storm.name,
      storm.positions_in_area,
      `${formatCycloneHistoryDate(storm.first_position)} – ${formatCycloneHistoryDate(storm.last_position)}`,
      storm.nearest_land && Number.isFinite(Number(storm.nearest_land.km))
        ? new Intl.NumberFormat(language === "pt" ? "pt-PT" : "en-GB", { maximumFractionDigits: 0 })
          .format(Number(storm.nearest_land.km))
        : "—",
      [
        formatHistoryWind(storm.peak_wind_kts?.wmo),
        formatHistoryWind(storm.peak_wind_kts?.reunion),
        formatHistoryWind(storm.peak_wind_kts?.usa)
      ].join(" · ")
    ];
    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = String(value ?? "—");
      row.append(cell);
    }
    tableBody.append(row);
  }
}

function formatOceanNumber(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(language === "pt" ? "pt-PT" : "en-GB", {
    maximumFractionDigits: digits
  }).format(Number(value));
}

function formatOceanGridLocation(product) {
  const coordinates = product?.grid_coordinates;
  if (product?.status !== "ok" || !coordinates) return "—";
  const lat = formatOceanNumber(coordinates.latitude, 3);
  const lon = formatOceanNumber(coordinates.longitude, 3);
  const distance = formatOceanNumber(coordinates.distance_from_requested_km, 1);
  return `${lat}°, ${lon}° (${distance} km)`;
}

function formatOceanPeak(peak) {
  if (!peak || peak.hs_max_m === null || peak.hs_max_m === undefined) return "—";
  const height = `${formatOceanNumber(peak.hs_max_m, 2)} m`;
  const timestamp = formatCycloneHistoryDate(peak.time_utc);
  const period = peak.mean_wave_period_s === null || peak.mean_wave_period_s === undefined
    ? ""
    : ` · ${formatOceanNumber(peak.mean_wave_period_s, 1)} s`;
  return `${height} · ${timestamp}${period}`;
}

const gezaniVisualVariables = {
  sst_c: {
    label: "gezaniMapSst", source: "physical", mapField: "sst_c",
    seriesProduct: "physical", seriesField: "sst_c", unit: "°C"
  },
  current_speed_ms: {
    label: "gezaniMapCurrent", source: "physical", mapField: "current_speed_ms",
    seriesProduct: "physical", seriesField: "current_speed_ms", unit: "m s⁻¹"
  },
  chlor_a_mg_m3: {
    label: "gezaniMapChlorophyll", source: "chlorophyll", mapField: "chlor_a_mg_m3",
    seriesProduct: "chlorophyll", seriesField: "chlor_a_mg_m3", unit: "mg m⁻³"
  },
  hs_max_m: {
    label: "gezaniMapWaves", source: "waves", mapField: "hs_max_m",
    seriesProduct: "waves", seriesField: "hs_max_m", unit: "m"
  },
  wave_energy_max_j_m2: {
    label: "gezaniMapWaveEnergy", source: "waves", mapField: "wave_energy_max_j_m2",
    unit: "J m⁻²"
  },
  daily_sst_max_c: {
    label: "gezaniDailySst", source: "era5_sst", unit: "°C",
    sourceLabel: "gezaniMapSourceEra5Sst"
  },
  sst_anomaly_c: {
    label: "gezaniSstAnomaly", source: "era5_sst", unit: "°C",
    sourceLabel: "gezaniMapSourceEra5Sst"
  }
};

const gezaniSeriesColours = ["#087da1", "#18a5a4", "#d46b45", "#7d6aaf"];
let gezaniMapInstance = null;
let gezaniGridLayer = null;
let gezaniStationLayer = null;
let gezaniGridRenderer = null;
let gezaniMapTileError = false;

function gezaniValueColour(value, minimum, maximum) {
  const stops = [
    [0, [233, 246, 248]],
    [0.35, [78, 177, 190]],
    [0.68, [243, 204, 104]],
    [1, [203, 91, 67]]
  ];
  const position = maximum === minimum ? 0.5 : (value - minimum) / (maximum - minimum);
  const upperIndex = Math.max(1, stops.findIndex(([stop]) => stop >= position));
  const [lowerPosition, lower] = stops[upperIndex - 1];
  const [upperPosition, upper] = stops[upperIndex];
  const fraction = Math.max(0, Math.min(1, (position - lowerPosition) / (upperPosition - lowerPosition)));
  const channels = lower.map((channel, index) => Math.round(channel + (upper[index] - channel) * fraction));
  return `rgb(${channels.join(",")})`;
}

function gezaniAnomalyColour(value, limit) {
  const stops = [
    [0, [33, 102, 172]],
    [0.25, [103, 169, 207]],
    [0.5, [247, 247, 247]],
    [0.75, [239, 138, 98]],
    [1, [178, 24, 43]]
  ];
  const position = limit === 0 ? 0.5 : (value + limit) / (2 * limit);
  const upperIndex = Math.max(1, stops.findIndex(([stop]) => stop >= position));
  const [lowerPosition, lower] = stops[upperIndex - 1];
  const [upperPosition, upper] = stops[upperIndex];
  const fraction = Math.max(0, Math.min(1, (position - lowerPosition) / (upperPosition - lowerPosition)));
  const channels = lower.map((channel, index) => Math.round(channel + (upper[index] - channel) * fraction));
  return `rgb(${channels.join(",")})`;
}

function gezaniCanvasMessage(canvas, message) {
  if (!canvas) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#657b88";
  context.font = "16px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(message, canvas.width / 2, canvas.height / 2, canvas.width - 40);
}

function gezaniCellEdges(axis, index, lowerBound, upperBound) {
  if (axis.length === 1) return [lowerBound, upperBound];
  const before = index === 0 ? axis[index] - (axis[index + 1] - axis[index]) / 2 : (axis[index - 1] + axis[index]) / 2;
  const after = index === axis.length - 1 ? axis[index] + (axis[index] - axis[index - 1]) / 2 : (axis[index] + axis[index + 1]) / 2;
  return [Math.max(lowerBound, Math.min(before, after)), Math.min(upperBound, Math.max(before, after))];
}


function renderGezaniMap() {
  const mapElement = document.getElementById("gezani-map");
  const caption = document.getElementById("gezani-map-caption");
  const legend = document.getElementById("gezani-map-legend");
  const mode = document.getElementById("gezani-map-mode")?.value || "phase";
  const phaseVariable = gezaniVisualVariables[document.getElementById("gezani-map-variable")?.value];
  const variable = mode === "daily_sst"
    ? gezaniVisualVariables.daily_sst_max_c
    : mode === "sst_anomaly"
      ? gezaniVisualVariables.sst_anomaly_c
      : phaseVariable;
  const phase = document.getElementById("gezani-map-phase")?.value || "PRE";
  const dateSelect = document.getElementById("gezani-map-date");
  const anomalySelect = document.getElementById("gezani-map-anomaly");
  if (!mapElement || !caption || !legend || !variable || !dateSelect || !anomalySelect) return;

  legend.replaceChildren();
  document.getElementById("gezani-map-variable-control").hidden = mode !== "phase";
  document.getElementById("gezani-map-phase-control").hidden = mode !== "phase";
  document.getElementById("gezani-map-date-control").hidden = mode !== "daily_sst";
  document.getElementById("gezani-map-anomaly-control").hidden = mode !== "sst_anomaly";
  if (!window.L) {
    caption.textContent = t("gezaniMapLibraryUnavailable");
    mapElement.textContent = t("gezaniMapLibraryUnavailable");
    mapElement.setAttribute("aria-label", t("gezaniMapLibraryUnavailable"));
    return;
  }
  mapElement.setAttribute("aria-label", t("gezaniMapTitle"));
  if (!gezaniMapInstance) {
    gezaniMapInstance = L.map(mapElement, {
      preferCanvas: true,
      scrollWheelZoom: true
    });
    const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      minZoom: 3,
      maxZoom: 12
    }).addTo(gezaniMapInstance);
    tileLayer.on("tileerror", () => {
      gezaniMapTileError = true;
      caption.textContent = t("gezaniMapTileError");
    });
    gezaniGridLayer = L.layerGroup().addTo(gezaniMapInstance);
    gezaniStationLayer = L.layerGroup().addTo(gezaniMapInstance);
    gezaniGridRenderer = L.canvas({ padding: 0.5 });
    gezaniMapInstance.fitBounds([[-26, 30], [-10, 42]], { padding: [8, 8] });
    window.requestAnimationFrame(() => gezaniMapInstance.invalidateSize());
    // SO coordenadas - nada mais
    if (!window.__gezaniGraticuleLayer) {
      window.__gezaniGraticuleLayer = L.layerGroup().addTo(gezaniMapInstance);
      for (let lat = -26; lat <= -10; lat += 2) {
        L.polyline([[lat, 30], [lat, 42]], { color: "#8b979e", weight: 0.7, dashArray: "3 4", interactive: false }).addTo(window.__gezaniGraticuleLayer);
        L.marker([lat, 30.15], { interactive: false, icon: L.divIcon({ className: "gezani-graticule-label", html: `${Math.abs(lat)}°S`, iconSize: [36, 14], iconAnchor: [18, 7] }) }).addTo(window.__gezaniGraticuleLayer);
      }
      for (let lon = 30; lon <= 42; lon += 2) {
        L.polyline([[-26, lon], [-10, lon]], { color: "#8b979e", weight: 0.7, dashArray: "3 4", interactive: false }).addTo(window.__gezaniGraticuleLayer);
        L.marker([-26.15, lon], { interactive: false, icon: L.divIcon({ className: "gezani-graticule-label", html: `${lon}°E`, iconSize: [36, 14], iconAnchor: [18, 7] }) }).addTo(window.__gezaniGraticuleLayer);
      }
    }
  }

  if (gezaniMapTileError) {
    caption.textContent = t("gezaniMapTileError");
    return;
  }

  gezaniGridLayer.clearLayers();
  gezaniStationLayer.clearLayers();

  const stations = Array.isArray(gezaniOceanSnapshot?.stations) ? gezaniOceanSnapshot.stations : [];
  for (const [index, station] of stations.entries()) {
    const coordinates = station.requested_coordinates;
    if (!coordinates || !Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) continue;
    L.circleMarker([coordinates.latitude, coordinates.longitude], {
      color: "#ffffff",
      fillColor: gezaniSeriesColours[index % gezaniSeriesColours.length],
      fillOpacity: 1,
      radius: 5,
      weight: 1.5
    })
      .bindTooltip(station.name || "—", { direction: "top" })
      .addTo(gezaniStationLayer);
  }

  const stationLegend = document.createElement("div");
  stationLegend.className = "gezani-map-stations";
  for (const [index, station] of stations.entries()) {
    const item = document.createElement("span");
    const marker = document.createElement("i");
    marker.style.backgroundColor = gezaniSeriesColours[index % gezaniSeriesColours.length];
    item.append(marker, document.createTextNode(station.name || "—"));
    stationLegend.append(item);
  }
  legend.append(stationLegend);

  let grid;
  let matrix;
  let captionText;
  if (mode === "daily_sst") {
    const dailyMaps = gezaniOceanSnapshot?.maps?.era5_sst?.daily_max_c || {};
    const dates = Object.keys(dailyMaps).sort();
    const selectedDate = dateSelect.value;
    dateSelect.replaceChildren();
    if (!dates.length) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = t("gezaniMapNoDates");
      dateSelect.append(option);
      caption.textContent = t("gezaniMapNoDates");
      return;
    } else {
      for (const date of dates) {
        const option = document.createElement("option");
        option.value = date;
        option.textContent = new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
          dateStyle: "medium",
          timeZone: "UTC"
        }).format(new Date(`${date}T00:00:00Z`));
        dateSelect.append(option);
      }
      dateSelect.value = dates.includes(selectedDate) ? selectedDate : dates[0];
    }
    grid = gezaniOceanSnapshot?.maps?.era5_sst?.grid;
    matrix = dailyMaps[dateSelect.value];
  } else if (mode === "sst_anomaly") {
    const comparison = anomalySelect.value || "CYCLONE_MINUS_PRE";
    grid = gezaniOceanSnapshot?.maps?.era5_sst?.grid;
    matrix = gezaniOceanSnapshot?.maps?.era5_sst?.anomalies_c?.[comparison];
    const comparisonLabel = t(comparison === "POST_MINUS_PRE"
      ? "gezaniMapAnomalyPostPre"
      : "gezaniMapAnomalyCyclonePre");
    const resolution = grid?.resolution_degrees == null ? "—" : formatOceanNumber(grid.resolution_degrees, 3);
    captionText = t("gezaniAnomalyCaption")
      .replace("{comparison}", comparisonLabel)
      .replace("{resolution}", resolution);
  } else {
    grid = gezaniOceanSnapshot?.maps?.[variable.source]?.grid;
    matrix = gezaniOceanSnapshot?.maps?.[variable.source]?.phases?.[phase]?.[variable.mapField];
    const phaseLabels = {
      PRE: t("gezaniMapPhasePre"),
      CYCLONE: t("gezaniMapPhaseCyclone"),
      POST: t("gezaniMapPhasePost")
    };
    const resolution = grid?.resolution_degrees == null ? "—" : formatOceanNumber(grid.resolution_degrees, 3);
    const sourceLabel = variable.sourceLabel || `gezaniMapSource${variable.source[0].toUpperCase()}${variable.source.slice(1)}`;
    captionText = t("gezaniMapCaption")
      .replace("{source}", t(sourceLabel))
      .replace("{phase}", phaseLabels[phase] || phase)
      .replace("{resolution}", resolution);
  }

  if (!Array.isArray(grid?.latitudes) || !Array.isArray(grid?.longitudes) || !Array.isArray(matrix)) {
    caption.textContent = t("gezaniMapUnavailable");
    return;
  }

  const values = matrix.flat().filter(value => Number.isFinite(value));
  if (!values.length) {
    caption.textContent = t("gezaniMapNoValues");
    return;
  }

  const bounds = gezaniOceanSnapshot.study_area || { west: 30, east: 42, north: -10, south: -26 };
  // Escalas FIXAS por variavel - iguais em todas as fases/datas, para analise justa
  const fixedScales = {
    sst_c: [25, 31], daily_sst_max_c: [25, 31],
    current_speed_ms: [0, 1.6],
    chlor_a_mg_m3: [0.01, 100],
    hs_max_m: [0, 8],
    wave_energy_max_j_m2: [100, 32000]
  };
  let minimum = Math.min(...values);
  let maximum = Math.max(...values);
  const fixed = fixedScales[variable.mapField];
  if (fixed) { minimum = fixed[0]; maximum = fixed[1]; }
  const isChlorophyll = variable.mapField === "chlor_a_mg_m3";
  const useLogScale = variable.mapField === "chlor_a_mg_m3" || variable.mapField === "wave_energy_max_j_m2";
  const anomalyLimit = mode === "sst_anomaly" ? 2.5 : Math.max(Math.abs(minimum), Math.abs(maximum));

  // FALLBACK GARANTIDO: retângulos (versão que já funcionava). Se o overlay
  // suave falhar, a cor continua visível. A camada suave é desenhada depois, por cima.
  for (let row = 0; row < Math.min(grid.latitudes.length, matrix.length); row += 1) {
    if (!Array.isArray(matrix[row])) continue;
    const [south, north] = gezaniCellEdges(grid.latitudes, row, bounds.south, bounds.north);
    for (let column = 0; column < Math.min(grid.longitudes.length, matrix[row].length); column += 1) {
      const value = matrix[row][column];
      if (!Number.isFinite(value)) continue;
      const [west, east] = gezaniCellEdges(grid.longitudes, column, bounds.west, bounds.east);
      const colourValue = fixed ? Math.max(minimum, Math.min(maximum, value)) : value;
      const colour = mode === "sst_anomaly" ? gezaniAnomalyColour(value, anomalyLimit)
        : useLogScale ? gezaniValueColour(Math.log10(Math.max(colourValue, minimum)), Math.log10(minimum), Math.log10(maximum))
        : gezaniValueColour(colourValue, minimum, maximum);
      L.rectangle([[south, west], [north, east]], { color: colour, weight: 0, fillColor: colour, fillOpacity: 0.88, interactive: false }).addTo(gezaniGridLayer);
    }
  }
  console.log("[gezani-map] grelha desenhada: retangulos OK, min", minimum, "max", maximum, "celulas", values.length);

  // Cartopy-style smooth field (FAST): direct index + precomputed colour LUT.
  // The previous version scanned the grid for every pixel and froze the browser,
  // so only the stations (drawn before the grid) were visible.
  const canvas = document.createElement("canvas");
  const W = 360; const H = 480;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(W, H);
  const lats = grid.latitudes; const lons = grid.longitudes;
  const lat0 = lats[0]; const lon0 = lons[0];
  const latStep = (lats[lats.length - 1] - lat0) / (lats.length - 1) || 1;
  const lonStep = (lons[lons.length - 1] - lon0) / (lons.length - 1) || 1;
  const LUT = [];
  for (let k = 0; k < 256; k += 1) {
    const v = useLogScale ? Math.pow(10, Math.log10(minimum) + (Math.log10(maximum) - Math.log10(minimum)) * (k / 255)) : minimum + (maximum - minimum) * (k / 255);
    const c = mode === "sst_anomaly" ? gezaniAnomalyColour(v, anomalyLimit) : gezaniValueColour(v, minimum, maximum);
    LUT.push(c.match(/\d+/g).map(Number));
  }
  for (let y = 0; y < H; y += 1) {
    const lat = bounds.north + (bounds.south - bounds.north) * (y / (H - 1));
    const fy = (lat - lat0) / latStep;
    const i0 = Math.max(0, Math.min(matrix.length - 2, Math.floor(fy)));
    const ty = Math.max(0, Math.min(1, fy - i0));
    for (let x = 0; x < W; x += 1) {
      const lon = bounds.west + (bounds.east - bounds.west) * (x / (W - 1));
      const fx = (lon - lon0) / lonStep;
      const j0 = Math.max(0, Math.min(lons.length - 2, Math.floor(fx)));
      const tx = Math.max(0, Math.min(1, fx - j0));
      const idx = (y * W + x) * 4;
      // Bilinear interpolation, skipping null (land) cells
      let sv = 0; let sw = 0;
      const corners = [[0, 0, (1 - ty) * (1 - tx)], [0, 1, (1 - ty) * tx], [1, 0, ty * (1 - tx)], [1, 1, ty * tx]];
      for (const [di, dj, w] of corners) {
        const row = matrix[i0 + di];
        const v = Array.isArray(row) ? row[j0 + dj] : null;
        if (!Number.isFinite(v)) continue;
        sv += w * v; sw += w;
      }
      if (!sw) { img.data[idx + 3] = 0; continue; }
      const v = sv / sw;
      const lutIdx = mode === "sst_anomaly"
        ? Math.max(0, Math.min(255, Math.round(((v + anomalyLimit) / (2 * anomalyLimit || 1)) * 255)))
        : useLogScale ? Math.max(0, Math.min(255, Math.round(((Math.log10(Math.max(v, minimum)) - Math.log10(minimum)) / ((Math.log10(maximum) - Math.log10(minimum)) || 1)) * 255)))
        : Math.max(0, Math.min(255, Math.round(((v - minimum) / ((maximum - minimum) || 1)) * 255)));
      const [r, g, b] = LUT[lutIdx];
      img.data[idx] = r; img.data[idx + 1] = g; img.data[idx + 2] = b; img.data[idx + 3] = 235;
    }
  }
  ctx.putImageData(img, 0, 0);
  try { const overlay = L.imageOverlay(canvas.toDataURL(), [[bounds.south, bounds.west], [bounds.north, bounds.east]], { opacity: 0.96, interactive: false, zIndex: 500 }).addTo(gezaniGridLayer); overlay.bringToFront(); console.log('[gezani-map] camada suave OK'); } catch (e) { console.warn('[gezani-map] camada suave falhou, ficam os retangulos', e); }

  if (mode === "daily_sst") {
    const date = new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
      dateStyle: "medium",
      timeZone: "UTC"
    }).format(new Date(`${dateSelect.value}T00:00:00Z`));
    const resolution = grid.resolution_degrees == null ? "—" : formatOceanNumber(grid.resolution_degrees, 3);
    captionText = t("gezaniDailySstCaption")
      .replace("{date}", date)
      .replace("{resolution}", resolution);
  }
  caption.textContent = captionText;

  const gradient = document.createElement("div");
  gradient.className = mode === "sst_anomaly"
    ? "gezani-legend-gradient gezani-legend-gradient-diverging"
    : "gezani-legend-gradient";
  const labels = document.createElement("div");
  labels.className = "gezani-legend-labels";
  const low = document.createElement("span");
  low.textContent = mode === "sst_anomaly"
    ? `${formatOceanNumber(-anomalyLimit, 2)} ${variable.unit}`
    : `${formatOceanNumber(minimum, 3)} ${variable.unit}`;
  const middle = document.createElement("span");
  middle.textContent = mode === "sst_anomaly"
    ? `${formatOceanNumber(0, 2)} ${variable.unit}`
    : useLogScale ? `${formatOceanNumber(Math.sqrt(minimum * maximum), 2)} ${variable.unit}` : `${formatOceanNumber((minimum + maximum) / 2, 3)} ${variable.unit}`;
  const high = document.createElement("span");
  high.textContent = `${formatOceanNumber(mode === "sst_anomaly" ? anomalyLimit : maximum, mode === "sst_anomaly" ? 2 : 3)} ${variable.unit}`;
  labels.append(low, middle, high);
  legend.append(gradient, labels);
}

function renderGezaniSeries() {
  const canvas = document.getElementById("gezani-series-canvas");
  const legend = document.getElementById("gezani-series-legend");
  const variable = gezaniVisualVariables[document.getElementById("gezani-series-variable")?.value];
  if (!canvas || !legend || !variable) return;
  legend.replaceChildren();
  const stations = gezaniOceanSnapshot?.stations;
  if (!Array.isArray(stations)) {
    gezaniCanvasMessage(canvas, t("gezaniSeriesUnavailable"));
    canvas.setAttribute("aria-label", t("gezaniSeriesUnavailable"));
    return;
  }

  const days = Array.from({ length: 11 }, (_, index) => `2026-02-${String(index + 8).padStart(2, "0")}`);
  const seriesByStation = stations.map(station => {
    const product = station[variable.seriesProduct];
    const daily = variable.seriesProduct === "waves" ? product?.daily_max_hs : product?.daily_series;
    const valuesByDate = new Map((daily || []).map(item => [item.date, item[variable.seriesField]]));
    return {
      name: station.name || "—",
      values: days.map(day => valuesByDate.get(day))
    };
  });
  const numericValues = seriesByStation.flatMap(series => series.values).filter(Number.isFinite);
  if (!numericValues.length) {
    gezaniCanvasMessage(canvas, t("gezaniSeriesUnavailable"));
    canvas.setAttribute("aria-label", t("gezaniSeriesUnavailable"));
    return;
  }

  const context = canvas.getContext("2d");
  if (!context) return;
  const width = canvas.width;
  const height = canvas.height;
  const margin = { top: 24, right: 24, bottom: 52, left: 72 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  let minimum = Math.min(...numericValues);
  let maximum = Math.max(...numericValues);
  if (minimum === maximum) {
    const padding = Math.abs(minimum) * 0.1 || 1;
    minimum -= padding;
    maximum += padding;
  }
  const x = index => margin.left + (index / (days.length - 1)) * plotWidth;
  const y = value => margin.top + ((maximum - value) / (maximum - minimum)) * plotHeight;

  context.clearRect(0, 0, width, height);
  context.font = "13px sans-serif";
  context.strokeStyle = "#e0e9ec";
  context.fillStyle = "#607985";
  context.textAlign = "right";
  context.textBaseline = "middle";
  for (let tick = 0; tick <= 4; tick += 1) {
    const value = maximum - ((maximum - minimum) * tick) / 4;
    const py = y(value);
    context.beginPath();
    context.moveTo(margin.left, py);
    context.lineTo(margin.left + plotWidth, py);
    context.stroke();
    context.fillText(formatOceanNumber(value, 2), margin.left - 9, py);
  }
  context.textAlign = "center";
  context.textBaseline = "top";
  for (let index = 0; index < days.length; index += 2) {
    context.fillText(String(index + 8), x(index), margin.top + plotHeight + 10);
  }
  context.fillStyle = "#304e5d";
  context.textBaseline = "bottom";
  const monthLabel = new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date("2026-02-01T00:00:00Z"));
  context.fillText(monthLabel, margin.left + plotWidth / 2, height - 2);

  for (const [seriesIndex, series] of seriesByStation.entries()) {
    const colour = gezaniSeriesColours[seriesIndex % gezaniSeriesColours.length];
    context.strokeStyle = colour;
    context.lineWidth = 3;
    context.beginPath();
    let activeSegment = false;
    for (let index = 0; index < series.values.length; index += 1) {
      const value = series.values[index];
      if (!Number.isFinite(value)) {
        activeSegment = false;
        continue;
      }
      if (activeSegment) context.lineTo(x(index), y(value));
      else {
        context.moveTo(x(index), y(value));
        activeSegment = true;
      }
    }
    context.stroke();
    for (let index = 0; index < series.values.length; index += 1) {
      const value = series.values[index];
      if (!Number.isFinite(value)) continue;
      context.beginPath();
      context.arc(x(index), y(value), 4, 0, Math.PI * 2);
      context.fillStyle = colour;
      context.fill();
    }

    const item = document.createElement("span");
    const marker = document.createElement("i");
    marker.style.backgroundColor = colour;
    item.append(marker, document.createTextNode(series.name));
    legend.append(item);
  }
  canvas.setAttribute("aria-label", `${t(variable.label)} · ${t("gezaniSeriesTitle")}`);
}

function renderGezaniVisualizations() {
  renderGezaniMap();
  renderGezaniSeries();
}

function renderGezaniOceanAnalysis() {
  const status = document.getElementById("gezani-analysis-status");
  const physicalBody = document.getElementById("gezani-physical-table-body");
  const waveBody = document.getElementById("gezani-wave-table-body");
  const peakStatus = document.getElementById("gezani-wave-peak-check");
  const warningList = document.getElementById("gezani-analysis-warnings");
  if (!status || !physicalBody || !waveBody || !peakStatus || !warningList) return;

  renderGezaniVisualizations();
  physicalBody.replaceChildren();
  waveBody.replaceChildren();
  warningList.replaceChildren();

  if (gezaniOceanLoading && !gezaniOceanSnapshot) {
    status.textContent = t("gezaniAnalysisLoading");
    peakStatus.textContent = "";
    return;
  }
  if (!gezaniOceanSnapshot) {
    status.textContent = gezaniOceanError
      ? `${t("gezaniAnalysisLoadError")} ${gezaniOceanError}`
      : t("gezaniAnalysisPending");
    peakStatus.textContent = "";
    return;
  }
  if (gezaniOceanSnapshot.status === "pending") {
    status.textContent = t("gezaniAnalysisPending");
    peakStatus.textContent = "";
    return;
  }

  const stations = gezaniOceanSnapshot.stations;
  const products = ["physical", "chlorophyll", "waves"];
  const available = stations.reduce(
    (count, station) => count + products.filter(product => station[product]?.status === "ok").length,
    0
  );
  const statusKey = gezaniOceanSnapshot.status === "complete"
    ? "gezaniAnalysisComplete"
    : "gezaniAnalysisPartial";
  status.textContent = t(statusKey)
    .replace("{date}", formatCycloneHistoryDate(gezaniOceanSnapshot.generated_at))
    .replace("{available}", String(available))
    .replace("{total}", String(stations.length * products.length));

  const phaseLabels = {
    PRE: t("gezaniPhasePre"),
    CYCLONE: t("gezaniPhaseCyclone"),
    POST: t("gezaniPhasePost")
  };
  const phaseKeys = ["PRE", "CYCLONE", "POST"];
  for (const station of stations) {
    for (const phase of phaseKeys) {
      const physical = station.physical?.phases?.[phase] || {};
      const chlorophyll = station.chlorophyll?.phases?.[phase] || {};
      const row = document.createElement("tr");
      const stationCell = document.createElement("td");
      stationCell.append(document.createTextNode(station.name || "—"));
      const locations = document.createElement("small");
      locations.textContent = `GLORYS: ${formatOceanGridLocation(station.physical)} · NOAA: ${formatOceanGridLocation(station.chlorophyll)}`;
      stationCell.append(locations);
      row.append(stationCell);

      const values = [
        phaseLabels[phase],
        formatOceanNumber(physical.temperature_c, 2),
        formatOceanNumber(physical.u_mean_ms, 3),
        formatOceanNumber(physical.v_mean_ms, 3),
        formatOceanNumber(physical.mean_current_speed_ms, 3),
        formatOceanNumber(physical.vector_mean_speed_ms, 3),
        formatOceanNumber(chlorophyll.mean_mg_m3, 3),
        `${physical.samples ?? "—"} / ${chlorophyll.samples ?? "—"}`
      ];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = String(value);
        row.append(cell);
      }
      physicalBody.append(row);
    }

    const waveRow = document.createElement("tr");
    const waveStation = document.createElement("td");
    waveStation.append(document.createTextNode(station.name || "—"));
    const waveLocation = document.createElement("small");
    waveLocation.textContent = `ERA5: ${formatOceanGridLocation(station.waves)}`;
    waveStation.append(waveLocation);
    waveRow.append(waveStation);
    for (const phase of phaseKeys) {
      const cell = document.createElement("td");
      cell.textContent = formatOceanPeak(station.waves?.phases?.[phase]);
      waveRow.append(cell);
    }
    const februaryCell = document.createElement("td");
    februaryCell.textContent = formatOceanPeak(station.waves?.february_max);
    waveRow.append(februaryCell);
    waveBody.append(waveRow);
  }

  const peak = gezaniOceanSnapshot.wave_peak_check;
  if (!peak) {
    peakStatus.textContent = t("gezaniPeakCheckUnavailable");
  } else {
    const key = peak.reported_16_february_peak === "confirmed"
      ? "gezaniPeakCheckConfirmed"
      : "gezaniPeakCheckNotConfirmed";
    peakStatus.textContent = t(key)
      .replace("{height}", formatOceanNumber(peak.hs_max_m, 2))
      .replace("{date}", formatCycloneHistoryDate(peak.time_utc))
      .replace("{station}", peak.reference_station || "—");
  }

  for (const warning of gezaniOceanSnapshot.warnings || []) {
    const item = document.createElement("li");
    item.textContent = warning;
    warningList.append(item);
  }
  if (gezaniOceanError) status.textContent += ` ${gezaniOceanError}`;
}

async function loadGezaniOceanAnalysis() {
  if (gezaniOceanLoading) return;
  gezaniOceanLoading = true;
  gezaniOceanError = "";
  renderGezaniOceanAnalysis();

  try {
    const url = new URL("./data/gezani-ocean-analysis.json", window.location.href);
    url.searchParams.set("refresh", String(Date.now()));
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const snapshot = await response.json();
    if (
      !snapshot ||
      !["pending", "complete", "partial"].includes(snapshot.status) ||
      !Array.isArray(snapshot.stations) ||
      !Array.isArray(snapshot.warnings)
    ) {
      throw new Error("The published ocean-analysis data has an unexpected format.");
    }
    gezaniOceanSnapshot = snapshot;
  } catch (error) {
    gezaniOceanError = error instanceof Error ? error.message : String(error);
  } finally {
    gezaniOceanLoading = false;
    renderGezaniOceanAnalysis();
  }
}

async function loadCycloneHistory() {
  if (cycloneHistoryLoading) return;
  cycloneHistoryLoading = true;
  cycloneHistoryError = "";
  renderCycloneHistory();

  try {
    const url = new URL("./data/cyclone-history.json", window.location.href);
    url.searchParams.set("refresh", String(Date.now()));
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const snapshot = await response.json();
    if (!snapshot || !["pending", "ok"].includes(snapshot.status) || !Array.isArray(snapshot.storms)) {
      throw new Error("The published historical cyclone summary has an unexpected format.");
    }
    cycloneHistorySnapshot = snapshot;
  } catch (error) {
    cycloneHistoryError = error instanceof Error ? error.message : String(error);
  } finally {
    cycloneHistoryLoading = false;
    renderCycloneHistory();
  }
}

function renderCycloneWatch() {
  const status = document.getElementById("cyclone-feed-status");
  const updated = document.getElementById("cyclone-feed-updated");
  const list = document.getElementById("cyclone-alert-list");
  const refresh = document.getElementById("cyclone-refresh");
  if (!status || !updated || !list || !refresh) return;

  refresh.disabled = cycloneFeedLoading;
  list.replaceChildren();

  if (cycloneFeedLoading && !cycloneFeedSnapshot) {
    status.textContent = t("cycloneFeedLoading");
    updated.textContent = t("cycloneFeedWaiting");
    return;
  }

  if (!cycloneFeedSnapshot) {
    status.textContent = t("cycloneFeedLoadError");
    updated.textContent = cycloneFeedError || t("cycloneFeedWaiting");
    const message = document.createElement("p");
    message.className = "cyclone-feed-placeholder";
    message.textContent = t("cycloneFeedLoadError");
    list.append(message);
    return;
  }

  const alerts = cycloneFeedSnapshot.alerts;
  const fetchedAt = Date.parse(cycloneFeedSnapshot.fetched_at || "");
  const stale = !Number.isFinite(fetchedAt) || Date.now() - fetchedAt > 3 * 60 * 60 * 1000;
  const statusCode = cycloneFeedSnapshot.status;

  if (statusCode === "pending") {
    status.textContent = t("cycloneFeedPending");
  } else if (cycloneFeedError) {
    status.textContent = t("cycloneFeedLoadError");
  } else if (stale) {
    status.textContent = t("cycloneFeedStale");
  } else if (statusCode === "partial") {
    status.textContent = t("cycloneFeedPartial");
  } else if (alerts.length) {
    status.textContent = t("cycloneFeedActive").replace("{count}", String(alerts.length));
  } else {
    status.textContent = t("cycloneFeedNone");
  }

  if (cycloneFeedSnapshot.fetched_at) {
    const published = cycloneFeedSnapshot.feed_updated_at
      ? formatCycloneUtc(cycloneFeedSnapshot.feed_updated_at)
      : t("cycloneUnknownTime");
    updated.textContent = t("cycloneFeedSnapshotTime")
      .replace("{snapshot}", formatCycloneUtc(cycloneFeedSnapshot.fetched_at))
      .replace("{published}", published);
    if (cycloneFeedError) updated.textContent += ` ${cycloneFeedError}`;
  } else {
    updated.textContent = cycloneFeedError || t("cycloneFeedWaiting");
  }

  if (alerts.length) {
    alerts.forEach(alert => list.append(createCycloneAlertCard(alert)));
  } else {
    const empty = document.createElement("p");
    empty.className = "cyclone-feed-placeholder";
    if (statusCode === "pending") empty.textContent = t("cycloneFeedPending");
    else if (statusCode === "partial") empty.textContent = t("cycloneFeedPartial");
    else if (stale) empty.textContent = t("cycloneFeedStale");
    else empty.textContent = t("cycloneFeedNone");
    list.append(empty);
  }
}

async function loadCycloneFeed() {
  if (cycloneFeedLoading) return;
  cycloneFeedLoading = true;
  cycloneFeedError = "";
  renderCycloneWatch();
  const refresh = document.getElementById("cyclone-refresh");

  try {
    const url = new URL("./data/cyclone-watch.json", window.location.href);
    url.searchParams.set("refresh", String(Date.now()));
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    const snapshot = await response.json();
    if (!snapshot || !["pending", "ok", "partial"].includes(snapshot.status) || !Array.isArray(snapshot.alerts)) {
      throw new Error("The published INAM snapshot has an unexpected format.");
    }
    cycloneFeedSnapshot = snapshot;
  } catch (error) {
    cycloneFeedError = error instanceof Error ? error.message : String(error);
  } finally {
    cycloneFeedLoading = false;
    refresh.disabled = false;
    renderCycloneWatch();
  }
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = t(element.dataset.i18n);
    if (element.tagName === "H1" || element.tagName === "H2") element.innerHTML = value;
    else element.textContent = value;
  });
  languageButton.textContent = language === "en" ? "PT" : "EN";
  languageButton.setAttribute("aria-label", language === "en" ? "Mudar para português" : "Switch to English");
  menuButton.setAttribute("aria-label", language === "en" ? "Open menu" : "Abrir menu");
  updateBackendStatus();
  renderPublicAnalyses();
  renderOwnerAnalyses();
  renderOperationalDashboard();
  renderOperationalStatus();
  renderCycloneWatch();
  renderCycloneHistory();
  renderGezaniOceanAnalysis();
}

function updateBackendStatus() {
  if (backendProblem === "library") {
    backendStatus.textContent = t("backendLibraryMissing");
  } else if (backendProblem === "config") {
    backendStatus.textContent = t("backendConfigInvalid") + backendProblemDetail;
  } else if (!client) {
    backendStatus.textContent = t("backendMissing");
  } else {
    backendStatus.textContent = t("backendReady");
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function emptyPublicState(title = t("emptyTitle"), text = t("emptyText")) {
  const state = makeElement("div", "empty-state");
  state.append(makeElement("span", "empty-icon", "↗"), makeElement("h3", "", title), makeElement("p", "", text));
  publicList.replaceChildren(state);
}

function activeText(row, englishField, portugueseField) {
  if (language === "pt") return row[portugueseField] || row[englishField] || "";
  return row[englishField] || row[portugueseField] || "";
}

function addMeta(meta, prefix, value) {
  if (!value) return;
  meta.append(makeElement("span", "", prefix + value));
}

function renderAssets(container, assets) {
  if (!Array.isArray(assets) || !assets.length) return;
  const section = makeElement("div", "analysis-assets");
  assets.forEach(asset => {
    if (!asset || typeof asset.url !== "string" || !/^https:\/\//i.test(asset.url)) return;
    if (asset.type && asset.type.startsWith("image/") && asset.type !== "image/tiff") {
      const link = document.createElement("a");
      link.href = asset.url;
      link.target = "_blank";
      link.rel = "noopener";
      const image = document.createElement("img");
      image.src = asset.url;
      image.alt = asset.name || "Analysis figure";
      image.loading = "lazy";
      link.append(image);
      section.append(link);
    } else {
      const link = makeElement("a", "asset-link", "↓ " + (asset.name || "Download file"));
      link.href = asset.url;
      link.target = "_blank";
      link.rel = "noopener";
      section.append(link);
    }
  });
  if (section.childElementCount) {
    container.append(makeElement("h4", "", t("attachmentsLabel")), section);
  }
}

function renderPublicAnalyses(rows = []) {
  if (!publicList) return;
  if (!rows.length) {
    emptyPublicState();
    return;
  }

  const cards = rows.map(row => {
    const card = makeElement("article", "analysis-card");
    const body = makeElement("div", "analysis-card-body");
    const meta = makeElement("div", "analysis-card-meta");
    addMeta(meta, t("periodPrefix"), row.period);
    addMeta(meta, t("locationPrefix"), row.location);
    const title = makeElement("h3", "", activeText(row, "title_en", "title_pt"));
    body.append(meta, title);

    const summary = activeText(row, "summary_en", "summary_pt");
    if (summary) body.append(makeElement("p", "", summary));

    const question = activeText(row, "question_en", "question_pt");
    if (question) {
      const questionBlock = makeElement("p", "analysis-methods");
      const label = makeElement("strong", "", t("questionLabel") + ": ");
      questionBlock.append(label, document.createTextNode(question));
      body.append(questionBlock);
    }

    const findings = activeText(row, "results_en", "results_pt");
    if (findings) {
      const resultBlock = makeElement("p", "");
      resultBlock.append(makeElement("strong", "", t("findingsLabel") + ": "), document.createTextNode(findings));
      body.append(resultBlock);
    }

    const methods = activeText(row, "methods_en", "methods_pt");
    if (methods) {
      const methodBlock = makeElement("p", "analysis-methods");
      methodBlock.append(makeElement("strong", "", t("methodsLabel") + ": "), document.createTextNode(methods));
      body.append(methodBlock);
    }

    const sourceUrl = typeof row.source_url === "string" && /^https:\/\//i.test(row.source_url) ? row.source_url : "";
    if (sourceUrl) {
      const source = makeElement("a", "source-citation", t("sourcePrefix") + (row.source_name || sourceUrl) + " ↗");
      source.href = sourceUrl;
      source.target = "_blank";
      source.rel = "noopener";
      body.append(source);
    }
    renderAssets(body, row.assets);
    card.append(body);
    return card;
  });
  publicList.replaceChildren(...cards);
}

function renderOwnerAnalyses() {
  if (!ownerList) return;
  if (!ownerRows.length) {
    ownerList.replaceChildren(makeElement("p", "form-feedback", t("noOwnerRows")));
    return;
  }

  const rows = ownerRows.map(row => {
    const item = makeElement("div", "owner-analysis");
    const details = makeElement("div");
    details.append(
      makeElement("strong", "", activeText(row, "title_en", "title_pt")),
      makeElement("small", "", row.status === "published" ? t("statusPublished") : t("statusDraft"))
    );
    const actions = makeElement("div", "owner-actions");
    const edit = makeElement("button", "", t("edit"));
    edit.type = "button";
    edit.addEventListener("click", () => startEdit(row));
    const remove = makeElement("button", "", t("remove"));
    remove.type = "button";
    remove.addEventListener("click", () => deleteAnalysis(row));
    actions.append(edit, remove);
    item.append(details, actions);
    return item;
  });
  ownerList.replaceChildren(...rows);
}

async function loadPublishedAnalyses() {
  if (!client) return;
  const { data, error } = await client
    .from("analyses")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });
  if (error) {
    emptyPublicState(t("loadError"), error.message);
    return;
  }
  renderPublicAnalyses(data || []);
}

async function loadOwnerAnalyses() {
  if (!client || !session) return;
  const { data, error } = await client
    .from("analyses")
    .select("*")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });
  if (error) {
    ownerList.replaceChildren(makeElement("p", "form-feedback error", t("loadError") + error.message));
    return;
  }
  ownerRows = data || [];
  renderOwnerAnalyses();
}

function setFeedback(elementId, message, isError = false) {
  const element = document.getElementById(elementId);
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function updateWorkspace() {
  const signedIn = Boolean(session);
  loginForm.hidden = signedIn;
  editor.hidden = !signedIn;
  if (signedIn) {
    document.getElementById("signed-in-user").textContent = t("signedInAs") + session.user.email;
    loadOwnerAnalyses();
  } else {
    ownerRows = [];
    renderOwnerAnalyses();
  }
}

function resetAnalysisForm() {
  analysisBeingEdited = null;
  existingAssets = [];
  analysisForm.reset();
  document.getElementById("analysis-id").value = "";
  document.getElementById("cancel-edit").hidden = true;
  document.getElementById("existing-files").hidden = true;
  document.getElementById("existing-files").textContent = "";
}

function startEdit(row) {
  analysisBeingEdited = row;
  existingAssets = Array.isArray(row.assets) ? row.assets : [];
  document.getElementById("analysis-id").value = row.id;
  document.getElementById("title-en").value = row.title_en || "";
  document.getElementById("title-pt").value = row.title_pt || "";
  document.getElementById("period").value = row.period || "";
  document.getElementById("location").value = row.location || "";
  document.getElementById("summary-en").value = row.summary_en || "";
  document.getElementById("summary-pt").value = row.summary_pt || "";
  document.getElementById("question-en").value = row.question_en || "";
  document.getElementById("question-pt").value = row.question_pt || "";
  document.getElementById("methods-en").value = row.methods_en || "";
  document.getElementById("methods-pt").value = row.methods_pt || "";
  document.getElementById("results-en").value = row.results_en || "";
  document.getElementById("results-pt").value = row.results_pt || "";
  document.getElementById("source-name").value = row.source_name || "";
  document.getElementById("source-url").value = row.source_url || "";
  document.getElementById("publish-status").value = row.status || "draft";
  const existingFiles = document.getElementById("existing-files");
  existingFiles.textContent = t("existingFiles") + (existingAssets.length ? ` (${existingAssets.length})` : "");
  existingFiles.hidden = existingAssets.length === 0;
  document.getElementById("cancel-edit").hidden = false;
  analysisForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

const allowedExtensions = new Set(["png", "jpg", "jpeg", "webp", "tif", "tiff", "pdf", "csv", "xlsx", "nc"]);

function validateFiles(files) {
  if (files.length + existingAssets.length > 8) return t("fileLimitError");
  for (const file of files) {
    const extension = file.name.split(".").pop().toLowerCase();
    if (!allowedExtensions.has(extension)) return t("fileTypeError");
    if (file.size > 50 * 1024 * 1024) return t("fileSizeError");
  }
  return "";
}

function safeFileName(name) {
  return name.normalize("NFKC").replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "attachment";
}

function contentTypeFor(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  const types = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    tif: "image/tiff",
    tiff: "image/tiff",
    pdf: "application/pdf",
    csv: "text/csv",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    nc: "application/x-netcdf"
  };
  return types[extension] || file.type;
}

function interpolateTranslation(key, values) {
  return t(key).replace(/\{(\w+)\}/g, (_match, name) => values[name] ?? "");
}

function formatOperationalNumber(value, digits = 1) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat(language === "pt" ? "pt-PT" : "en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value);
}

function formatOperationalTime(value) {
  if (!value) return t("opsNoData");
  const timestamp = Date.parse(value.endsWith("Z") ? value : `${value}Z`);
  if (!Number.isFinite(timestamp)) return value;
  return new Intl.DateTimeFormat(language === "pt" ? "pt-PT" : "en-GB", {
    timeZone: "Africa/Maputo",
    dateStyle: "medium",
    timeStyle: "short"
  }).format(timestamp);
}

function formatGridCoordinate(value, positive, negative) {
  if (!Number.isFinite(value)) return "—";
  return `${formatOperationalNumber(Math.abs(value), 2)}°${value < 0 ? negative : positive}`;
}

function formatOperationalGridCoordinates(data) {
  const marineGrid = `${formatGridCoordinate(data.marine.latitude, "N", "S")}, ${formatGridCoordinate(data.marine.longitude, "E", "W")}`;
  const weatherGrid = `${formatGridCoordinate(data.weather.latitude, "N", "S")}, ${formatGridCoordinate(data.weather.longitude, "E", "W")}`;
  return `${t("opsMarineGrid")}: ${marineGrid} · ${t("opsWeatherGrid")}: ${weatherGrid}`;
}

function getForecastPeaks(data, hours = 72) {
  if (!data || !data.marine.current || !data.weather.current) return null;
  const marineStart = Date.parse(`${data.marine.current.time}Z`);
  const weatherStart = Date.parse(`${data.weather.current.time}Z`);
  if (!Number.isFinite(marineStart) || !Number.isFinite(weatherStart)) return null;
  const limit = Math.max(marineStart, weatherStart) + hours * 60 * 60 * 1000;

  function peak(times, values, start) {
    if (!Array.isArray(times) || !Array.isArray(values)) return null;
    let result = null;
    for (let index = 0; index < Math.min(times.length, values.length); index += 1) {
      const timestamp = Date.parse(`${times[index]}Z`);
      const value = values[index];
      if (timestamp >= start && timestamp <= limit && Number.isFinite(value) && (!result || value > result.value)) {
        result = { value, time: times[index] };
      }
    }
    return result;
  }

  const wave = peak(data.marine.hourly.time, data.marine.hourly.wave_height, marineStart);
  const wind = peak(data.weather.hourly.time, data.weather.hourly.wind_speed_10m, weatherStart);
  const gust = peak(data.weather.hourly.time, data.weather.hourly.wind_gusts_10m, weatherStart);
  const rain = peak(data.weather.hourly.time, data.weather.hourly.precipitation_probability, weatherStart);
  return { wave, wind, gust, rain };
}

function classifyOperationalRisk(peaks) {
  if (!peaks || !peaks.wave || !peaks.wind || !peaks.gust) return "unknown";
  if (peaks.wave.value >= 2.5 || peaks.wind.value >= 40 || peaks.gust.value >= 55) return "high";
  if (peaks.wave.value >= 1.25 || peaks.wind.value >= 25 || peaks.gust.value >= 35) return "moderate";
  return "low";
}

function riskLabel(risk) {
  return t(`opsRisk${risk.charAt(0).toUpperCase()}${risk.slice(1)}`);
}

function createOperationalMetric(label, value) {
  const metric = makeElement("div", "ops-metric");
  metric.append(makeElement("span", "", label), makeElement("strong", "", value));
  return metric;
}

function createRiskComponent(label, value) {
  const row = makeElement("div", "ops-risk-component");
  row.append(makeElement("span", "", label), makeElement("strong", "", value));
  return row;
}

function renderOperationalBrief(site, data, peaks, risk, currentSpeed) {
  const currentMarine = data.marine.current;
  const currentWeather = data.weather.current;
  document.getElementById("ops-brief-current").textContent = interpolateTranslation("opsBriefCurrent", {
    site: t(site.nameKey),
    wave: formatOperationalNumber(currentMarine.wave_height),
    wind: formatOperationalNumber(currentWeather.wind_speed_10m),
    sst: formatOperationalNumber(currentMarine.sea_surface_temperature),
    current: formatOperationalNumber(currentSpeed)
  });

  document.getElementById("ops-brief-future").textContent = peaks
    ? interpolateTranslation("opsBriefFuture", {
      wave: peaks.wave ? formatOperationalNumber(peaks.wave.value) : t("opsNoData"),
      waveTime: peaks.wave ? formatOperationalTime(peaks.wave.time) : t("opsNoData"),
      wind: peaks.wind ? formatOperationalNumber(peaks.wind.value) : t("opsNoData"),
      gust: peaks.gust ? formatOperationalNumber(peaks.gust.value) : t("opsNoData")
    })
    : t("opsBriefWaiting");

  const impactKey = risk === "high" ? "opsImpactHigh" : risk === "moderate" ? "opsImpactModerate" : risk === "low" ? "opsImpactLow" : "opsNoData";
  document.getElementById("ops-brief-risk").textContent = risk === "unknown"
    ? t("opsBriefWaiting")
    : interpolateTranslation("opsBriefRisk", {
      risk: riskLabel(risk),
      impact: t(impactKey)
    });
}

function renderOperationalChart(data) {
  const container = document.getElementById("ops-chart");
  const times = data.marine.hourly.time;
  const waveValues = data.marine.hourly.wave_height;
  const windByTime = new Map(data.weather.hourly.time.map((time, index) => [time, data.weather.hourly.wind_speed_10m[index]]));
  const points = [];
  for (let index = 0; index < times.length; index += 6) {
    const wave = waveValues[index];
    const wind = windByTime.get(times[index]);
    if (Number.isFinite(wave) && Number.isFinite(wind)) points.push({ time: times[index], wave, wind });
  }
  if (points.length < 2) {
    container.textContent = t("opsNoForecast");
    return;
  }

  const width = 760;
  const height = 220;
  const margin = { top: 18, right: 48, bottom: 34, left: 44 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maxWave = Math.max(1, Math.ceil(Math.max(...points.map(point => point.wave))));
  const maxWind = Math.max(20, Math.ceil(Math.max(...points.map(point => point.wind)) / 10) * 10);
  const x = index => margin.left + (index / (points.length - 1)) * plotWidth;
  const yWave = value => margin.top + plotHeight - (value / maxWave) * plotHeight;
  const yWind = value => margin.top + plotHeight - (value / maxWind) * plotHeight;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  const title = document.createElementNS(svg.namespaceURI, "title");
  title.textContent = `${t("opsChartDescription")} ${t(data.site.nameKey)}`;
  svg.append(title);

  function svgText(text, xValue, yValue, anchor = "middle") {
    const label = document.createElementNS(svg.namespaceURI, "text");
    label.setAttribute("x", String(xValue));
    label.setAttribute("y", String(yValue));
    label.setAttribute("text-anchor", anchor);
    label.setAttribute("class", "ops-chart-axis");
    label.textContent = text;
    svg.append(label);
  }

  for (let line = 0; line <= 4; line += 1) {
    const y = margin.top + (line / 4) * plotHeight;
    const grid = document.createElementNS(svg.namespaceURI, "line");
    grid.setAttribute("x1", String(margin.left));
    grid.setAttribute("x2", String(width - margin.right));
    grid.setAttribute("y1", String(y));
    grid.setAttribute("y2", String(y));
    grid.setAttribute("class", "ops-chart-grid");
    svg.append(grid);
    svgText(formatOperationalNumber(maxWave * (1 - line / 4), 0), margin.left - 10, y + 3, "end");
    svgText(formatOperationalNumber(maxWind * (1 - line / 4), 0), width - margin.right + 10, y + 3, "start");
  }

  const waveLine = document.createElementNS(svg.namespaceURI, "polyline");
  waveLine.setAttribute("class", "ops-wave-line");
  waveLine.setAttribute("points", points.map((point, index) => `${x(index)},${yWave(point.wave)}`).join(" "));
  svg.append(waveLine);
  const windLine = document.createElementNS(svg.namespaceURI, "polyline");
  windLine.setAttribute("class", "ops-wind-line");
  windLine.setAttribute("points", points.map((point, index) => `${x(index)},${yWind(point.wind)}`).join(" "));
  svg.append(windLine);

  [0, Math.floor((points.length - 1) / 2), points.length - 1].forEach(index => {
    const date = points[index].time.slice(5, 10);
    svgText(date, x(index), height - 8);
  });
  container.replaceChildren(svg);
}

function updateOperationalScenario(data) {
  const waveIncrease = Number(document.getElementById("scenario-wave").value);
  const windIncrease = Number(document.getElementById("scenario-wind").value);
  document.getElementById("scenario-wave-value").textContent = `+${waveIncrease}%`;
  document.getElementById("scenario-wind-value").textContent = `+${windIncrease}%`;
  const outcome = document.getElementById("ops-scenario-outcome");
  const detail = document.getElementById("ops-scenario-detail");
  const peaks = data ? getForecastPeaks(data) : null;
  const baseline = classifyOperationalRisk(peaks);
  if (baseline === "unknown") {
    outcome.textContent = t("opsScenarioWaiting");
    detail.textContent = "";
    return;
  }

  const scenarioPeaks = {
    wave: { value: peaks.wave.value * (1 + waveIncrease / 100) },
    wind: { value: peaks.wind.value * (1 + windIncrease / 100) },
    gust: { value: peaks.gust.value * (1 + windIncrease / 100) }
  };
  const scenario = classifyOperationalRisk(scenarioPeaks);
  outcome.textContent = interpolateTranslation(scenario === baseline ? "opsScenarioSame" : "opsScenarioChanged", {
    risk: riskLabel(scenario),
    base: riskLabel(baseline)
  });
  detail.textContent = interpolateTranslation("opsScenarioMetrics", {
    wave: formatOperationalNumber(scenarioPeaks.wave.value),
    wind: formatOperationalNumber(scenarioPeaks.wind.value),
    gust: formatOperationalNumber(scenarioPeaks.gust.value)
  });
}

function renderOperationalDashboard() {
  const locationContainer = document.getElementById("ops-locations");
  if (!locationContainer) return;
  const cards = [];
  operationalLocations.forEach(site => {
    const entry = operationalData.get(site.id);
    if (!entry || !entry.data) {
      const unavailable = makeElement("div", "ops-location-card ops-location-unavailable");
      unavailable.append(
        makeElement("strong", "", t(site.nameKey)),
        makeElement("p", "ops-card-coord", entry && entry.error ? entry.error : t("opsNoData"))
      );
      cards.push(unavailable);
      return;
    }

    const { data } = entry;
    const currentMarine = data.marine.current;
    const currentWeather = data.weather.current;
    const currentSpeed = Number.isFinite(currentMarine.ocean_current_velocity) ? currentMarine.ocean_current_velocity / 3.6 : NaN;
    const risk = classifyOperationalRisk(getForecastPeaks(data));
    const card = makeElement("button", "ops-location-card");
    card.type = "button";
    card.setAttribute("aria-pressed", String(selectedOperationalLocation === site.id));
    card.setAttribute("aria-label", `${t(site.nameKey)} — ${t("opsModelNowcast")}`);
    card.addEventListener("click", () => {
      selectedOperationalLocation = site.id;
      renderOperationalDashboard();
    });
    const top = makeElement("div", "ops-card-top");
    top.append(makeElement("strong", "", t(site.nameKey)), makeElement("span", "risk-badge risk-" + risk, riskLabel(risk)));
    const coordinate = makeElement("p", "ops-card-coord", formatOperationalGridCoordinates(data));
    const metrics = makeElement("div", "ops-card-metrics");
    metrics.append(
      createOperationalMetric(t("opsWaveShort"), `${formatOperationalNumber(currentMarine.wave_height)} m`),
      createOperationalMetric(t("opsWindShort"), `${formatOperationalNumber(currentWeather.wind_speed_10m)} km/h`),
      createOperationalMetric(t("opsSstShort"), `${formatOperationalNumber(currentMarine.sea_surface_temperature)} °C`),
      createOperationalMetric(t("opsCurrentShort"), `${formatOperationalNumber(currentSpeed)} m/s`)
    );
    const timestamp = makeElement("div", "ops-card-risk", `${t("opsModelNowcast")} · ${formatOperationalTime(currentMarine.time)}`);
    card.append(top, coordinate, metrics, timestamp);
    cards.push(card);
  });
  locationContainer.replaceChildren(...cards);

  const selected = operationalData.get(selectedOperationalLocation);
  if (!selected || !selected.data) {
    const available = operationalLocations.find(site => operationalData.get(site.id)?.data);
    if (!available) {
      document.getElementById("ops-selected-location").textContent = t("opsNoForecast");
      document.getElementById("ops-grid-coordinate").textContent = "";
      document.getElementById("ops-chart").textContent = t("opsNoForecast");
      document.getElementById("ops-risk-heading").textContent = t("opsNoForecast");
      document.getElementById("ops-risk-badge").className = "risk-badge risk-unknown";
      document.getElementById("ops-risk-badge").textContent = riskLabel("unknown");
      document.getElementById("ops-risk-summary").textContent = t("opsRiskWaiting");
      document.getElementById("ops-risk-components").replaceChildren();
      document.getElementById("ops-recommendation-text").textContent = t("opsRecommendationWaiting");
      document.getElementById("ops-brief-current").textContent = t("opsBriefWaiting");
      document.getElementById("ops-brief-future").textContent = t("opsBriefWaiting");
      document.getElementById("ops-brief-risk").textContent = t("opsBriefWaiting");
      updateOperationalScenario(null);
      return;
    }
    selectedOperationalLocation = available.id;
    renderOperationalDashboard();
    return;
  }

  const { site, data } = selected;
  document.getElementById("ops-selected-location").textContent = t(site.nameKey);
  document.getElementById("ops-grid-coordinate").textContent = formatOperationalGridCoordinates(data);
  renderOperationalChart(data);

  const peaks = getForecastPeaks(data);
  const risk = classifyOperationalRisk(peaks);
  const badge = document.getElementById("ops-risk-badge");
  badge.className = `risk-badge risk-${risk}`;
  badge.textContent = riskLabel(risk);
  document.getElementById("ops-risk-heading").textContent = `${t(site.nameKey)} · ${t("opsPeak72")}`;
  const summary = risk === "unknown" ? t("opsRiskWaiting") : `${t("opsRiskScreen")} · ${formatOperationalTime(data.marine.current.time)}`;
  document.getElementById("ops-risk-summary").textContent = summary;

  const currentMarine = data.marine.current;
  const currentSpeed = Number.isFinite(currentMarine.ocean_current_velocity) ? currentMarine.ocean_current_velocity / 3.6 : NaN;
  const components = [];
  if (peaks) {
    components.push(
      createRiskComponent(t("opsWavePeak"), peaks.wave ? `${formatOperationalNumber(peaks.wave.value)} m · ${formatOperationalTime(peaks.wave.time)}` : t("opsNoData")),
      createRiskComponent(t("opsWindPeak"), peaks.wind ? `${formatOperationalNumber(peaks.wind.value)} km/h · ${formatOperationalTime(peaks.wind.time)}` : t("opsNoData")),
      createRiskComponent(t("opsGustPeak"), peaks.gust ? `${formatOperationalNumber(peaks.gust.value)} km/h · ${formatOperationalTime(peaks.gust.time)}` : t("opsNoData")),
      createRiskComponent(t("opsSeaLevel"), Number.isFinite(currentMarine.sea_level_height_msl) ? `${formatOperationalNumber(currentMarine.sea_level_height_msl)} m` : t("opsNoData")),
      createRiskComponent(t("opsCurrentShort"), Number.isFinite(currentSpeed) ? `${formatOperationalNumber(currentSpeed)} m/s` : t("opsNoData")),
      createRiskComponent(t("opsRainChance"), peaks.rain ? `${formatOperationalNumber(peaks.rain.value, 0)}% · ${formatOperationalTime(peaks.rain.time)}` : t("opsNoData"))
    );
  }
  document.getElementById("ops-risk-components").replaceChildren(...components);
  const recommendationKey = risk === "high" ? "opsRecHigh" : risk === "moderate" ? "opsRecModerate" : risk === "low" ? "opsRecLow" : "opsRecommendationWaiting";
  document.getElementById("ops-recommendation-text").textContent = t(recommendationKey);
  renderOperationalBrief(site, data, peaks, risk, currentSpeed);

  const temperatures = operationalLocations
    .map(location => operationalData.get(location.id)?.data?.marine?.current?.sea_surface_temperature)
    .filter(Number.isFinite);
  const thermalRange = temperatures.length > 1 ? Math.max(...temperatures) - Math.min(...temperatures) : null;
  const thermalText = thermalRange === null ? "" : interpolateTranslation("opsSstRange", { range: formatOperationalNumber(thermalRange) });
  document.getElementById("ops-process-summary").textContent = `${thermalText}${thermalText ? " " : ""}${t("opsCurrentShort")}: ${formatOperationalNumber(currentSpeed)} m/s.`;
  updateOperationalScenario(data);
}

function renderOperationalStatus() {
  const status = document.getElementById("ops-status");
  if (!status) return;
  if (operationalStatusMode === "error") {
    status.textContent = interpolateTranslation("opsFailed", { message: operationalStatusDetail });
  } else if (operationalStatusMode === "partial") {
    status.textContent = interpolateTranslation("opsPartial", { message: operationalStatusDetail });
  } else if (operationalStatusMode === "loaded") {
    status.textContent = interpolateTranslation("opsLoaded", { count: operationalSuccessCount });
  } else {
    status.textContent = t("opsLoading");
  }
  const updatedKey = operationalModelTime ? "opsLastModelTime" : operationalStatusMode === "error" ? "opsNoData" : "opsNotUpdated";
  document.getElementById("ops-updated").textContent = operationalModelTime
    ? interpolateTranslation(updatedKey, { time: formatOperationalTime(operationalModelTime) })
    : t(updatedKey);
}

async function fetchOperationalLocation(site) {
  const marineUrl = new URL("https://marine-api.open-meteo.com/v1/marine");
  marineUrl.search = new URLSearchParams({
    latitude: String(site.latitude),
    longitude: String(site.longitude),
    current: "wave_height,wave_direction,wave_period,sea_surface_temperature,ocean_current_velocity,ocean_current_direction,sea_level_height_msl",
    hourly: "wave_height,wave_direction,wave_period,sea_surface_temperature,ocean_current_velocity,ocean_current_direction,sea_level_height_msl",
    forecast_days: "7",
    timezone: "UTC"
  }).toString();
  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.search = new URLSearchParams({
    latitude: String(site.latitude),
    longitude: String(site.longitude),
    current: "wind_speed_10m,wind_direction_10m,wind_gusts_10m",
    hourly: "wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation_probability",
    forecast_days: "7",
    timezone: "UTC"
  }).toString();

  async function getJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    return response.json();
  }

  const [marine, weather] = await Promise.all([getJson(marineUrl), getJson(weatherUrl)]);
  if (!marine.current || !marine.hourly || !weather.current || !weather.hourly) {
    throw new Error("The data provider returned an incomplete forecast.");
  }
  return { site, marine, weather };
}

async function loadOperationalData() {
  if (operationalLoadInProgress) return;
  operationalLoadInProgress = true;
  const refresh = document.getElementById("ops-refresh");
  refresh.disabled = true;
  operationalStatusMode = "loading";
  operationalStatusDetail = "";
  renderOperationalStatus();

  const results = await Promise.allSettled(operationalLocations.map(fetchOperationalLocation));
  const errors = [];
  let successCount = 0;
  results.forEach((result, index) => {
    const site = operationalLocations[index];
    if (result.status === "fulfilled") {
      operationalData.set(site.id, { site, data: result.value, error: "" });
      successCount += 1;
    } else {
      const message = result.reason instanceof Error ? result.reason.message : String(result.reason);
      operationalData.set(site.id, { site, data: null, error: message });
      errors.push(`${t(site.nameKey)}: ${message}`);
    }
  });

  renderOperationalDashboard();
  if (successCount === 0) {
    operationalStatusMode = "error";
    operationalStatusDetail = errors.join(" · ");
  } else if (errors.length) {
    operationalStatusMode = "partial";
    operationalStatusDetail = errors.join(" · ");
  } else {
    operationalStatusMode = "loaded";
    operationalSuccessCount = successCount;
  }

  operationalModelTime = operationalLocations.map(site => operationalData.get(site.id)?.data?.marine?.current?.time).find(Boolean) || "";
  renderOperationalStatus();
  refresh.disabled = false;
  operationalLoadInProgress = false;
}

async function uploadFiles(files, analysisId) {
  const uploaded = [];
  for (const file of files) {
    const path = `${session.user.id}/${analysisId}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
    const { error } = await client.storage.from("analysis-assets").upload(path, file, {
      cacheControl: "3600",
      contentType: contentTypeFor(file),
      upsert: false
    });
    if (error) {
      if (uploaded.length) {
        const cleanup = await client.storage.from("analysis-assets").remove(uploaded.map(asset => asset.path));
        if (cleanup.error) throw new Error(`${error.message}; uploaded-file cleanup also failed: ${cleanup.error.message}`);
      }
      throw error;
    }
    const { data } = client.storage.from("analysis-assets").getPublicUrl(path);
    uploaded.push({ name: file.name, type: contentTypeFor(file), path, url: data.publicUrl });
  }
  return uploaded;
}

async function deleteAnalysis(row) {
  if (!window.confirm(t("confirmDelete"))) return;
  setFeedback("editor-feedback", "");

  const paths = Array.isArray(row.assets) ? row.assets.map(asset => asset.path).filter(Boolean) : [];
  if (paths.length) {
    const { error: storageError } = await client.storage.from("analysis-assets").remove(paths);
    if (storageError) {
      setFeedback("editor-feedback", t("deleteError") + storageError.message, true);
      return;
    }
  }
  const { error } = await client.from("analyses").delete().eq("id", row.id).eq("user_id", session.user.id);
  if (error) {
    setFeedback("editor-feedback", t("deleteError") + error.message, true);
    return;
  }
  setFeedback("editor-feedback", t("deleteSuccess"));
  await Promise.all([loadOwnerAnalyses(), loadPublishedAnalyses()]);
}

function value(id) {
  return document.getElementById(id).value.trim();
}

async function saveAnalysis(event) {
  event.preventDefault();
  if (!client || !session) {
    setFeedback("editor-feedback", t("loginRequired"), true);
    return;
  }

  const sourceUrl = value("source-url");
  if (!/^https:\/\//i.test(sourceUrl)) {
    setFeedback("editor-feedback", t("secureUrlError"), true);
    return;
  }

  const files = Array.from(document.getElementById("analysis-files").files || []);
  const fileError = validateFiles(files);
  if (fileError) {
    setFeedback("editor-feedback", fileError, true);
    return;
  }

  const rowId = analysisBeingEdited?.id || crypto.randomUUID();
  const saveButton = analysisForm.querySelector('button[type="submit"]');
  saveButton.disabled = true;
  setFeedback("editor-feedback", t("uploading"));

  let newAssets = [];
  try {
    newAssets = await uploadFiles(files, rowId);
    const payload = {
      user_id: session.user.id,
      title_en: value("title-en"),
      title_pt: value("title-pt"),
      period: value("period") || null,
      location: value("location") || null,
      summary_en: value("summary-en"),
      summary_pt: value("summary-pt"),
      question_en: value("question-en") || null,
      question_pt: value("question-pt") || null,
      methods_en: value("methods-en"),
      methods_pt: value("methods-pt"),
      results_en: value("results-en"),
      results_pt: value("results-pt"),
      source_name: value("source-name"),
      source_url: sourceUrl,
      status: document.getElementById("publish-status").value,
      assets: [...existingAssets, ...newAssets],
      updated_at: new Date().toISOString()
    };

    const result = analysisBeingEdited
      ? await client.from("analyses").update(payload).eq("id", rowId).eq("user_id", session.user.id).select().single()
      : await client.from("analyses").insert({ ...payload, id: rowId }).select().single();
    if (result.error) {
      if (newAssets.length) {
        const cleanup = await client.storage.from("analysis-assets").remove(newAssets.map(asset => asset.path));
        if (cleanup.error) throw new Error(`${result.error.message}; uploaded-file cleanup also failed: ${cleanup.error.message}`);
      }
      throw result.error;
    }

    resetAnalysisForm();
    setFeedback("editor-feedback", t("saveSuccess"));
    await Promise.all([loadOwnerAnalyses(), loadPublishedAnalyses()]);
  } catch (error) {
    setFeedback("editor-feedback", t("saveError") + error.message, true);
  } finally {
    saveButton.disabled = false;
  }
}

function initializeBackend() {
  const projectUrl = window.MARINEINK_SUPABASE_URL;
  const publicKey = window.MARINEINK_SUPABASE_ANON_KEY;
  if (!projectUrl || !publicKey) return;
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    backendProblem = "library";
    return;
  }
  try {
    client = window.supabase.createClient(projectUrl, publicKey);
  } catch (error) {
    backendProblem = "config";
    backendProblemDetail = error.message;
  }
}

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
languageButton.addEventListener("click", () => setLanguage(language === "en" ? "pt" : "en"));
document.getElementById("cyclone-refresh").addEventListener("click", loadCycloneFeed);
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!client) {
    setFeedback("login-feedback", t("loginRequired"), true);
    return;
  }
  const submitButton = loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  setFeedback("login-feedback", t("signInProgress"));
  const { data, error } = await client.auth.signInWithPassword({
    email: document.getElementById("login-email").value.trim(),
    password: document.getElementById("login-password").value
  });
  submitButton.disabled = false;
  if (error) {
    setFeedback("login-feedback", t("loginError") + error.message, true);
    return;
  }
  session = data.session;
  setFeedback("login-feedback", "");
  updateWorkspace();
});
document.getElementById("sign-out").addEventListener("click", async () => {
  const { error } = await client.auth.signOut();
  if (error) {
    setFeedback("editor-feedback", error.message, true);
    return;
  }
  session = null;
  updateWorkspace();
});
analysisForm.addEventListener("submit", saveAnalysis);
document.getElementById("cancel-edit").addEventListener("click", resetAnalysisForm);
document.getElementById("ops-refresh").addEventListener("click", loadOperationalData);
document.getElementById("gezani-map-mode").addEventListener("change", renderGezaniVisualizations);
document.getElementById("gezani-map-variable").addEventListener("change", renderGezaniVisualizations);
document.getElementById("gezani-map-phase").addEventListener("change", renderGezaniVisualizations);
document.getElementById("gezani-map-date").addEventListener("change", renderGezaniVisualizations);
document.getElementById("gezani-map-anomaly").addEventListener("change", renderGezaniVisualizations);
document.getElementById("gezani-series-variable").addEventListener("change", renderGezaniVisualizations);
document.getElementById("scenario-wave").addEventListener("input", () => {
  updateOperationalScenario(operationalData.get(selectedOperationalLocation)?.data);
});
document.getElementById("scenario-wind").addEventListener("input", () => {
  updateOperationalScenario(operationalData.get(selectedOperationalLocation)?.data);
});

initializeBackend();
setLanguage("en");
loadOperationalData();
loadCycloneFeed();
loadCycloneHistory();
loadGezaniOceanAnalysis();
window.setInterval(loadOperationalData, 30 * 60 * 1000);
window.setInterval(loadCycloneFeed, 15 * 60 * 1000);
if (client) {
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      setFeedback("login-feedback", t("loginError") + error.message, true);
      return;
    }
    session = data.session;
    updateWorkspace();
  });
  client.auth.onAuthStateChange((_event, nextSession) => {
    session = nextSession;
    updateWorkspace();
  });
  loadPublishedAnalyses();
}
