"""
TrustCore Sentinel X — FastAPI Application Entry Point

Production-grade entry point with automatic port management and
standardized module resolution.
"""
import sys
import os
import socket
import time
import secrets
from contextlib import asynccontextmanager
import uvicorn
from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse, FileResponse
from fastapi.middleware.cors import CORSMiddleware

# Ensure the backend directory is in the path for clean imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from backend.api.routes.analyze import router as analyze_router
from backend.api.routes.simulate import router as simulate_router
from backend.api.routes.status import router as status_router
from backend.api.routes.system import router as system_router
from backend.infra.logger import get_logger
from backend.infra.config import SYSTEM_NAME, SYSTEM_VERSION

logger = get_logger("main")

# ── Port Management ───────────────────────────────────────────────────────────
def is_port_in_use(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(('localhost', port)) == 0

def find_available_port(start_port: int, max_attempts: int = 5) -> int:
    for port in range(start_port, start_port + max_attempts):
        if not is_port_in_use(port):
            return port
    return start_port # Fallback to original, let uvicorn handle error if still bound

# ── Lifespan ──────────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle application startup and (optionally) shutdown logic."""
    logger.info("=" * 60)
    logger.info(f"  {SYSTEM_NAME} v{SYSTEM_VERSION} — ONLINE")
    logger.info("=" * 60)

    # Start cluster sync if in NODE mode
    try:
        from backend.core.node_sync import node_sync
        node_sync.start()
    except Exception as e:
        logger.error(f"Node sync failed to start: {e}")

    # Register self in node registry (Admin)
    try:
        from backend.infra.config import SENTINEL_ROLE
        if SENTINEL_ROLE == "ADMIN":
            from backend.core.node_registry import node_registry
            from backend.core.node_info import get_local_info
            info = get_local_info()
            node_registry._nodes[info["node_id"]] = {
                **info,
                "token": "ADMIN",
                "status": "ONLINE",
                "trust_score": 100.0,
                "role": "admin",
                "last_seen": time.time(),
                "last_active_human": time.strftime('%H:%M:%S', time.localtime())
            }
            logger.info(f"Admin node registered: {info['node_id']}")
    except Exception as e:
        logger.error(f"Admin self-registration failed: {e}")

    # Warm up models
    try:
        from backend.services.phishing_service import analyze_phishing
        from backend.services.anomaly_service import analyze_anomaly
        analyze_phishing("warm-up")
        analyze_anomaly([500, 10, 0.4, 60, 0])
        logger.info("AI Models synchronized and ready.")
    except Exception as e:
        logger.error(f"Model warm-up failed: {e}")

    yield  # Application runs here


# ── App Initialization ────────────────────────────────────────────────────────
app = FastAPI(
    title=SYSTEM_NAME,
    version=SYSTEM_VERSION,
    description="TrustCore Sentinel™ AI-powered autonomous cyber defense system.",
    docs_url="/docs",
    lifespan=lifespan,
)

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    # Log the full error to stdout for debugging
    print(f"VALIDATION ERROR: {exc.errors()}")
    
    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "detail": "Invalid Input: Check your request body parameters",
            "message": str(exc)
        },
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ────────────────────────────────────────────────────────────────────
app.include_router(analyze_router, tags=["Analysis"])
app.include_router(simulate_router, prefix="/simulate", tags=["Simulation"])
app.include_router(status_router, tags=["System Status"])
app.include_router(system_router, prefix="/system", tags=["Real System Security"])

# ── Static Frontend ───────────────────────────────────────────────────────────
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend"))

if os.path.isdir(FRONTEND_DIR):
    app.mount("/css", StaticFiles(directory=os.path.join(FRONTEND_DIR, "css")), name="css")
    app.mount("/js", StaticFiles(directory=os.path.join(FRONTEND_DIR, "js")), name="js")
    app.mount("/sound_effects", StaticFiles(directory=os.path.join(FRONTEND_DIR, "sound_effects")), name="sound")

    @app.get("/", include_in_schema=False)
    async def serve_index():
        index_path = os.path.join(FRONTEND_DIR, "index.html")
        return FileResponse(index_path)
else:
    @app.get("/", include_in_schema=False)
    async def root():
        return {"message": f"{SYSTEM_NAME} v{SYSTEM_VERSION} — API is running. Visit /docs"}

@app.get("/health")
def health():
    return {"status": "ok", "version": SYSTEM_VERSION}

@app.get("/metrics")
def get_metrics():
    """Return performance metrics (placeholder for stabilized version)."""
    return {
        "accuracy": 0.985,
        "latency_ms": 12.4,
        "threats_blocked": 142,
        "system_health": "OPTIMAL"
    }

if __name__ == "__main__":
    port = find_available_port(5050)
    logger.info(f"Starting {SYSTEM_NAME} on port {port}...")
    uvicorn.run(app, host="127.0.0.1", port=port)
