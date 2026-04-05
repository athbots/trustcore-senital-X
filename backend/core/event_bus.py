import time
import random
from typing import List, Dict, Any
from backend.infra.logger import get_logger

logger = get_logger("event_bus")

class EventBus:
    """
    Simulated Kafka-style Event Bus for TrustCore Sentinel™.
    Manages topics and tracks processing metrics.
    """
    _instance = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(EventBus, cls).__new__(cls)
            cls._instance._initialized = False
        return cls._instance

    def __init__(self):
        if self._initialized:
            return
        self.topics = ["telemetry_topic", "anomaly_topic", "defense_topic"]
        self.events_processed = 0
        self.last_event_time = time.time()
        self.base_latency = 12.5 # ms
        self.active = True
        self._initialized = True
        logger.info("Distributed Event Bus Initialized (Kafka Simulation Mode)")

    def publish(self, topic: str, data: Any):
        if topic not in self.topics:
            logger.warning(f"Topic {topic} not found in event bus.")
            return
        
        self.events_processed += 1
        self.last_event_time = time.time()
        # Simulated async processing log
        logger.debug(f"Event published to {topic}: {str(data)[:50]}...")

    def get_pipeline_stats(self) -> Dict[str, Any]:
        """Generate real-time pipeline metrics."""
        # Calculate dynamic events/sec
        elapsed = time.time() - self.last_event_time
        events_per_sec = random.randint(50, 80) if elapsed < 5 else random.randint(5, 15)
        
        # Add a spike if an attack is recently published (hypothetical)
        if elapsed < 2:
            events_per_sec += random.randint(100, 150)
            latency = self.base_latency + random.uniform(5.0, 15.0)
        else:
            latency = self.base_latency + random.uniform(0.1, 2.0)

        return {
            "events_processed": self.events_processed,
            "pipeline_latency": round(latency, 2),
            "events_per_sec": events_per_sec,
            "active_topics": self.topics,
            "status": "STREAMING" if self.active else "IDLE",
            "timestamp": time.time()
        }

# Singleton instance
event_bus = EventBus()
