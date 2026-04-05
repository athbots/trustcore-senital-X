import os
import socket
import hashlib
import platform
import uuid

def get_node_id() -> str:
    """Generates a stable, unique ID for this sentinel instance."""
    raw = f"{platform.node()}-{platform.system()}-{uuid.getnode()}"
    return hashlib.md5(raw.encode()).hexdigest()[:12].upper()

def get_local_info():
    """Collects hostname, local IP, and basic device fingerprint."""
    hostname = socket.gethostname()
    try:
        # Get local IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        local_ip = s.getsockname()[0]
        s.close()
    except Exception:
        local_ip = "127.0.0.1"

    return {
        "node_id": get_node_id(),
        "hostname": hostname,
        "local_ip": local_ip,
        "platform": platform.system(),
        "processor": platform.processor()
    }
