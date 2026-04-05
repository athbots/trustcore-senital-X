from typing import Dict, Any, List
from collections import deque

class PredictiveEngine:
    """
    Enterprise Predictive Risk Engine.
    Forecasts future trust and anomaly states.
    """
    
    def __init__(self, history_size: int = 15):
        self.score_history = deque(maxlen=history_size)
        self.velocity_history = deque(maxlen=history_size)

    def predict(self, current_score: float, trend: str) -> str:
        """
        Forecasting logic:
        - If DEGRADING & Velocity > 5: HIGH RISK INCOMING
        - If DEGRADING & Score < 50: IMMINENT THREAT
        - If RECOVERING: STABILIZING
        - Else: STABLE
        """
        self.score_history.append(current_score)
        
        if len(self.score_history) < 3:
            return "ANALYZING..."

        # Calculate score velocity (change rate)
        prev_scores = list(self.score_history)
        velocity = prev_scores[-2] - prev_scores[-1] # Negative if increasing, positive if decreasing
        
        if trend == "DEGRADING":
            if velocity > 10 or current_score < 40:
                return "IMMINENT THREAT"
            if velocity > 4:
                return "HIGH RISK INCOMING"
        
        if trend == "RECOVERING":
            return "STABILIZING"
            
        if current_score > 90 and trend == "STABLE":
            return "SECURE"
            
        return "STABLE"

    def get_forecast_score(self, current_score: float) -> float:
        """Heuristic forecast of next expected score."""
        if len(self.score_history) < 3:
            return current_score
            
        recent = list(self.score_history)
        vel = (recent[-1] - recent[-3]) / 2 # Avg change over 2 steps
        return max(0.0, min(100.0, current_score + vel))
