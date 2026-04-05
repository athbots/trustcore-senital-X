import unittest
import asyncio
from core.event_pipeline import EventPipeline
from core.anomaly_engine import AnomalyEngine
from core.trust_engine import TrustEngine

class TestEventPipeline(unittest.TestCase):
    def setUp(self):
        self.pipeline = EventPipeline()
        self.anomaly = AnomalyEngine()
        self.trust = TrustEngine()
        
        # Register real handlers (must be async)
        async def anomaly_handler(d): return self.anomaly.observe(d["cpu"], d["memory"], 0)
        async def trust_handler(d): return self.trust.calculate_score(0, 0, {"cpu": 10.0, "memory": 20.0}, d)
        
        self.pipeline.register_handler(anomaly_handler)
        self.pipeline.register_handler(trust_handler)

    def test_pipeline_processing(self):
        async def run_test():
            # Mock telemetry
            telemetry = {"cpu": 10.0, "memory": 20.0, "processes": []}
            result = await self.pipeline.process_cycle(telemetry)
            
            self.assertIn("trust_score", result)
            self.assertIn("prediction", result)
            self.assertIn("timeline", result)
            self.assertEqual(result["status"], "SECURE")

        asyncio.run(run_test())

    def test_pipeline_queue(self):
        async def run_test():
            self.assertEqual(self.pipeline.queue.qsize(), 0)
            await self.pipeline.queue.put({"test": "data"})
            self.assertEqual(self.pipeline.queue.qsize(), 1)

        asyncio.run(run_test())

if __name__ == "__main__":
    unittest.main()
