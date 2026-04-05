from fastapi import APIRouter, HTTPException, Query
from backend.core.scanner import SystemScanner
from backend.core.heuristics import HeuristicsEngine
from backend.core.process_monitor import ProcessMonitor
from backend.core.quarantine import QuarantineManager
from backend.core.trust_engine import TrustEngine
from backend.core.anomaly_engine import AnomalyEngine
from backend.core.attack_simulator import AttackSimulator
from backend.core.threat_intel import ThreatIntelligence
from backend.core.node_simulator import NodeSimulator
from backend.core.event_pipeline import EventPipeline
from backend.core.event_bus import event_bus
from backend.core.node_registry import node_registry
from backend.schemas.system import StandardizedResponse, NodeRegistrationRequest, ScanRequest
from backend.api.utils import get_safe_response, standardize_response
from backend.infra.config import SENTINEL_ROLE
from backend.core.node_info import get_node_id, get_local_info
from typing import List, Dict, Any, Optional
import os
import psutil
import time

router = APIRouter()

# --- Lazy Initialization Cache ---
_CORES = {}

def get_cores():
    if not _CORES:
        _CORES['heuristics'] = HeuristicsEngine()
        _CORES['proc_monitor'] = ProcessMonitor()
        _CORES['quarantine_mgr'] = QuarantineManager()
        _CORES['trust_engine'] = TrustEngine()
        _CORES['anomaly_engine'] = AnomalyEngine()
        _CORES['simulator'] = AttackSimulator()
        _CORES['threat_intel'] = ThreatIntelligence()
        _CORES['pipeline'] = EventPipeline()
        _CORES['node_sim'] = NodeSimulator()
        _CORES['node_registry'] = node_registry
        _CORES['event_bus'] = event_bus
    return _CORES

@router.post("/scan", response_model=StandardizedResponse)
async def run_system_scan(request: ScanRequest):
    """Perform a deep system scan on a target path."""
    try:
        cores = get_cores()
        scanner = SystemScanner(request.path)
        trust_engine = cores['trust_engine']
        proc_monitor = cores['proc_monitor']
        anomaly_engine = cores['anomaly_engine']
        simulator = cores['simulator']

        trust_engine.add_to_timeline(f"SCAN_STARTED: Analyzing {request.path}", level="INFO")
        
        # Perform the actual scan
        scan_results = scanner.scan()
        malicious_count = len([f for f in scan_results if f.get('hash') == "MALICIOUS" or f.get('is_hidden')]) # Simplified malicious detection
        
        # Telemetry for score calculation
        os_metrics = proc_monitor.get_system_metrics()
        cpu = os_metrics.get("cpu_percent", 0.0)
        mem = os_metrics.get("memory_percent", 0.0)
        procs = proc_monitor.get_running_processes()
        suspicious_procs = [p for p in procs if p.get('risk_score', 0) >= 50]
        
        anomaly_data = anomaly_engine.observe(cpu, mem, len(procs))
        sim_status = simulator.get_status()
        
        # Calculate final score with scan results
        score_data = trust_engine.calculate_score(malicious_count, len(suspicious_procs), os_metrics, anomaly_data, sim_status)
        
        trust_engine.add_to_timeline(f"SCAN_COMPLETE: Scanned {len(scan_results)} items. Found {malicious_count} threats.", level="SUCCESS" if malicious_count == 0 else "WARNING")

        return standardize_response({
            **score_data,
            "node_id": get_node_id(),
            "role": SENTINEL_ROLE,
            "cpu": cpu,
            "memory": mem,
            "process_count": len(procs),
            "global_nodes": cores['node_registry'].get_active_nodes(),
            "explanation": score_data.get('explanations', []),
            "status": "SCAN_COMPLETED_SUCCESSFULLY"
        })
    except Exception as e:
        return get_safe_response("/system/scan", e)

@router.post("/register_node")
async def register_node(request: NodeRegistrationRequest):
    """Register or update a sentinel node with token validation."""
    try:
        cores = get_cores()
        registry = cores['node_registry']
        node_id = registry.register_node(request.node_id, request.model_dump())
        return {"status": "success", "node_id": node_id}
    except ValueError as ve:
        raise HTTPException(status_code=403, detail=str(ve))
    except Exception as e:
        return get_safe_response("/register_node", e)

@router.get("/join_token")
async def get_join_token():
    """Retrieve the current active join token for the cluster."""
    try:
        cores = get_cores()
        return {"token": cores['node_registry'].get_join_token()}
    except Exception as e:
        return get_safe_response("/join_token", e)

@router.post("/rotate_token")
async def rotate_token():
    """Generate a new join token (Admin only)."""
    try:
        cores = get_cores()
        new_token = cores['node_registry'].rotate_token()
        return {"status": "success", "token": new_token}
    except Exception as e:
        return get_safe_response("/rotate_token", e)

