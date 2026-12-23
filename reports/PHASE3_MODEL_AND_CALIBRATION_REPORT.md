# ENERVISION — Phase 3 ML Model Validation & Probabilistic Calibration Report

**Date:** December 22, 2026  
**Safety Compliance:** Zero model retraining, zero weight replacement, zero split modifications, and zero calibration algorithm alterations.

---

## 1. Model Inventory, Contracts & Empirical Validation

| Model | Artifact | Contract | Held-Out Test Metrics | Serving Status |
| :--- | :--- | :---: | :--- | :--- |
| **Solar LSTM** | `models/solar_lstm.keras` + `solar_scaler_{features,target}.joblib` | `(7, 12)` daily sequence | Committed: `MAE=0.1442`, `RMSE=0.2346`, `R²=0.8668` (Recomputed: `0.1471 / 0.2378 / 0.8626`) | **Active Live Production** |
| **Wind LSTM** | `models/wind_lstm.keras` + `wind_scaler_{features,target}.joblib` | `(7, 12)` daily sequence | Committed: `MAE=0.6832`, `RMSE=1.0040`, `R²=0.4361` (Recomputed: `0.6578 / 0.9569 / 0.4815`) | **Active Live Production** |
| **Random Forest** | `models/random_forest_model.pkl` | `24` leakage-free features (`Generation_per_MW` excluded) | `MAE=0.1322`, `RMSE=0.2828`, `R²=0.8971` (`5,842` test rows) | Retained in backend API for compatibility; hidden from demo UI |
| **Solar GraphSAGE + LSTM** | Offline experiment (no serving weights in repo) | `k=10` cosine-similarity neighborhood + 7-day LSTM | Research benchmark: `Test R²=0.8641`, `MAE=0.1446`, `RMSE=0.2365` | **Experimental · Offline Research Only** |

### Key Phase 3 Model Findings
1. **Training/Serving Sequence Parity Verified:** `FeatureBuilder.lstm_row()` matches `scripts/train_lstm_model(ABR).py` (`12` features in exact order, `max_abs_delta_scale ≤ 2.22e-16` for all 4 scalers in `reports/validation_report.json`). Recursive multi-day rollouts (`horizon = 1..7`) append `served = max(raw, 0.0)` into `generation_history` without target leakage.
2. **Why Wind LSTM R² (`0.4361`) Is Weak:**
   - **Small sample size:** Wind comprises `2,789` canonical rows (`9.5%` of data across `7` plants; `552` test rows) vs `26,580` Solar rows (`30` plants).
   - **Scale & meteorology limits:** A single global `StandardScaler` on unnormalized `DailyGeneration_MU` spans `50–300 MW` wind farms (`7` multi-capacity revisions), while coarse `0.5°` NASA POWER daily mean `WS10M` lacks hub-height (`80–120 m`) wind speed and cubic power-curve structure.
3. **Physical Clamping Asymmetry:** `ModelService.predict_lstm` clamps only the lower bound (`max(raw, 0.0)`), whereas `ProbabilisticService` clamps `p90` at `Capacity_MW * 24 / 1000` (e.g., `gadag-vena-w` at `3.192 MU/day`).

---

## 2. Probabilistic Forecasting (`P10`, `P50`, `P90`) & Calibration Audit

- **Architecture ([`probabilistic_service.py`](../backend/services/probabilistic_service.py), [`train_probabilistic_models.py`](../backend/scripts/train_probabilistic_models.py)):**
  - `models/probabilistic_quantile_models.joblib` holds 6 `HistGradientBoostingRegressor(loss="quantile")` models (`α ∈ {0.10, 0.50, 0.90}`) trained on the 24 tabular features, with split-conformal offsets in `models/probabilistic_calibration.json` (`calib_offset`: `5.24e-5` Solar, `0.0778` Wind).
  - **Solar quantile test (`5,290` rows):** `81.36%` empirical coverage (target `80%`), mean width `0.3878 MU/day`, mean pinball loss `0.0365`.
  - **Wind quantile test (`552` rows):** **`72.10%` empirical coverage** (under-covers `80%` target despite `80.91%` validation coverage), mean width `1.1285 MU/day`, mean pinball loss `0.1481` (vs `0.0858` validation) due to wind temporal distribution shift and heteroscedasticity.
- **Serving Path Distinction:**
  - On the **LSTM serving path** (`auto` / `lstm`), `model_service.py` passes `features=None`, so `ProbabilisticService` uses `calibrated_residual_quantiles` (`p50 ± 1.28 * sigma` with `sigma = 0.2365` Solar, `0.8409` Wind, clamped to `[0, Capacity_MW * 24 / 1000]`).
  - **Ordering & Bounds Verified:** Across all tested `1-`, `3-`, and `7-day` Solar (`kredl`, `acme-kurukshethra`) and Wind (`gadag-vena-w`) forecasts, `0 ≤ P10 ≤ P50 ≤ P90 ≤ Capacity_MW * 24 / 1000` holds strictly.
  - **Horizon Limitation:** Uncertainty width does not widen automatically across multi-day horizons `2..7`, and future coverage is not guaranteed when weather is persistence-imputed.
