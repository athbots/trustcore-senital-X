import random
import time
from typing import Dict, List, Any

class NodeSimulator:
    """
    Simulates a multi-node enterprise environment for TrustCore Sentinel™.
    Generates telemetry for 3 simulated nodes: node_1, node_2, node_3.
    """
    
    def __init__(self):
        self.nodes = ["node_1", "node_2", "node_3"]
        self.node_states = {node: {"cpu": float(10.0), "memory": float(20.0), "risk": "SAFE"} for node in self.nodes}

    def get_global_telemetry(self) -> Dict[str, Any]:
        """Returns telemetry for all nodes."""
        for node in self.nodes:
            # Add some jitter
            self.node_states[node]["cpu"] = max(5.0, min(95.0, self.node_states[node]["cpu"] + random.uniform(-2, 2)))
            self.node_states[node]["memory"] = max(10.0, min(90.0, self.node_states[node]["memory"] + random.uniform(-1, 1)))
        
        return self.node_states

    def detect_cross_node_anomaly(self) -> str:
        """Detects if threats are spreading across multiple nodes."""
        high_risk_count = 0
        for node, data in self.node_states.items():
            if data["cpu"] > 70.0 or data["risk"] != "SAFE":
                high_risk_count += 1
        
        if high_risk_count >= 2:
            return "THREAT SPREAD DETECTED"
        if high_risk_count == 1:
            return "LOCALIZED ANOMALY"
        return "NETWORK SECURE"

    def inject_node_attack(self, node_id: str):
        """Simulates an attack on a specific node."""
        if node_id in self.node_states:
            self.node_states[node_id]["cpu"] = 85.0
            self.node_states[node_id]["risk"] = "CRITICAL"
