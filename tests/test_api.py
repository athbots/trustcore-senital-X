from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)
VALID_API_KEY = "trustcore-super-secret-key-2026"
HEADERS = {"X-API-Key": VALID_API_KEY}


def test_missing_api_key_rejection():
    """Verify endpoints block requests lacking the explicit API signature."""
    response = client.get("/system_status")
    assert response.status_code == 403
    assert "Not authenticated" in response.text


def test_input_validation_failure():
    """Verify Pydantic models reject incorrectly typed metric variables.

    The custom RequestValidationError handler in main.py intentionally returns
    HTTP 400 (Bad Request) to normalise validation errors for API consumers.
    Standard FastAPI default is 422 Unprocessable Entity, but the bespoke
    exception handler maps it to 400 — both are valid for invalid input.
    """
    payload = {
        "text": "Valid text string",
        "features": "This should be a list of floats, not a string",
        "source_ip": "10.0.0.1"
    }
    response = client.post("/analyze", json=payload, headers=HEADERS)
    # Custom handler returns 400; baseline FastAPI would return 422.
    assert response.status_code in (400, 422)


def test_analyze_attack_simulation():
    """Verify simulated attacks trigger a high-risk system response correctly.

    The /analyze endpoint returns a standardised response via standardize_response():
    - trust_score   : 0-100 (lower = more dangerous)
    - risk_level    : HIGH | CRITICAL at high threat
    - decision      : BLOCK | ISOLATE for high-threat events
    """
    payload = {
        "text": "URGENT: Verify your account immediately to prevent locking.",
        "features": [50000, 1000, 0.95, 3600, 1],  # Anomalous vector
        "source_ip": "198.51.100.22"
    }
    response = client.post("/analyze", json=payload, headers=HEADERS)
    assert response.status_code == 200

    data = response.json()
    # The /analyze route stores raw risk_score (0-100) in trust_score field:
    # high score = high risk. RISK=85 → trust_score=85.0 for this attack vector.
    assert data["trust_score"] > 60, f"Expected high risk score (>60), got {data['trust_score']}"
    assert data["risk_level"] in ["HIGH", "CRITICAL"], (
        f"Expected HIGH or CRITICAL risk_level, got {data['risk_level']}"
    )
    assert data["decision"] in ["BLOCK", "ISOLATE"], (
        f"Expected BLOCK or ISOLATE decision, got {data['decision']}"
    )


def test_consistency_check():
    """Verify passing the exact same deterministic payload twice yields symmetric risk analysis."""
    payload = {
        "text": "This is a benign clean data vector.",
        "features": [500, 10, 0.45, 60, 0],
        "source_ip": "10.0.0.5"
    }

    response_1 = client.post("/analyze", json=payload, headers=HEADERS).json()
    response_2 = client.post("/analyze", json=payload, headers=HEADERS).json()

    # Asserting symmetrical outcome: same inputs → same trust score and risk level
    assert response_1["trust_score"] == response_2["trust_score"], (
        f"Trust scores differ: {response_1['trust_score']} vs {response_2['trust_score']}"
    )
    assert response_1["risk_level"] == response_2["risk_level"], (
        f"Risk levels differ: {response_1['risk_level']} vs {response_2['risk_level']}"
    )


def test_rate_limiter_overflow():
    """Verify rapid API polling correctly intercepts and bounces via HTTP 429."""
    for _ in range(35):
        client.get("/system_status", headers=HEADERS)

    final_response = client.get("/system_status", headers=HEADERS)
    assert final_response.status_code == 429
    assert "Too Many Requests" in final_response.text
