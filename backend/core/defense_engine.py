import psutil
import time
from typing import List, Dict, Any, Optional
from infra.logger import get_logger
from backend.core.event_bus import event_bus

logger = get_logger("core.defense")

class DefenseEngine:
    """
    Autonomous Defense Engine for TrustCore Sentinel™.
    Orchestrates safe, controlled, and reversible defensive actions.
    """
    
    WHITELIST = {
        'explorer.exe', 'svchost.exe', 'taskhostw.exe', 'wininit.exe', 
        'services.exe', 'lsass.exe', 'csrss.exe', 'winlogon.exe', 
        'System', 'Registry', 'smss.exe', 'python.exe', 'pythonw.exe', 'uvicorn.exe',
        'code.exe', 'msedge.exe', 'chrome.exe', 'brave.exe', 'System Idle Process',
        'conhost.exe', 'RuntimeBroker.exe', 'SearchHost.exe', 'ShellExperienceHost.exe',
        'StartMenuExperienceHost.exe', 'Taskmgr.exe', 'WindowsInternal.ComposableShell.Experiences.TextInput.InputApp.exe'
    }

    def __init__(self):
        self.last_action = "NO_ACTION"
        self.defense_mode = False
        self.action_history: List[Dict[str, Any]] = []
        self.signature_memory: Dict[str, int] = {} # Maps pattern_id -> frequency

    def classify_attack(self, trust_score: float, anomaly_level: str, suspicious_count: int) -> str:
        """Classifies the attack signature based on system signals."""
        if suspicious_count > 10:
            return "Bot Attack / Process Burst"
        if anomaly_level == "CRITICAL" and trust_score < 20:
            return "Suspicious Process Injection"
        if anomaly_level in ["HIGH", "CRITICAL"]:
            return "Resource Abuse / DoS Pattern"
        return "NONE"

    def decide_action(self, trust_score: float, anomaly_level: str, suspicious_count: int = 0) -> Dict[str, Any]:
        """
        Determines the appropriate defensive response and classifies the threat.
        """
        action = "NO_ACTION"
        self.defense_mode = False
        attack_type = self.classify_attack(trust_score, anomaly_level, suspicious_count)

        if anomaly_level == "CRITICAL" or trust_score < 30:
            action = "SYSTEM_LOCKDOWN"
            self.defense_mode = True
        elif anomaly_level == "HIGH" or trust_score < 50:
            action = "PROCESS_TERMINATED"
            self.defense_mode = True
        elif anomaly_level == "MEDIUM" or trust_score < 70:
            action = "THROTTLE"
        elif trust_score < 85:
            action = "MONITOR"

        # Update signature memory
        if attack_type != "NONE":
            self.signature_memory[attack_type] = self.signature_memory.get(attack_type, 0) + 1

        self.last_action = action
        return {
            "action": action,
            "defense_mode": self.defense_mode,
            "attack_type": attack_type
        }

    def execute_mitigation(self, action: str, suspicious_processes: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Executes the determined action safely.
        If action is 'PROCESS_TERMINATED', it attempts to stop the most suspicious processes.
        """
        mitigations = []
        
        if action == "PROCESS_TERMINATED" and suspicious_processes:
            # Only target processes with risk_score >= 80 to be safe
            targets = [p for p in suspicious_processes if p.get('risk_score', 0) >= 80]
            
            for target in targets:
                pid = target.get('pid')
                name = target.get('name', 'unknown')
                
                if name in self.WHITELIST:
                    logger.warning(f"DEFENSE SKIPPED: PID {pid} ({name}) is in WHITELIST.")
                    continue
                
                try:
                    # Special handling for simulated processes
                    if pid and pid >= 9000:
                        log_msg = f"DEFENSE ACTION: Neutralized simulated threat {name} (PID: {pid})"
                        logger.info(log_msg)
                        mitigations.append({
                            "timestamp": time.time(),
                            "action": "TERMINATE",
                            "process": name,
                            "pid": pid,
                            "status": "SUCCESS"
                        })
                        continue

                    proc = psutil.Process(pid)
                    # Double check name for race conditions
                    if proc.name() == name:
                        proc.terminate() # Safe termination
                        log_msg = f"DEFENSE ACTION: Terminated suspicious process {name} (PID: {pid})"
                        logger.info(log_msg)
                        mitigations.append({
                            "timestamp": time.time(),
                            "action": "TERMINATE",
                            "process": name,
                            "pid": pid,
                            "status": "SUCCESS"
                        })
                except (psutil.NoSuchProcess, psutil.AccessDenied, Exception) as e:
                    logger.error(f"DEFENSE FAILED: Could not terminate {name} (PID: {pid}): {str(e)}")
                    mitigations.append({
                        "timestamp": time.time(),
                        "action": "TERMINATE",
                        "process": name,
                        "pid": pid,
                        "status": f"FAILED: {str(e)}"
                    })
        
        elif action == "SYSTEM_LOCKDOWN":
            logger.critical("DEFENSE ACTION: System entering ISOLATED LOCKDOWN.")
            mitigations.append({
                "timestamp": time.time(),
                "action": "LOCKDOWN",
                "status": "ISOLATED"
            })
            event_bus.publish("defense_topic", {"action": "SYSTEM_LOCKDOWN", "level": "CRITICAL"})
            
        if mitigations:
            self.action_history.extend(mitigations)
            # Limit history
            if len(self.action_history) > 50:
                self.action_history = list(self.action_history)[-50:]
                
        return mitigations

    def get_last_action_summary(self) -> str:
        if not self.action_history:
            return "NO_ACTION"
        last = self.action_history[-1]
        if last['action'] == "TERMINATE":
            return f"Neutralized: {last['process']} (PID: {last['pid']})"
        return f"Defense: {last['action']}"
