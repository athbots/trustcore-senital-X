import unittest
from backend.core.threat_intel import ThreatIntelligence

class TestThreatIntelligence(unittest.TestCase):
    def setUp(self):
        self.intel = ThreatIntelligence()

    def test_malicious_ip(self):
        # Known malicious IP in simulator
        self.assertTrue(self.intel.check_ip("192.168.1.100"))
        # Safe IP
        self.assertFalse(self.intel.check_ip("8.8.8.8"))

    def test_malicious_process(self):
        self.assertTrue(self.intel.check_process("miner.exe"))
        self.assertFalse(self.intel.check_process("explorer.exe"))

    def test_threat_report(self):
        report = self.intel.get_threat_report("miner.exe", "192.168.1.50")
        self.assertEqual(report["status"], "THREAT_DETECTED")
        self.assertEqual(report["threat_type"], "Malicious Miner / C2 Connection")

if __name__ == "__main__":
    unittest.main()
