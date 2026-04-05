import time
import threading
import requests
import logging
from backend.infra.config import SENTINEL_ROLE, ADMIN_URL, JOIN_TOKEN
from backend.core.node_info import get_local_info
from backend.core.process_monitor import ProcessMonitor
from backend.core.trust_engine import TrustEngine

logger = logging.getLogger("node_sync")

class NodeSync:
    """
    Background worker that syncs secondary node telemetry to the Admin 'Brain'.
    """
    def __init__(self):
        self._running = False
        self._monitor = ProcessMonitor()
        self._trust_engine = TrustEngine()
        self._thread = None

    def start(self):
        if SENTINEL_ROLE != "NODE":
            logger.info("Sentinel is in ADMIN mode. Skipping background sync worker.")
            return

        if not JOIN_TOKEN or not ADMIN_URL:
            logger.warning("NODE mode active but JOIN_TOKEN or ADMIN_URL is missing.")
            return

        self._running = True
        self._thread = threading.Thread(target=self._run, daemon=True)
        self._thread.start()
        logger.info(f"Node Sync Worker started. Targeting ADMIN: {ADMIN_URL}")

    def stop(self):
        self._running = False

    def _run(self):
        while self._running:
            try:
                # 1. Collect local state
                info = get_local_info()
                metrics = self._monitor.get_system_metrics()
                
                # 2. Prepare payload
                payload = {
                    "node_id": info["node_id"],
                    "token": JOIN_TOKEN,
                    "hostname": info["hostname"],
                    "local_ip": info["local_ip"],
                    "system_fingerprint": f"{info['platform']}-{info['processor']}",
                    "trust_score": 100.0, # Placeholder, in reality we'd pull from local trust engine
                    "status": "ACTIVE",
                    "cpu": metrics.get("cpu_percent", 0),
                    "memory": metrics.get("memory_percent", 0)
                }

                # 3. POST to Admin
                resp = requests.post(f"{ADMIN_URL}/system/register_node", json=payload, timeout=2)
                if resp.status_code == 200:
                    logger.debug("Heartbeat sync successful.")
                else:
                    logger.error(f"Heartbeat failed: {resp.status_code} - {resp.text}")

            except Exception as e:
                logger.error(f"Node sync error: {e}")

            time.sleep(2) # Sync every 2 seconds

node_sync = NodeSync()
