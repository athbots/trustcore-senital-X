from pydantic import BaseModel, Field, field_validator
from typing import Optional, Dict, Any

class AttackSimulationRequest(BaseModel):
    scenario: str = Field(..., description="Scenario: cpu_spike, memory_pressure, process_burst, file_churn, mixed_attack, deepfake_detection, synthetic_attack")
    duration: int = Field(default=10, ge=1, le=300, description="Simulation duration in seconds (1-300)")

    @field_validator("scenario")
    @classmethod
    def validate_scenario(cls, v: str) -> str:
        allowed = ["cpu_spike", "memory_pressure", "process_burst", "file_churn", "mixed_attack", "deepfake_detection", "synthetic_attack"]
        if v not in allowed:
            raise ValueError(f"Invalid scenario. Must be one of: {', '.join(allowed)}")
        return v

class AttackSimulationResponse(BaseModel):
    scenario: str
    status: str
    duration_seconds: int
    expected_effect: str
    cleanup_status: str

class AttackSimulationStatus(BaseModel):
    active_scenario: Optional[str]
    elapsed_seconds: float
    remaining_seconds: float
    is_running: bool
    simulated_signals: Dict[str, Any]
