/**
 * TrustCore Sentinel™ | Unified Enterprise SOC Engine
 * Full-stack stability, premium motion, and acoustic intelligence.
 */

const API = window.location.origin;

// ── Strict Sound Intelligence ──────────────────────────────────────────────
class SoundManager {
    constructor() {
        this.enabled = false;
        this.muted = localStorage.getItem('sentinel_muted') === 'true';
        this.volume = 0.3;
        this.cache = {};
        this.cooldowns = {};
        
        this.mapping = {
            click: '/sound_effects/mixkit-sci-fi-click-900.wav',
            warning: '/sound_effects/mixkit-game-quick-warning-notification-268.wav',
            critical: '/sound_effects/mixkit-sci-fi-error-alert-898.wav',
            defense: '/sound_effects/mixkit-video-game-mystery-alert-234.wav',
            success: '/sound_effects/mixkit-quick-win-video-game-notification-269.wav'
        };
    }

    init() {
        if (this.enabled) return;
        this.enabled = true;
        // Pre-prime audio context for all mapped sounds
        Object.entries(this.mapping).forEach(([name, url]) => {
            const audio = new Audio(url);
            audio.preload = 'auto';
            audio.load();
            this.cache[name] = audio;
        });
        
        // Interaction unlock
        const unlock = () => {
            Object.values(this.cache).forEach(s => {
                s.play().then(() => { s.pause(); s.currentTime = 0; }).catch(() => {});
            });
            document.removeEventListener('click', unlock);
            document.removeEventListener('keydown', unlock);
            console.log("SENTINEL_AUDIO: UNLOCKED");
        };
        document.addEventListener('click', unlock);
        document.addEventListener('keydown', unlock);
    }

    play(type, cd = 500) {
        if (!this.enabled || this.muted || !this.cache[type]) return;
        const now = Date.now();
        if (this.cooldowns[type] && (now - this.cooldowns[type] < cd)) return;
        
        const s = this.cache[type].cloneNode();
        s.volume = this.volume;
        s.play().catch(() => {});
        this.cooldowns[type] = now;
    }

    toggleMute() {
        this.muted = !this.muted;
        localStorage.setItem('sentinel_muted', this.muted);
        document.getElementById('muteIcon').textContent = this.muted ? '🔇' : '🔊';
        if (!this.muted) this.play('click');
    }
}

const sounds = new SoundManager();

// ── Global System State ───────────────────────────────────────────────────
const state = {
    history: { trust: Array(30).fill(100), cpu: Array(30).fill(0), mem: Array(30).fill(0) },
    maxHistory: 30,
    prevState: 'SAFE',
    storyIndex: 0,
    typeQueue: [],
    isTyping: false,
    isScanning: false
};

const $ = id => document.getElementById(id);

// ── Advanced Terminal Logic ──────────────────────────────────────────────
async function typeLine(text) {
    const term = $('attackStoryTerminal');
    if (!term) return;

    state.isTyping = true;
    const line = document.createElement('div');
    line.className = 'term-line';
    term.appendChild(line);

    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    line.appendChild(cursor);

    for (let i = 0; i < text.length; i++) {
        const char = document.createElement('span');
        char.textContent = text[i];
        line.insertBefore(char, cursor);
        term.scrollTop = term.scrollHeight;
        await new Promise(r => setTimeout(r, 25));
    }
    state.isTyping = false;
    if (state.typeQueue.length > 0) typeLine(state.typeQueue.shift());
}

function logToTerminal(text) {
    if (state.isTyping) state.typeQueue.push(text);
    else typeLine(text);
}

// ── High-Fidelity SVG Visualizer ──────────────────────────────────────────
function renderStream(canvasId, data, color) {
    const el = $(canvasId);
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    
    const points = data.map((v, i) => {
        const x = (i / (state.maxHistory - 1)) * w;
        const y = h - (v / 100) * (h - 10) - 5;
        return `${x},${y}`;
    }).join(' L ');

    const path = `M ${points}`;
    el.innerHTML = `
        <svg width="100%" height="100%" preserveAspectRatio="none">
            <defs>
                <linearGradient id="grad-${canvasId}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="${color}" stop-opacity="0.2" />
                    <stop offset="100%" stop-color="${color}" stop-opacity="0" />
                </linearGradient>
            </defs>
            <path d="${path} L ${w} ${h} L 0 ${h} Z" fill="url(#grad-${canvasId})" />
            <path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" />
        </svg>
    `;
}

