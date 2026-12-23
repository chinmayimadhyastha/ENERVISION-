# ENERVISION — Phase 2 Weather Integration & Scientific Validation Report

**Date:** December 22, 2026  
**Scope:** Audit of observed, persistence-imputed, and Open-Meteo weather providers; variable/unit/height compatibility with NASA POWER training data; and issue-time safety.

---

## 1. Weather Provider Inventory & Role Separation

| Provider | Class (`weather_service.py`) | Default Status | Role & Scientific Meaning |
| :--- | :--- | :--- | :--- |
| **Historical Observed** | `WeatherService.historical()` | Active | Serves cleaned/imputed NASA POWER daily observations (`2020-05-28`–`2026-08-05`); `is_forecast: false`. |
| **Unavailable (Strict)** | `UnavailableFutureWeatherProvider` | Backend default (`config.py`) | Refuses fabricated weather (`weather_required`) when future weather is absent. |
| **Persistence Baseline** | `PersistenceWeatherProvider` | Requested by frontend (`weather_provider=persistence`) | **Weather imputation only:** carries forward the plant's latest observation on or before `issue_date = min(dates) - 1 day`. `is_forecast: false`, `weather_imputed: true`. |
| **Open-Meteo NWP** | `OpenMeteoWeatherProvider` | Opt-in (`FUTURE_WEATHER_PROVIDER=open-meteo`) | Real NWP forecast (`is_forecast: true`), **only usable for the 15 mapped plants with coordinates** and current/future NWP horizons. |

---

## 2. NASA POWER (Training) vs Open-Meteo (NWP) Variable Compatibility

| Feature | Training Source (NASA POWER Daily) | Open-Meteo Daily Variable | Conversion & Physical Compatibility |
| :--- | :--- | :--- | :--- |
| `Temperature` | `T2M` — 2 m daily mean (`°C`) | `temperature_2m_mean` (`°C`) | Direct match (`1:1`, `°C` at `2 m`). |
| `Humidity` | `RH2M` — 2 m daily mean (`%`) | `relative_humidity_2m_mean` (`%`) | Direct match (`1:1`, `%` at `2 m`). |
| `WindSpeed` | `WS10M` — 10 m daily mean (`m/s`) | **Fixed:** `wind_speed_10m_mean` with `wind_speed_unit=ms` | Previously fetched `wind_speed_10m_max` (daily peak wind), causing upward bias; now uses 10 m **daily mean** directly in `m/s`. |
| `GHI` | `ALLSKY_SFC_SW_DWN` (`kWh/m²/day`) | `shortwave_radiation_sum` (`MJ/m²/day`) | Exact physical conversion: `MJ/m²/day ÷ 3.6 = kWh/m²/day`. |
| `Pressure` | `PS` — surface pressure (`kPa`) | `surface_pressure_mean` (`hPa`) | Exact physical conversion: `hPa ÷ 10.0 = kPa`. |

### Critical Deployment Limitations
1. **22 of 37 Plants Lack Coordinates (`77.25%` of canonical rows):** `OpenMeteoWeatherProvider` returns `plant_has_no_coordinates` (`available=False`) for all `22` unmapped plants; therefore, Open-Meteo cannot serve fleet-wide forecasting without verified plant coordinates.
2. **Dataset Cutoff (`2026-08-05`) vs Live NWP Horizon:** Because the canonical dataset terminates on `2026-08-05`, multi-day forecasts anchored at `2026-08-05` rely on `PersistenceWeatherProvider` (`persistence_baseline`), which must always be disclosed as carried-forward imputation rather than a real NWP weather forecast.

---

## 3. Fixes Applied in Phase 2

1. **Fixed `OpenMeteoWeatherProvider` Wind Variable & Caching ([`weather_service.py`](../backend/services/weather_service.py)):**
   - Replaced `wind_speed_10m_max` with `wind_speed_10m_mean` + `wind_speed_unit=ms`.
   - Reused singleton `self.openmeteo_provider` in `WeatherService.resolve_provider("open-meteo")` so `_cache` persists across requests.
2. **Enforced Issue-Time Safety in `PersistenceWeatherProvider` ([`weather_service.py`](../backend/services/weather_service.py)):**
   - Previously `fetch()` read realized weather on `day` if present in the dataset or defaulted to `plant.last_observed_date` (`2026-08-05`), which would leak future weather during historical backtests. It now strictly carries forward weather observed on or before `issue_date = min(dates) - 1 day`.
3. **Fixed `future_weather` Disclosure & Cache Key Bugs ([`forecast_schema.py`](../backend/schemas/forecast_schema.py), [`forecast_service.py`](../backend/services/forecast_service.py)):**
   - `future_weather.is_forecast` is now `True` **only** when `status == "ok"`, weather is required, and `provider == "open-meteo"`. Persistence returns `is_forecast: false`, `weather_imputed: true`, `weather_source_type: "persistence_baseline_imputed"`.
   - `required_for_this_request` now accurately reflects `model_family == "random_forest" or horizon_days > 1`.
   - Fixed `ForecastService._cache` key mismatch (`None` vs `"unavailable"`) so repeated default requests hit the cache.
4. **Added Phase 2 Tests ([`backend/tests/test_weather.py`](../backend/tests/test_weather.py)):**
   - Verified persistence disclosure (`is_forecast=False`, `weather_imputed=True`), issue-time safety on historical dates, Open-Meteo `wind_speed_10m_mean` + unit conversions + caching + unmapped plant rejection, and `ForecastService` cache hits.
