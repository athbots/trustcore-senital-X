import time
import secrets
from typing import Dict, List, Any, Optional

class NodeRegistry:
    """
    Enterprise Node Registry for TrustCore Sentinel Cluster.
    Supports Token-based registration, heartbeats, and stale detection.
    """
    def __init__(self, stale_timeout_seconds: int = 10):
        self._nodes: Dict[str, Dict[str, Any]] = {}
        self._stale_timeout = stale_timeout_seconds
        self._join_token = self._generate_new_token()

    def _generate_new_token(self) -> str:
        """Generates a secure alphanumeric join token."""
        return secrets.token_hex(4).upper() # 8-char hex

    def get_join_token(self) -> str:
        """Returns the current active join token."""
        return self._join_token

    def rotate_token(self) -> str:
        """Rotates the join token for added security."""
        self._join_token = self._generate_new_token()
        return self._join_token

    def register_node(self, node_id: str, data: Dict[str, Any]) -> str:
        """Register or update a node if the token matches."""
        token = data.get("token")
        if token != self._join_token:
            raise ValueError("Invalid Join Token")

        self._nodes[node_id] = {
            **data,
            "last_seen": time.time(),
            "last_active_human": time.strftime('%H:%M:%S', time.localtime()),
            "role": "node" # Registering via token always makes it a secondary node
        }
        return node_id

    def get_active_nodes(self) -> List[Dict[str, Any]]:
        """Return all nodes that haven't timed out (10s threshold)."""
        self._cleanup_stale_nodes()
        return list(self._nodes.values())

    def _cleanup_stale_nodes(self):
        """Purge nodes that haven't checked in within the timeout."""
        now = time.time()
        stale_ids = [
            nid for nid, node in self._nodes.items()
            if now - node.get("last_seen", 0) > self._stale_timeout
        ]
        for nid in stale_ids:
            try:
                del self._nodes[nid]
            except KeyError:
                pass

# Global singleton instance (Brain)
node_registry = NodeRegistry()