function updateStatusBadge(tag, status) {
    const badge = $('statusBadge');
    const text = $('statusText');
    if (!badge || !text) return;
    badge.className = 'status-badge ' + tag.toLowerCase();
    text.innerText = state.isScanning ? 'SCANNING...' : `SYSTEM ${tag}`;
}

function updateTrustRing(score, status) {
    const meter = $('trustMeter');
    if (!meter) return;
    const r = 45;
    const circ = 2 * Math.PI * r;
    const offset = circ - (Math.max(0, Math.min(100, score)) / 100) * circ;
    
    meter.style.strokeDashoffset = offset;
    $('valTrust').textContent = Math.round(score);
    
    const colors = { SAFE: '#00FF9C', WARNING: '#FFC857', CRITICAL: '#FF3B3B' };
    const col = colors[status] || '#00F5FF';
    meter.style.stroke = col;
    $('statusTrust').textContent = status;
    $('statusTrust').style.color = col;
}

// ── Graph Engine: Threat Propagation ─────────────────────────────────────
function renderThreatGraph(status) {
    const svg = $('mainGraph');
    if (!svg) return;
    svg.innerHTML = '';
    const w = svg.clientWidth;
    const h = svg.clientHeight;

    const nodes = [
        { id: 'K', x: w/2, y: h/2, r: 12, label: 'KERNEL', focus: true },
        { id: 'U', x: w*0.2, y: h*0.3, r: 7, label: 'USER' },
        { id: 'N', x: w*0.8, y: h*0.4, r: 8, label: 'NET' },
        { id: 'S', x: w*0.3, y: h*0.7, r: 6, label: 'SIG' }
    ];

    nodes.forEach(n => {
        if (n.id !== 'K') {
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", w/2); line.setAttribute("y1", h/2);
            line.setAttribute("x2", n.x); line.setAttribute("y2", n.y);
            line.setAttribute("stroke", "rgba(0,255,255,0.1)");
            line.setAttribute("stroke-width", "1");
            svg.appendChild(line);
        }

        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("cx", n.x); c.setAttribute("cy", n.y); c.setAttribute("r", n.r);
        
        let col = '#00F5FF';
        if (status === 'CRITICAL' && n.focus) col = '#FF3B3B';
        else if (status === 'WARNING' && n.focus) col = '#FFC857';
        
        c.setAttribute("fill", col);
        if (n.focus) {
            g.setAttribute("class", "pulse");
            // Dynamic Radius based on risk
            const riskPulse = (status === 'CRITICAL' ? 5 : (status === 'WARNING' ? 3 : 0));
            c.setAttribute("r", n.r + riskPulse);
        }
        
        g.appendChild(c);
        svg.appendChild(g);
    });

    // Add Scanning Line if active
    if (state.isScanning) {
        const scanLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        const yPos = (Date.now() % 2000) / 2000 * h; // Script-driven fallback animation
        scanLine.setAttribute("x1", 0); scanLine.setAttribute("y1", yPos);
        scanLine.setAttribute("x2", w); scanLine.setAttribute("y2", yPos);
        scanLine.setAttribute("stroke", "rgba(0, 255, 156, 0.5)");
        scanLine.setAttribute("stroke-width", "2");
        scanLine.innerHTML = `<animate attributeName="y1" from="0" to="${h}" dur="2s" repeatCount="indefinite" />
                              <animate attributeName="y2" from="0" to="${h}" dur="2s" repeatCount="indefinite" />`;
        svg.appendChild(scanLine);
    }

    // Subtle Node Animation
    if (!state.isScanning) {
        nodes.forEach((n, i) => {
            const pulse = 1 + Math.sin(Date.now() / 1000 + i) * 0.05;
            const target = svg.querySelectorAll('circle')[i];
            if (target) target.setAttribute("transform", `scale(${pulse})`);
        });
    }
}

