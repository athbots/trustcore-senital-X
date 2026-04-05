import time
from collections import deque
from typing import Dict, List, Any

class AnomalyEngine:
    """
    Stateful engine that monitors system metrics over a rolling window.
    Uses standard deviation and delta thresholds to identify sudden spikes.
    """
    def __init__(self, window_size: int = 10):
        self.window_size = window_size
        self.history = {
            "cpu": deque(maxlen=window_size),
            "memory": deque(maxlen=window_size),
            "process_count": deque(maxlen=window_size)
        }
        self.previous_anomalies = deque(maxlen=20) # Trust Memory

    def observe(self, cpu: float, memory: float, process_count: int) -> Dict[str, Any]:
        """
        Add a new sample and return detailed anomaly data.
        Implements 'Live Learning' by escalating repeated patterns.
        """
        score = 0.0
        details = []
        
        if len(self.history["cpu"]) > 0:
            avg_cpu = sum(self.history["cpu"]) / len(self.history["cpu"])
            avg_mem = sum(self.history["memory"]) / len(self.history["memory"])
            avg_proc = sum(self.history["process_count"]) / len(self.history["process_count"])

            # 1. Detect Spikes with Adaptive Logic
            if cpu > avg_cpu + 30:
                base_deduc = 40.0
                multiplier = 1.0 + (0.2 * list(self.previous_anomalies).count("cpu_spike"))
                score += (base_deduc * multiplier)
                details.append("cpu_spike")
            
            if memory > avg_mem + 10:
                base_deduc = 30.0
                multiplier = 1.0 + (0.2 * list(self.previous_anomalies).count("memory_spike"))
                score += (base_deduc * multiplier)
                details.append("memory_spike")
                
            if process_count > avg_proc + 5:
                base_deduc = 30.0
                multiplier = 1.0 + (0.2 * list(self.previous_anomalies).count("process_burst"))
                score += (base_deduc * multiplier)
                details.append("process_burst")

        # Update History & Memory
        self.history["cpu"].append(cpu)
        self.history["memory"].append(memory)
        self.history["process_count"].append(process_count)
        for d in details:
            self.previous_anomalies.append(d)

        final_score = min(max(score, 0.0), 100.0)
        
        # 2. Classify Severity
        if final_score >= 80:
            level = "CRITICAL"
        elif final_score >= 50:
            level = "HIGH"
        elif final_score >= 25:
            level = "MEDIUM"
        elif final_score > 0:
            level = "LOW"
        else:
            level = "SAFE"

        return {
            "score": final_score,
            "level": level,
            "anomalies": details
        }

    def get_explanations(self, anomaly_data: Dict[str, Any]) -> List[str]:
        """Generate smart, concise explanations matching the new mandate."""
        explanations = []
        level = anomaly_data.get("level", "SAFE")
        anomalies = anomaly_data.get("anomalies", [])
        
        mapping = {
            "cpu_spike": "Significant CPU usage surge detected",
            "memory_spike": "Unusual memory pressure anomaly",
            "process_burst": "Sudden process explosion detected"
        }
        
        for a in anomalies:
            msg = mapping.get(a, "General anomaly detected")
            # If repeated, mark it as escalated
            if list(self.previous_anomalies).count(a) > 2:
                msg += " (Recurrent Pattern - Severity Escalated)"
            explanations.append(msg)
            
        return explanations
