import time
from typing import Dict, Any, List

class SelfLearningEngine:
    """
    Adaptive Learning Engine for TrustCore Sentinel™.
    Tracks false positives and adjusts scoring thresholds to reduce noise.
    """
    
    def __init__(self):
        self.fp_count = 0
        self.threshold_adjustments = 0
        self.base_sensitivity = 1.0 # Multiplier for deductions
        self.history: List[Dict[str, Any]] = []

    def report_false_positive(self, attack_type: str, action: str):
        """Adjusts sensitivity based on confirmed false positives."""
        self.fp_count += 1
        self.history.append({
            "timestamp": time.time(),
            "event": f"FP Reported: {attack_type}",
            "action": action
        })
        
        # Reduce sensitivity if FP rate is high
        if self.fp_count > 5:
            self.base_sensitivity = max(0.5, self.base_sensitivity - 0.1)
            self.threshold_adjustments += 1
            self.fp_count = 0 # Reset counter after adjustment

    def get_learning_status(self) -> str:
        """Returns current state of the learning engine."""
        if self.threshold_adjustments > 0:
            return f"ADAPTED (Sensitivity: {self.base_sensitivity:.1f}x)"
        return "STABLE"

    def get_sensitivity_multiplier(self) -> float:
        """Returns the current deduction multiplier."""
        return self.base_sensitivity