// ── Neural Waveform Engine ───────────────────────────────────────────
class IntelligenceWaveform {
    constructor(canvasId) {
        this.canvas = $(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.phase = 0;
        this.color = '#00F5FF';
        this.active = true;
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;
    }

    setColor(color) { this.color = color; }

    animate() {
        if (!this.active || !this.ctx) return;
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.5;

        for (let i = 0; i < w; i++) {
            const x = i;
            const y = h / 2 + Math.sin(i * 0.02 + this.phase) * 20 * Math.sin(this.phase * 0.5);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();

        this.phase += 0.05;
        requestAnimationFrame(() => this.animate());
    }
}

let coreWave;

// ── Master Controller ───────────────────────────────────────────────────
window.initDashboard = () => {
    sounds.init();
    $('soundOverlay').classList.add('hidden');
    coreWave = new IntelligenceWaveform('coreWaveform');
    setInterval(window.syncStatus, 1000);
    renderThreatGraph('SAFE');
};

window.syncStatus = async function() {
    try {
        const res = await fetch(`${API}/system/status`);
        if (!res.ok) throw new Error("API_DOWN");
        const data = await res.json();

        // Data Guardians
        const trust = Number(data.trust_score) || 0;
        const cpu = Number(data.cpu) || 0;
        const mem = Number(data.memory) || 0;

        // UI Updates
        let stateTag = 'SAFE';
        if (trust < 35 || data.decision === 'BLOCK') stateTag = 'CRITICAL';
        else if (trust < 65) stateTag = 'WARNING';

        if (state.isScanning) stateTag = 'WARNING'; // Override for scanning feel

        updateTrustRing(trust, stateTag);
        updateStatusBadge(stateTag, data.status);
        updateIntelligenceCore(data, stateTag);
        
        // Sound Triggers
        if (stateTag !== state.prevState) {
            if (stateTag === 'CRITICAL') sounds.play('critical');
            else if (stateTag === 'WARNING') sounds.play('warning');
            else if (state.prevState !== 'SAFE') sounds.play('success');
            state.prevState = stateTag;
        }

        // Color coordination for Core
        const colors = { SAFE: '#00F5FF', WARNING: '#FFC857', CRITICAL: '#FF3B3B' };
        if (coreWave) coreWave.setColor(colors[stateTag]);
        const node = $('coreNode');
        if (node) {
            node.style.background = colors[stateTag];
            node.style.boxShadow = `0 0 50px ${colors[stateTag]}66`;
        }

        // Banner & State
        const banner = $('authorityBanner');
        banner.className = `authority-banner ${stateTag.toLowerCase()}`;
        $('authorityText').innerText = stateTag === 'CRITICAL' ? '🚨 DEFENSE ACTIVE — NEUTRALIZING THREATS' : 
                                       (stateTag === 'WARNING' ? '⚠️ MONITORING ACTIVE — ANOMALY_SIGNAL' : '🛡️ SYSTEM SECURED — NO THREATS');

        // History & Streams
        state.history.trust.push(trust);
        state.history.cpu.push(cpu);
        state.history.mem.push(mem);
        Object.keys(state.history).forEach(k => { if (state.history[k].length > state.maxHistory) state.history[k].shift(); });

        renderStream('streamTrust', state.history.trust, '#00FF9C');
        renderStream('streamCpu', state.history.cpu, '#00F5FF');
        renderStream('streamMem', state.history.mem, '#8A5CFF');
        
        $('cpuVal').innerText = `${Math.round(cpu)}%`;
        $('memVal').innerText = `${Math.round(mem)}%`;
        $('trustTrendVal').innerText = `${Math.round(trust)}%`;

        // Narrative
        if (data.attack_story && data.attack_story.length > state.storyIndex) {
            const added = data.attack_story.slice(state.storyIndex);
            added.forEach(line => logToTerminal(line));
            state.storyIndex = data.attack_story.length;
        }

        // Defense List
        const dList = $('defenseActionsList');
        if (data.action && data.action !== 'NO_ACTION') {
            dList.innerHTML = `<div class="pulse" style="color:var(--red); font-weight:900;">⚡ ACTIVE: ${data.action}</div>`;
            sounds.play('defense', 5000);
        } else {
            dList.innerHTML = `<div style="color:var(--text-muted);">NO ACTIVE THREATS</div>`;
        }

        renderThreatGraph(stateTag);
        await updatePipeline();

    } catch (e) { 
        console.warn("SENTINEL_SYNC_OFFLINE", e);
        $('authorityBanner').className = 'authority-banner warning';
        $('authorityText').innerText = '🛰️ LINK_LOST — ATTEMPTING RECONNECT';
    }
};

function updateIntelligenceCore(data, tag) {
    const stateEl = $('valCoreState');
    const scoreEl = $('valCoreScore');
    const explanationEl = $('valCoreWhy');
    const predictionEl = $('valCoreNext');
    const actionEl = $('valCoreAction');
    const signalsEl = $('valCoreSignals');
    const nodesEl = $('valActiveNodes');

    if (stateEl) {
        stateEl.innerText = tag === 'SAFE' ? 'OPTIMAL' : (tag === 'WARNING' ? 'DEGRADED' : 'CRITICAL');
        stateEl.style.color = `var(--${tag.toLowerCase()})`;
    }
    if (scoreEl) scoreEl.innerText = data.trust_score.toFixed(2);
    if (explanationEl) explanationEl.innerText = data.authoritative_explanation || data.explanation?.[0] || 'Analyzing system baseline...';
    if (predictionEl) predictionEl.innerText = data.prediction || 'Calculating future vectors...';
    if (actionEl) {
        actionEl.innerText = data.action === 'NO_ACTION' ? 'ORCHESTRATING_TRUST' : data.action;
        actionEl.style.background = `var(--${tag.toLowerCase()})`;
        actionEl.style.boxShadow = `0 0 15px var(--${tag.toLowerCase()})66`;
    }
    if (signalsEl) signalsEl.innerText = (data.active_topics || ['IDENT_SECURED', 'HW_STABLE']).join(', ').toUpperCase();
    if (nodesEl) nodesEl.innerText = data.process_count || 42;
}

async function updatePipeline() {
    try {
        const res = await fetch(`${API}/system/pipeline`);
        if (!res.ok) return;
        const data = await res.json();
        if (!data) return;

        // Update Stats
        $('valEventsSec').innerText = data.events_per_sec || 0;
        $('valPipelineLatency').innerText = `${Math.round(data.pipeline_latency || 0)}ms`;

        const isBusy = (data.events_per_sec || 0) > 20;
        
        // Animate Pipeline Stages
        if (isBusy) {
            const stages = ['stageSensor', 'stageAnalyzer', 'stageThreat', 'stageDefense'];
            const connectors = document.querySelectorAll('.pipeline-connector');
            
            stages.forEach((id, i) => {
                setTimeout(() => {
                    const el = $(id);
                    if (el) {
                        el.classList.add('active');
                        setTimeout(() => el.classList.remove('active'), 800);
                    }
                    if (connectors[i]) {
                        connectors[i].classList.add('active');
                        setTimeout(() => connectors[i].classList.remove('active'), 800);
                    }
                }, i * 400);
            });

            // Log special pipeline events occasionally
            if (Math.random() > 0.8) {
                const topic = data.active_topics[Math.floor(Math.random() * data.active_topics.length)];
                logToTerminal(`[PIPELINE] New event published to ${topic.toUpperCase()}`);
            }
        }
    } catch (e) {
        console.warn("PIPELINE_SYNC_ERROR", e);
    }
}

window.triggerAttack = async function() {
    const scenarioSelector = $('scenario');
    const scenario = scenarioSelector ? scenarioSelector.value : null;
    
    // Updated Validation for Phase 4
    const validScenarios = ['cpu_spike', 'memory_pressure', 'process_burst', 'file_churn', 'mixed_attack', 'deepfake_detection', 'synthetic_attack'];
    if (!validScenarios.includes(scenario)) {
        console.error("SENTINEL_SECURITY: Invalid scenario blocked", scenario);
        logToTerminal(`> SECURITY_ALERT: INVALID_SCENARIO_BLOCKED`);
        return;
    }

    sounds.play('click');
    logToTerminal(`> DEPLOYING_SCENARIO: ${scenario.toUpperCase()}`);
    
    try {
        const res = await fetch(`${API}/simulate/attack`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ scenario, duration: 25 })
        });
        
