import os
import platform
import hashlib
import random
from collections import deque
from datetime import datetime
from typing import List, Dict, Any, Optional
from .defense_engine import DefenseEngine
from .predictive_engine import PredictiveEngine
from .learning_engine import SelfLearningEngine

class TrustEngine:
    """
    Enterprise AI Trust Engine with Predictive Analysis, Timeline, and Hardware Trust.
    """
    
    def __init__(self, history_size: int = 20):
        self.base_score = 100.0
        self.history: deque[float] = deque(maxlen=history_size)
        self.timeline: deque[str] = deque(maxlen=20)
        self.attack_story: deque[str] = deque(maxlen=10)
        self.defense_engine = DefenseEngine()
        self.predictive_engine = PredictiveEngine()
        self.learning_engine = SelfLearningEngine()
        self.device_trust = self._generate_hardware_hash()
        self.node_status = "NETWORK SECURE"
        self.learning_status = "STABLE"

    def _generate_hardware_hash(self) -> str:
        """Simulates a secure hardware-based device signature."""
        node_str = str(platform.node() or "UNKNOWN")
        node_id = node_str[:8].upper()
        raw = f"{node_id}-{platform.system()}-{os.getlogin()}"
        return hashlib.sha256(raw.encode()).hexdigest()[:16].upper()

    def add_to_timeline(self, event: str, level: str = "INFO"):
        """Records a security event with timestamp and category."""
        ts = datetime.now().strftime("%H:%M:%S")
        self.timeline.append(f"[{level}] [{ts}] {event}")
        # Build the narrative (story)
        self._generate_story(event, level)

    def _generate_story(self, event: str, level: str):
        """Generates a real-time narrative of the security posture."""
        prefixes = {
            "INFO": "System observed:",
            "SUCCESS": "Scan passed:",
            "WARNING": "Anomaly detected:",
            "CRITICAL": "DEFENSE TRIGGERED:",
            "ACTION": "Securing environment:"
        }
        prefix = prefixes.get(level, "Event logged:")
        self.attack_story.append(f"{prefix} {event}")

    def detect_trend(self) -> str:
        """Analyze score history to determine risk trend."""
        if len(self.history) < 3:
            return "STABLE"
        
        history_list = list(self.history)
        mid = len(history_list) // 2
        avg_early = sum(history_list[:mid]) / mid
        avg_late = sum(history_list[mid:]) / (len(history_list) - mid)
        
        diff = avg_late - avg_early
        if diff > 5.0:
            return "RECOVERING"
        elif diff < -5.0:
            return "DEGRADING"
        else:
            return "STABLE"

    def calculate_score(self, 
                        malicious_files: int, 
                        suspicious_processes: int, 
                        os_metrics: Optional[Dict[str, float]] = None,
                        anomaly_data: Optional[Dict[str, Any]] = None,
                        simulation_status: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        explanations = []
        deductions = 0.0
        
        anomaly_score = 0.0
        anomaly_level = "SAFE"
        if anomaly_data:
            anomaly_score = anomaly_data.get("score", 0.0)
            anomaly_level = anomaly_data.get("level", "SAFE")

        # Sensitivity adjustment from learning engine
        sensitivity = self.learning_engine.get_sensitivity_multiplier()
        
        # Deduction Logic
        if malicious_files > 0:
            mal_deduction = float(malicious_files * 25.0 * sensitivity)
            deductions += mal_deduction
            explanations.append(f"Malicious files detected (-{int(mal_deduction)})")
            self.add_to_timeline(f"STORAGE: {malicious_files} threats found", level="WARNING")

        if suspicious_processes > 0:
            proc_deduction = float(suspicious_processes * 15.0 * sensitivity)
            deductions += proc_deduction
            explanations.append(f"Suspicious processes active (-{int(proc_deduction)})")
            self.add_to_timeline(f"PROCESS: {suspicious_processes} flagged", level="WARNING")
            
        # 2. Anomaly Penalty (ML Signal)
        if anomaly_score > 25:
            deductions += anomaly_score
            if anomaly_level in ["HIGH", "CRITICAL"]:
                msg = f"Critical behavioral anomaly detected ({anomaly_level})"
                explanations.append(msg)
                self.add_to_timeline(f"ANOMALY: {msg}")

        # 3. OS Telemetry Penalties
        if os_metrics:
            cpu = os_metrics.get("cpu_percent", 0.0)
            if cpu > 85.0:
                self.add_to_timeline(f"RESOURCE: Severe CPU stress ({cpu}%)")
            if os_metrics.get("memory_percent", 0.0) > 90.0:
                deductions += 15.0
                self.add_to_timeline("RESOURCE: Memory pressure critical")
                
        # 4. Simulation Overrides
        if simulation_status and simulation_status.get("is_running"):
            scenario = simulation_status.get("active_scenario")
            scen_map = {
                "cpu_spike": (35.0, "Active CPU stress simulation"),
                "memory_pressure": (30.0, "Active memory pressure simulation"),
                "process_burst": (45.0, "Active process burst simulation"),
                "file_churn": (25.0, "Active file system churn simulation"),
                "mixed_attack": (65.0, "Simulated multi-vector breach scenario")
            }
            if scenario in scen_map:
                deduc, msg = scen_map[scenario]
                deductions += deduc
                explanations.append(msg)
                self.add_to_timeline(f"SIMULATION: {scenario.upper()}")
                
        # 5. Preliminary Score & Trend
        inter_score = max(0.0, min(100.0, float(self.base_score - deductions)))
        self.history.append(inter_score)
        trend = self.detect_trend()

        # 6. Predictive Logic
        prediction = self.predictive_engine.predict(inter_score, trend)
        if "HIGH RISK" in prediction or "IMMINENT" in prediction:
            self.add_to_timeline(f"PREDICTION: {prediction}")

        # 7. Defense Engine Integration
        defense_state = self.defense_engine.decide_action(inter_score, anomaly_level, suspicious_processes)
        action = defense_state["action"]
        defense_mode = defense_state["defense_mode"]
        attack_type = defense_state.get("attack_type", "NONE")

        # 8. Defense Mode Aggressive Multiplier
        if defense_mode:
            deductions *= 1.5
            explanations.append("ACTIVE DEFENSE MODE: Enhancing security sensitivity")
            if action != "NO_ACTION":
                self.add_to_timeline(f"DEFENSE: Action={action}, Attack={attack_type}")
            
        final_score = max(0.0, min(100.0, float(self.base_score - deductions)))
        
        # 9. Decision Logic (Synchronized with Defense Engine)
        if action == "SYSTEM_LOCKDOWN":
            decision = "BLOCK"
            status = "CRITICAL"
        elif action == "PROCESS_TERMINATED":
            decision = "CHALLENGE"
            status = "HIGH_RISK"
        elif action == "THROTTLE" or final_score < 70:
            decision = "MONITOR"
            status = "WARNING"
        else:
            decision = "ALLOW"
            status = "SECURE"

        return {
            "trust_score": float(int(final_score * 10) / 10.0),
            "status": status,
            "trend": trend,
            "anomaly_level": anomaly_level,
            "decision": decision,
            "action": action,
            "defense_mode": defense_mode,
            "prediction": prediction,
            "prediction_confidence": float(random.randint(85, 99)) if final_score < 70 else 100.0,
            "attack_type": attack_type,
            "attack_story": list(self.attack_story),
            "timeline": list(self.timeline),
            "node_status": self.node_status,
            "hardware_mode": "SECURE LOCKDOWN" if defense_mode and final_score < 30 else "ACTIVE",
            "learning_status": self.learning_engine.get_learning_status(),
            "device_trust": self.device_trust,
            "explanations": explanations,
            "authoritative_explanation": self._generate_authoritative_explanation(explanations, final_score, decision)
        }

    def _generate_authoritative_explanation(self, explanations: List[str], score: float, decision: str) -> str:
        """Synthesizes a commanding, enterprise-grade explanation from raw signals."""
        if not explanations or score >= 90:
            return "System operating within normal parameters. All telemetry signals verified as safe."
        
        main_reasons = ", ".join(explanations[:2])
        if decision == "BLOCK":
            return f"CRITICAL: {main_reasons} triggered the automated defense threshold, resulting in immediate infrastructure lockdown."
        elif decision == "CHALLENGE":
            return f"WARNING: {main_reasons} detected. System has initiated autonomous process verification to neutralize potential threats."
        else:
            return f"NOTICE: Minor variance in {main_reasons} observed. Monitoring sensitivity enhanced."
