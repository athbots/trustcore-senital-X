from typing import Dict, Any, List, Union, Optional
import math
from backend.infra.logger import get_logger

logger = get_logger("api_utils")

SAFE_FALLBACK = {
    "trust_score": 50.0,
    "risk_level": "UNKNOWN",
    "trend": "STABLE",
    "anomaly_level": "SAFE",
    "decision": "MONITOR",
    "action": "NO_ACTION",
    "defense_mode": False,
    "prediction": "STABLE",
    "prediction_confidence": 100.0,
    "attack_type": "NONE",
    "attack_story": ["System initialized", "Monitoring network nodes"],
    "device_trust": "UNKNOWN",
    "timeline": [],
    "explanation": ["Error recovered: using safe fallback"],
    "node_status": "NETWORK SECURE",
    "hardware_mode": "ACTIVE",
    "learning_status": "STABLE",
    "cpu": 0.0,
    "memory": 0.0,
    "process_count": 0,
    "global_nodes": [],
    "status": "ERROR RECOVERED",
    "node_id": "LOCAL",
    "role": "ADMIN",
    "events_per_sec": 0,
    "pipeline_latency": 0.0,
    "active_topics": []
}

def sanitize_float(val: Any, fallback: float = 0.0) -> float:
    """Ensure a value is a valid float, not NaN or Infinity."""
    try:
        if val is None: return fallback
        f = float(val)
        if math.isnan(f) or math.isinf(f):
            return fallback
        return f
    except (ValueError, TypeError):
        return fallback

def get_safe_response(error_context: str, error: Optional[Exception] = None) -> Dict[str, Any]:
    """Returns a standardized fallback JSON and logs the error."""
    if error:
        logger.error(f"FALLBACK TRIGGERED [{error_context}]: {str(error)}")
    else:
        logger.warning(f"FALLBACK TRIGGERED [{error_context}]")
    
    return SAFE_FALLBACK.copy()

def standardize_response(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Ensures the response dictionary contains all mandatory fields 
    from StandardizedResponse schema with standardized names.
    """
    return {
        "trust_score": sanitize_float(data.get("trust_score"), 50.0),
        "risk_level": str(data.get("risk_level", "UNKNOWN")),
        "trend": str(data.get("trend", "STABLE")),
        "anomaly_level": str(data.get("anomaly_level", "SAFE")),
        "decision": str(data.get("decision", "MONITOR")),
        "action": str(data.get("action", "NO_ACTION")),
        "defense_mode": bool(data.get("defense_mode", False)),
        "prediction": str(data.get("prediction", "STABLE")),
        "prediction_confidence": sanitize_float(data.get("prediction_confidence"), 100.0),
        "attack_type": str(data.get("attack_type", "NONE")),
        "attack_story": list(data.get("attack_story", [])),
        "device_trust": str(data.get("device_trust", "UNKNOWN")),
        "timeline": data.get("timeline", []),
        "explanation": data.get("explanations", data.get("explanation", [])),
        "node_status": str(data.get("node_status", "NETWORK SECURE")),
        "hardware_mode": str(data.get("hardware_mode", "ACTIVE")),
        "learning_status": str(data.get("learning_status", "STABLE")),
        "cpu": sanitize_float(data.get("cpu"), 0.0),
        "memory": sanitize_float(data.get("memory"), 0.0),
        "process_count": int(data.get("process_count", 0)),
        "global_nodes": data.get("global_nodes", []),
        "authoritative_explanation": str(data.get("authoritative_explanation", "System operating within normal parameters.")),
        "status": str(data.get("status", "OK")),
        "node_id": str(data.get("node_id", "LOCAL")),
        "role": str(data.get("role", "ADMIN")),
        "events_per_sec": int(data.get("events_per_sec", 0)),
        "pipeline_latency": sanitize_float(data.get("pipeline_latency"), 0.0),
        "active_topics": list(data.get("active_topics", []))
    }