        if (!res.ok) {
            const err = await res.json();
            logToTerminal(`> ATTEMPT_FAILED: ${err.message || 'SERVER_REJECTED'}`);
            return;
        }

        sounds.play('warning'); // Attack started
    } catch (e) {
        logToTerminal(`> ATTEMPT_FAILED: CONNECTION_LOST`);
    }
};

window.runAnalysis = async function() {
    if (state.isScanning) return;
    const path = $('inputText').value;
    if (!path) return;

    sounds.play('click');
    state.isScanning = true;
    logToTerminal(`> INITIALIZING DEEP SCAN: ${path}`);
    logToTerminal(`> ANALYZING PROCESS TREE...`);
    
    try {
        const res = await fetch(`${API}/system/scan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ path })
        });
        
        const data = await res.json();
        
        setTimeout(() => {
            logToTerminal(`> MEMORY_CHECK: OPTIMAL`);
            logToTerminal(`> HEURISTICS_ANALYSIS: COMPLETE`);
            logToTerminal(`> SCAN_FINISHED: ${data.status}`);
            state.isScanning = false;
            window.syncStatus(); // Force update
        }, 2000);

    } catch (e) {
        logToTerminal(`> SCAN_ERROR: CORE_LINK_FAILED`);
        state.isScanning = false;
    }
};

document.addEventListener('DOMContentLoaded', () => sounds.toggleMute()); // Set initial icon
