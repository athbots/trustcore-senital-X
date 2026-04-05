from typing import List, Dict, Any, Set
import hashlib

class ThreatIntelligence:
    """
    Enterprise Threat Intelligence Connector.
    Cross-checks identities and payloads against known threat feeds.
    """
    
    def __init__(self):
        # Simulated Reputation Database
        self.known_malicious_ips: Set[str] = {"192.168.1.100", "45.33.22.11", "103.21.244.0"}
        self.known_malicious_hashes: Set[str] = {
            "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", # Empty file hash (example)
            "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8"  # "password" hash
        }

    def check_ip(self, ip: str) -> bool:
        """Check if an IP is in the known malicious list."""
        return ip in self.known_malicious_ips

    def check_process(self, process_name: str) -> bool:
        """Check if a process name is known to be malicious."""
        # Simple string match for simulation
        return any(p in process_name.lower() for p in ["miner", "backdoor", "exploit", "ransomware"])

    def get_threat_report(self, process_name: str, ip: str) -> Dict[str, Any]:
        """Generates a structured threat report for a finding."""
        if self.check_process(process_name):
            return {"status": "THREAT_DETECTED", "threat_type": "Malicious Miner / C2 Connection", "severity": "CRITICAL"}
        if self.check_ip(ip):
            return {"status": "THREAT_DETECTED", "threat_type": "Blacklisted IP Action", "severity": "HIGH"}
        return {"status": "CLEAN"}

    def check_identity(self, ip: str) -> Dict[str, Any]:
        """Cross-check IP reputation."""
        if self.check_ip(ip):
            return {"match": True, "type": "blacklisted_ip", "severity": "HIGH"}
        return {"match": False}

    def check_payload(self, content: str) -> Dict[str, Any]:
        """Cross-check file content or process command line."""
        content_hash = hashlib.sha256(content.encode()).hexdigest()
        if content_hash in self.known_malicious_hashes or self.check_process(content):
            return {"match": True, "type": "malware_signature", "severity": "CRITICAL"}
        return {"match": False}

    def simulate_feed_update(self):
        """Simplified periodic update logic."""
        # In a real system, this would fetch from STIX/TAXII
        pass
