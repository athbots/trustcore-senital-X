import unittest
from backend.core.predictive_engine import PredictiveEngine

class TestPredictiveEngine(unittest.TestCase):
    def setUp(self):
        self.engine = PredictiveEngine()

    def test_stable_forecast(self):
        # Default state
        self.assertEqual(self.engine.predict(100.0, "STABLE"), "ANALYZING...")
        self.engine.predict(95.0, "STABLE")
        self.engine.predict(98.0, "STABLE")
        self.assertEqual(self.engine.predict(97.0, "STABLE"), "SECURE")

    def test_imminent_threat(self):
        self.engine.predict(100.0, "STABLE")
        self.engine.predict(80.0, "DEGRADING")
        self.engine.predict(60.0, "DEGRADING")
        # Score < 40
        self.assertEqual(self.engine.predict(30.0, "DEGRADING"), "IMMINENT THREAT")

    def test_high_risk_velocity(self):
        self.engine.predict(100.0, "STABLE")
        self.engine.predict(98.0, "STABLE")
        self.engine.predict(95.0, "DEGRADING")
        # Velocity jump (95 -> 90 = 5) - should trigger HIGH RISK
        self.assertEqual(self.engine.predict(90.0, "DEGRADING"), "HIGH RISK INCOMING")

    def test_stabilizing(self):
        self.engine.predict(40.0, "DEGRADING")
        self.engine.predict(45.0, "RECOVERING")
        self.assertEqual(self.engine.predict(50.0, "RECOVERING"), "STABILIZING")

if __name__ == "__main__":
    unittest.main()
