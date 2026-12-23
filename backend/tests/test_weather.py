from backend.tests.helpers import LATEST_FLEET_DATE, SOLAR_PLANT_ID


def test_historical_weather_is_real_and_not_forecast(client):
    response = client.get(
        f"/api/weather?plant_id={SOLAR_PLANT_ID}"
        "&start_date=2026-08-01&end_date=2026-08-05"
    )
    assert response.status_code == 200
    body = response.get_json()

    assert body["plant_id"] == SOLAR_PLANT_ID
    assert body["plant_name"] == "KOPPAL_TPSAURYA_S"
    assert body["type"] == "Solar"
    assert body["weather_type"] == "historical"
    assert body["is_forecast"] is False
    assert body["count"] == 5
    assert body["available_range"] == {
        "start": body["available_range"]["start"],
        "end": LATEST_FLEET_DATE.isoformat(),
    }
    assert body["future_weather"]["available"] is False
    assert body["future_weather"]["is_forecast"] is False
    assert body["future_weather"]["provider"] == "unavailable"

    for row in body["data"]:
        assert set(
            ["temperature", "humidity", "wind_speed", "ghi", "pressure", "date"]
        ).issubset(row)
        assert row["temperature"] > -900
        assert isinstance(row["weather_imputed"], bool)
        assert isinstance(row["source_sentinel_count"], int)
        assert row["source_sentinel_count"] >= 0

    assert all("forecast" not in note.lower() or "not" in note.lower() for note in body["notes"])


def test_weather_without_dates_returns_observed_range(client):
    response = client.get(f"/api/weather?plant_id={SOLAR_PLANT_ID}")
    assert response.status_code == 200
    body = response.get_json()
    assert body["count"] == body["coverage"]["returned_observations"]
    assert body["data"][-1]["date"] == LATEST_FLEET_DATE.isoformat()
    assert body["future_weather"]["available"] is False


def test_weather_future_range_is_structured_422(client):
    response = client.get(
        f"/api/weather?plant_id={SOLAR_PLANT_ID}"
        "&start_date=2026-08-01&end_date=2026-08-10"
    )
    assert response.status_code == 422
    body = response.get_json()
    error = body["error"]
    assert error["code"] == "FUTURE_WEATHER_UNAVAILABLE"
    details = error["details"]
    assert details["available_through"] == "2026-08-05"
    assert details["missing_future_dates"] == [
        "2026-08-06",
        "2026-08-07",
        "2026-08-08",
        "2026-08-09",
        "2026-08-10",
    ]
    assert details["reason"] == "future_weather_provider_unavailable"
    assert "never reused" in error["message"]


def test_weather_future_start_is_structured_422(client):
    response = client.get(
        f"/api/weather?plant_id={SOLAR_PLANT_ID}&start_date=2026-08-06"
    )
    assert response.status_code == 422
    body = response.get_json()
    assert body["error"]["code"] == "FUTURE_WEATHER_UNAVAILABLE"
    assert body["error"]["details"]["missing_future_dates"][0] == "2026-08-06"


def test_weather_requires_plant_id(client):
    response = client.get("/api/weather")
    assert response.status_code == 400
    body = response.get_json()
    assert body["error"]["code"] == "MISSING_PARAMETER"
    assert body["error"]["details"]["parameter"] == "plant_id"


def test_weather_unknown_plant_is_404(client):
    response = client.get("/api/weather?plant_id=does-not-exist")
    assert response.status_code == 404
    assert response.get_json()["error"]["code"] == "PLANT_NOT_FOUND"


def test_weather_range_before_observations_is_empty_not_synthesised(client):
    response = client.get(
        f"/api/weather?plant_id={SOLAR_PLANT_ID}"
        "&start_date=2019-01-01&end_date=2019-01-02"
    )
    assert response.status_code == 200
    body = response.get_json()
    assert body["count"] == 0
    assert body["data"] == []
    assert body["future_weather"]["available"] is False