@router.get("/nodes")
async def get_nodes():
    """Retrieve all active sentinel nodes."""
    try:
        cores = get_cores()
        return cores['node_registry'].get_active_nodes()
    except Exception as e:
        return get_safe_response("/nodes", e)

@router.get("/status", response_model=StandardizedResponse)
async def get_system_status():
    """Consolidated enterprise status endpoint with AI Intelligence."""
    try:
        cores = get_cores()
        proc_monitor = cores['proc_monitor']
        anomaly_engine = cores['anomaly_engine']
        trust_engine = cores['trust_engine']
        threat_intel = cores['threat_intel']
        node_sim = cores['node_sim']
        simulator = cores['simulator']

        os_metrics = proc_monitor.get_system_metrics()
        procs = proc_monitor.get_running_processes()
        
        cpu = os_metrics.get("cpu_percent", 0.0)
        mem = os_metrics.get("memory_percent", 0.0)
        proc_count = len(procs)
        
        # 1. Threat Intel Check
        for p in procs:
            if p.get('risk_score', 0) > 60:
                check = threat_intel.check_payload(p.get('name', ''))
                if check['match']:
                    trust_engine.add_to_timeline(f"THREAT INTEL: Flagged signature in {p['name']}")

        # 2. Observe for anomalies
        anomaly_data = anomaly_engine.observe(cpu, mem, proc_count)
        suspicious_procs = [p for p in procs if p.get('risk_score', 0) >= 50]
        
        # 2b. Global Node Simulation
        node_telemetry = node_sim.get_global_telemetry()
        network_status = node_sim.detect_cross_node_anomaly()
        trust_engine.node_status = network_status
        if network_status == "THREAT SPREAD DETECTED":
            trust_engine.add_to_timeline("NETWORK ANOMALY: Threat spread across nodes detected!", level="CRITICAL")
        
        # 3. Simulation Status
        sim_status = simulator.get_status()
        
        # 4. Calculate Trust Score with Enterprise Logic
        score_data = trust_engine.calculate_score(0, len(suspicious_procs), os_metrics, anomaly_data, sim_status)
        
        # 5. Autonomous Defense Execution
        action = score_data.get('action', 'NO_ACTION')
        if action != "NO_ACTION":
            trust_engine.add_to_timeline(f"DEFENSE SYSTEM: Initiating {action}", level="ACTION")
            
        defense_results = trust_engine.defense_engine.execute_mitigation(action, suspicious_procs)
        
        # 6. Global Node Data
        nr = cores['node_registry']
        active_nodes = nr.get_active_nodes()

        # 7. Standardized Response
        return standardize_response({
            **score_data,
            "node_id": get_node_id(),
            "role": SENTINEL_ROLE,
            "cpu": cpu,
            "memory": mem,
            "process_count": proc_count,
            "global_nodes": active_nodes,
            "explanation": score_data.get('explanations', []),
            "status": "ENTERPRISE DEPLOYED" if not score_data.get('defense_mode') else "ACTIVE DEFENSE SYSTEM"
        })
    except Exception as e:
        return get_safe_response("/system/status", e)

@router.get("/processes", response_model=StandardizedResponse)
async def get_processes():
    """Return filtered real-time process risk data and base OS metrics with Enterprise Intel."""
    try:
        cores = get_cores()
        proc_monitor = cores['proc_monitor']
        trust_engine = cores['trust_engine']
        anomaly_engine = cores['anomaly_engine']
        simulator = cores['simulator']

        os_metrics = proc_monitor.get_system_metrics()
        all_procs = proc_monitor.get_running_processes()
        
        cpu = os_metrics.get("cpu_percent", 0.0)
        mem = os_metrics.get("memory_percent", 0.0)
        
        anomaly_data = anomaly_engine.observe(cpu, mem, len(all_procs))
        suspicious = [p for p in all_procs if p.get('risk_score', 0) >= 50]
        
        score_data = trust_engine.calculate_score(0, len(suspicious), os_metrics, anomaly_data, simulator.get_status())
        
        return standardize_response({
            **score_data,
            "cpu": cpu,
            "memory": mem,
            "process_count": len(all_procs),
            "explanation": score_data.get('explanations', []),
            "status": "ENTERPRISE PROCESS ANALYTICS"
        })
    except Exception as e:
        return get_safe_response("/system/processes", e)
@router.get("/pipeline", response_model=StandardizedResponse)
async def get_pipeline_status():
    """Retrieve real-time event pipeline (Kafka simulation) metrics."""
    try:
        cores = get_cores()
        bus = cores['event_bus']
        stats = bus.get_pipeline_stats()
        
        return standardize_response({
            **stats,
            "status": "PIPELINE_ACTIVE" if stats['status'] == 'STREAMING' else "PIPELINE_IDLE"
        })
    except Exception as e:
        return get_safe_response("/system/pipeline", e)
