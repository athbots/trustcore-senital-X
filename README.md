<p align="center">
  <img src="docs/assets/hero_banner.png" alt="TrustCore Sentinel-X Banner" width="100%" style="border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.3);" />
</p>

# 🛡️ TrustCore Sentinel™ X

<p align="center">
  <a href="https://github.com/athbots/trustcore-sentinel-x/blob/main/LICENSE"><img src="https://img.shields.io/github/license/athbots/trustcore-sentinel-x?style=for-the-badge&color=blue" alt="License"></a>
  <a href="https://github.com/athbots/trustcore-sentinel-x/actions"><img src="https://img.shields.io/github/actions/workflow/status/athbots/trustcore-sentinel-x/ci.yml?style=for-the-badge&color=success" alt="Build Status"></a>
  <a href="https://python.org"><img src="https://img.shields.io/badge/python-3.12-blue.svg?style=for-the-badge&logo=python&logoColor=white" alt="Python Version"></a>
  <a href="https://fastapi.tiangolo.com/"><img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi" alt="FastAPI"></a>
</p>

> **Enterprise AI Trust Infrastructure & Endpoint Intelligence**
> 
> *TrustCore Sentinel™ X is a production-grade, 100% data-driven cybersecurity platform designed for high-fidelity endpoint monitoring, stateful anomaly detection, and autonomous trust evaluation.*

---

## 🚀 Quick Start (Production Boot)

Transform your machine into a monitored asset in under 30 seconds via the native CLI Orchestrator.

### Windows (Automated)
```powershell
.\run.bat
```
*The script will automatically verify python paths, install dependencies, and launch the kernel on Port 5050.*

### Manual Execution (Cross-Platform)
```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Start the TrustCore Management CLI
python cli.py run
```

Then securely access the Intelligence Dashboard visually at:
**[http://127.0.0.1:5050](http://127.0.0.1:5050)**

---

## 🏛️ System Architecture

### 🧠 Stateful Anomaly Engine
Uses a rolling telemetry window and high-frequency kernel observation to detect sudden architectural spikes in CPU, RAM, and Process entropy.

### ⚖️ Technical Trust Fabric
Enforces a 4-tier decision model mapping physical signals to authoritative security states:
- **`ALLOW (>75)`**: Optimal security posture.
- **`MONITOR (50-75)`**: Preemptive resource observation.
- **`CHALLENGE (25-50)`**: Behavioral verification required.
- **`BLOCK (<25)`**: Infrastructure breach mitigation autonomously triggered.

### ⚔️ Built-in Attack Simulator
Want to test the defenses safely? The built-in simulator triggers controlled, non-destructive telemetry anomalies mimicking Mitre Attack frameworks. Run:
```bash
python cli.py simulate
```

---

## 🛠️ Advanced Deployments

### Cloud Backend (Supabase / Container)
The core analytics engine can be deployed structurally independent of the client endpoint:
```yaml
# Use the included Docker implementation
docker compose up --build -d
```

---

## 📂 Infrastructure Map

| Directory / File | Core Responsibility |
| --- | --- |
| 📁 `backend/` | High-concurrency FastAPI kernel and Machine Learning intelligence logic. |
| 📁 `frontend/` | Real-time SOC dashboard (HTML5 / CSS3 / Vanilla JS). Extremely low latency. |
| 📁 `tests/` | QA & ML Verification Suites. Run via `python cli.py test`. |
| 📜 `cli.py` | The cross-platform orchestrator for Server, Simulations, and Diagnostics. |
| 📜 `run.bat` | One-click Windows deployment bootstrap script. |

---

## 👨‍💻 Author
**Anirudh Tyagi**  
*Principal Systems Engineer | AI Trust Infrastructure Architect*