def test_persistence_weather_discloses_imputation_not_real_forecast(client):
    response = client.get(
        f"/api/forecast?plant_id={SOLAR_PLANT_ID}&model=auto&horizon=3&weather_provider=persistence"
    )
    assert response.status_code == 200
    body = response.get_json()
    assert body["status"] == "ok"
    fw = body["future_weather"]
    assert fw["provider"] == "persistence_baseline"
    assert fw["provider_available"] is True
    assert fw["is_forecast"] is False
    assert fw["weather_imputed"] is True
    assert fw["weather_source_type"] == "persistence_baseline_imputed"
    assert fw["required_for_this_request"] is True


def test_persistence_weather_is_issue_time_safe(app):
    from datetime import date

    container = app.extensions["enervision"]
    plant = container.data.require_plant(SOLAR_PLANT_ID)
    issue_day = date(2026, 7, 20)
    target_days = [date(2026, 7, 21), date(2026, 7, 22)]

    issue_row = container.weather.get_observed_row(plant.plant_name, issue_day)
    future_realized_row = container.weather.get_observed_row(plant.plant_name, target_days[0])
    assert issue_row is not None and future_realized_row is not None

    res = container.weather.fetch_future(plant, target_days, provider="persistence")
    assert res.available is True
    assert res.provider == "persistence_baseline"
    for d in target_days:
        assert res.rows[d]["Temperature"] == issue_row["Temperature"]
        assert res.rows[d]["GHI"] == issue_row["GHI"]
        assert res.rows[d]["WindSpeed"] == issue_row["WindSpeed"]


def test_openmeteo_uses_daily_mean_wind_and_caches(app, monkeypatch):
    from datetime import date
    import requests

    container = app.extensions["enervision"]
    plants = container.data.list_plants()
    mapped_plant = next(p for p in plants if p.latitude is not None and p.longitude is not None)
    unmapped_plant = next(p for p in plants if p.latitude is None or p.longitude is None)

    # Unmapped plant returns plant_has_no_coordinates cleanly
    unmapped_res = container.weather.resolve_provider("open-meteo").fetch(
        unmapped_plant, [date(2026, 8, 6)]
    )
    assert unmapped_res.available is False
    assert unmapped_res.missing[0]["reason"] == "plant_has_no_coordinates"

    calls = []

    class FakeResp:
        status_code = 200

        def json(self):
            return {
                "daily": {
                    "time": ["2026-12-23"],
                    "temperature_2m_mean": [26.5],
                    "relative_humidity_2m_mean": [62.0],
                    "wind_speed_10m_mean": [4.1],
                    "shortwave_radiation_sum": [18.0],
                    "surface_pressure_mean": [945.0],
                }
            }

    def fake_get(url, params=None, timeout=4):
        calls.append((url, params))
        return FakeResp()

    monkeypatch.setattr(requests, "get", fake_get)
    provider = container.weather.resolve_provider("open-meteo")
    r1 = provider.fetch(mapped_plant, [date(2026, 12, 23)])
    r2 = container.weather.resolve_provider("open-meteo").fetch(mapped_plant, [date(2026, 12, 23)])

    assert len(calls) == 1
    daily_vars = calls[0][1]["daily"]
    assert "wind_speed_10m_mean" in daily_vars
    assert "wind_speed_10m_max" not in daily_vars
    assert calls[0][1]["wind_speed_unit"] == "ms"
    row = r1.rows[date(2026, 12, 23)]
    assert row["WindSpeed"] == 4.1
    assert abs(row["GHI"] - 5.0) < 1e-6
    assert abs(row["Pressure"] - 94.5) < 1e-6
    assert r2.rows[date(2026, 12, 23)]["WindSpeed"] == 4.1


def test_forecast_service_cache_hits_for_default_provider(app):
    container = app.extensions["enervision"]
    first = container.forecast.forecast(SOLAR_PLANT_ID, "lstm", 1, weather_provider=None)
    second = container.forecast.forecast(SOLAR_PLANT_ID, "lstm", 1, weather_provider=None)
    assert first is second
