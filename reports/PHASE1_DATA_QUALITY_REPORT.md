# ENERVISION — Phase 1 Data Engineering & Provenance Report

**Repository:** `ENERVISION` (`branch: member1`)  
**Target Contract:** `DailyGeneration_MU` (`MU/day`, daily granularity only)  
**Machine-Readable Summary:** [`reports/data_quality_summary.json`](data_quality_summary.json)  
**Validation Proof:** [`reports/validation_report.json`](validation_report.json) (`37 / 37` structural checks passed)

---

## 1. Dataset Inventory & Target Consistency

| Dataset Stage | Path | Shape | Plants | Date Range | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| Canonical merged input | `data/final/full_generation_weather_dataset.csv` | `29,369 × 18` | `37` (`30` Solar, `7` Wind) | `2020-05-28` .. `2026-08-05` | Contains `104` NASA `-999` sentinel rows |
| Cleaned weather/plant table | `data/final/plant_weather_training_dataset.csv` | `29,369 × 15` | `37` | `2020-05-28` .. `2026-08-05` | `312` sentinel values imputed (`ffill`) |
| Engineered feature table | `data/final/plant_features_dataset.csv` | `29,110 × 30` | `37` (`26,370` Solar, `2,740` Wind) | `2020-06-04` .. `2026-08-05` | Drops `7` initial lag rows/plant (`37 × 7 = 259`) |
| Chronological train split | `data/final/plant_train.csv` | `23,268 × 30` | `37` (`21,080` Solar, `2,188` Wind) | `2020-06-04` .. `2026-07-16` | Earliest `80%` per plant (`int(n * 0.8)`) |
| Chronological test split | `data/final/plant_test.csv` | `5,842 × 30` | `37` (`5,290` Solar, `552` Wind) | `2021-10-21` .. `2026-08-05` | Latest `20%` per plant; `0` temporal violations |

- **Target verified:** `DailyGeneration_MU` (`MU/day`) across all scripts, splits, and models. Zero negative generation rows (`0`) and `1,560` zero-generation rows in canonical data.
- **Target leakage verified absent:** `Generation_per_MW` is absent from engineered datasets and RF feature contracts (`0` leaked columns); `validate_pipeline.py` verified exact `shift(lag)` / `shift(1).rolling(window)` math across `290,101` cell checks (`max_abs_delta = 1.776e-15`).

---

## 2. Provenance Findings & Limitations

1. **Missing Raw Ingestion Artifacts (Honest Disclosure):**
   - Raw CEA generation downloads, raw/clean NASA POWER CSVs (`data/generation/*`, `data/weather/*`), and master files (`data/metadata/plants.csv`, `plants_geocoded.csv`) documented in older `README.md` prose are **not present** in the repository, and no external ingestion script exists in `scripts/`.
   - Provenance of CEA & NASA POWER is evidenced indirectly via column schemas (`State`, `Owner`, `DailyGeneration_MU`, `CumulativeGeneration_MU`), `MatchStatus` metadata (`generation_plant_mapping.csv`, `plant_weather_mapping.csv`), and `-999` weather sentinels (`2026-08-02`..`2026-08-05`).
   - All `CommissionDate` values in `full_generation_weather_dataset.csv` are empty (`29,369 / 29,369` null).
2. **Coordinate Mapping & District Proxy Weather:**
   - Only **`15` of `37` plants** (`6,681` rows = `22.75%`) have coordinates in `plant_weather_mapping.csv` (`Mapped`, `Probable` match), grouped into **3 district-centroid coordinate triplets** (`Koppal`, `Gadag`, `Tumakuru`).
   - **`22` of `37` plants** (`22,688` rows = `77.25%`) are **`Unmapped` (`Unverified`)**, have missing `Latitude`/`Longitude`, and were assigned `District = Koppal` with shared Koppal proxy weather. On peak clean reporting date `2026-07-17` (`26` reporting plants), only **`3` distinct weather vectors** exist across all `26` plants.
   - Note also district metadata mismatch for known Pavagada solar-park entities (e.g., `KREDL`, `FORTUM SOLAR`, `PVG_SPRING SOLAR INDIA( 5 * 50 )`), which carry `Unverified` + `Koppal` proxy weather in canonical CSV.
3. **Missing Calendar Year & Temporal Gaps:**
   - Year `2023` is **completely absent** (`0` rows): year counts are `2020: 4,136`, `2021: 6,707`, `2022: 3,383`, `2023: 0`, `2024: 2,954`, `2025: 6,547`, `2026: 5,642`.
   - `628` per-plant date gaps `> 1 day` exist across the 37 plants (max gap `724` days across 2022–2024), and `11` plants stop reporting prior to `2026-08-05`. Because `engineer_plant_features.py` computes lags via row index (`shift(lag)`), lag features bridge across multi-day/multi-year date gaps.
4. **Duplicate Keys, Multi-Capacity Entities & Over-Capacity Anomalies:**
   - `0` duplicates on `(PlantName, Date)` or `(PlantName, Date, Capacity_MW)`.
   - `7` plants changed recorded `Capacity_MW` over time (`ADYAH BLOCK 1`, `KOPPAL SRI1PL`, `KOPPAL_AYANASIX_W`, `KOPPAL_RENEWROSHNI_W`, `KREDL`, `SBG ENERGY`, `TATA RENEWABLES`). Additionally, `Koppal Renewojas` (`277 MW`, ending `2025-11-02`) and `KOPPAL RENEWOJAS Wind` (`291 MW`, starting `2025-12-04`) represent sequential capacity phases split under two `PlantName` strings.
   - **`1,442` rows (`4.91%`: `850` Solar, `592` Wind; `1,211` train / `216` test, including `311` rows in 2026+)** record `DailyGeneration_MU > Capacity_MW * 24 / 1000` (max `CF = 16.73` Solar, `5.41` Wind), reflecting CEA capacity update lags (e.g., `KOPPAL_AYANASIX_W` reporting multi-block generation while still listed at `50 MW` prior to `2026-02-02`) or cumulative reporting spikes. These rows are **preserved unmodified** in Phase 1 to protect frozen model/scaler contracts.
5. **Weather Sentinel Imputation:**
   - All `104` sentinel rows (`312` missing values: `52` each in Temperature, Humidity, WindSpeed, Pressure; `104` in GHI) occur on `2026-08-02`..`2026-08-05`. Zero plants required backward-fill at row 0 (`bfill_row0_plants = 0`), confirming strictly causal `ffill` imputation.

---

## 3. Reproducibility Improvements Made in Phase 1

- Removed user-specific absolute local path strings (`C:\Users\259478\...`) from emitted JSON reports in [`scripts/build_plant_weather_training_dataset.py`](../scripts/build_plant_weather_training_dataset.py) and [`scripts/train_random_forest.py`](../scripts/train_random_forest.py) (plus normalized [`reports/rf_training_summary.json`](rf_training_summary.json) without retraining), replacing them with clean repo-relative POSIX paths.
- Expanded `scripts/build_plant_weather_training_dataset.py` to emit reproducible Phase 1 diagnostics (`provenance_and_gaps`, `physical_plausibility`) directly into [`reports/data_quality_summary.json`](data_quality_summary.json).
- Re-executed `scripts/run_preprocessing_pipeline.py` and `scripts/validate_pipeline.py`: all downstream datasets (`data/final/*.csv`) remain **bit/row-compatible** with zero diff and `37 / 37` structural validation checks passing.
