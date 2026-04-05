import asyncio
from typing import Dict, Any, Callable, List, Optional
from infra.logger import get_logger

logger = get_logger("core.pipeline")

class EventPipeline:
    """
    Enterprise Event Pipeline for TrustCore Sentinel™.
    Orchestrates async data flow: Telemetry -> Anomaly -> Trust -> Defense -> Action.
    """
    
    def __init__(self):
        self.queue = asyncio.Queue()
        self.is_running = False
        self._handlers: List[Callable] = []

    def register_handler(self, handler: Callable):
        """Register a processing stage handler."""
        self._handlers.append(handler)

    async def process_cycle(self, telemetry: Dict[str, Any]) -> Dict[str, Any]:
        """Synchronously process a telemetry cycle (useful for tests and real-time triggers)."""
        context = telemetry
        for handler in self._handlers:
            context = await handler(context)
        return context

    async def push_event(self, event_type: str, data: Dict[str, Any]):
        """Push a telemetry event into the pipeline."""
        await self.queue.put({"type": event_type, "data": data, "timestamp": asyncio.get_event_loop().time()})

    async def run(self):
        """Main pipeline loop."""
        self.is_running = True
        logger.info("Event Pipeline started.")
        while self.is_running:
            event = await self.queue.get()
            try:
                # Process through all registered handlers (Anomaly, Trust, Defense, etc.)
                context = event["data"]
                for handler in self._handlers:
                    context = await handler(context)
                
                logger.debug(f"Pipeline cycle complete for event: {event['type']}")
            except Exception as e:
                logger.error(f"Pipeline execution error: {str(e)}")
            finally:
                self.queue.task_done()

    def stop(self):
        self.is_running = False
        logger.info("Event Pipeline stopping...")
