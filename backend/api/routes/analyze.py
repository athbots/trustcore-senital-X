from fastapi import APIRouter, Depends, Request
from backend.domain.entities.core import ThreatEvent
from backend.infra.security import verify_api_key, rate_limit
from backend.api.utils import standardize_response
import time
import uuid
from datetime import datetime, timezone

router = APIRouter()

@router.post(
    "/analyze",
    summary="Full AI threat analysis",
    dependencies=[Depends(verify_api_key), Depends(rate_limit)],
    description=(
        "Run the complete pipeline: phishing NLP + anomaly Isolation Forest "
        "+ weighted risk scoring (0–100) + autonomous response action."
    ),
)
async def analyze_event(req: ThreatEvent, request: Request) -> dict:
    """Analyze a security event through the full TrustCore AI pipeline."""
    start_time = time.time()
    request_id = str(uuid.uuid4())

    try:
        from backend.services.analysis_service import run_full_analysis
        import backend.state as state

        # Input Guard
        default_features = [500.0, 10.0, 0.45, 60.0, 0.0]
        is_default_features = req.features == default_features or all(f == 0 for f in req.features)

        if not req.text and is_default_features:
            from fastapi import HTTPException
            raise HTTPException(status_code=400, detail="Malformed Request: No viable signals provided")

        result = run_full_analysis(req.model_dump())

        process_time_ms = (time.time() - start_time) * 1000
        result["request_id"] = request_id
        result["processing_time_ms"] = round(process_time_ms, 2)
        result["timestamp"] = datetime.now(timezone.utc).isoformat()

        state.last_result = result

        from backend.infra.audit_logger import log_audit_event
        client_ip = request.client.host if request.client else "unknown"
        log_audit_event(
            request_id=request_id,
            endpoint="/analyze",
            ip=req.source_ip or client_ip,
            method="POST",
            threat_level=result.get("risk", {}).get("threat_level", "SAFE"),
            risk_score=result.get("risk_score", 0),
            action=result.get("response", {}).get("action", "LOG"),
            response_time_ms=process_time_ms
        )

        from backend.core.process_monitor import ProcessMonitor
        pm = ProcessMonitor()
        metrics = pm.get_system_metrics()

        threat_level = str(result.get("risk", {}).get("threat_level", "SAFE"))

        standard_data = {
            "trust_score": float(result.get("risk_score", 100 - result.get("trust_score", 0))),
            "risk_level": threat_level,
            "decision": str(result.get("response", {}).get("action", "ALLOW")),
            "cpu": float(metrics.get("cpu_percent", 0.0)),
            "memory": float(metrics.get("memory_percent", 0.0)),
            "process_count": int(len(pm.get_running_processes())),
            "status": "Analysis Complete"
        }

        return standardize_response(standard_data)

    except Exception as e:
        from fastapi import HTTPException
        if isinstance(e, HTTPException):
            raise e
        # Log the real error and propagate — never silently swallow pipeline failures
        from backend.infra.logger import get_logger as _get_logger
        _get_logger("analyze_route").error("Pipeline failure in /analyze: %s", str(e))
        raise HTTPException(status_code=500, detail=f"Analysis pipeline error: {e}") from e
