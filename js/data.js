/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Mock Data Store
   All simulated colony telemetry, identities, and threat intelligence.
   ═══════════════════════════════════════════════════════════════════════════ */

const ARES7 = {

  /* ── Colony Modules ─────────────────────────────────────────────────── */
  modules: [
    {
      id: 'energy-core',
      name: 'Energy Core',
      status: 'nominal',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
      description: 'Level 0 Physical Variables & Power Converters',
      metricLabel: 'LOAD',
      metricValue: '87.3%',
      details: {
        subsystems: ['Fusion Reactor α', 'Solar Array Grid', 'Backup RTG Units', 'Power Distribution Bus'],
        firmware: 'v12.4.1 — Verified',
        lastAudit: 'SOL 2846 19:00 UTC',
        openPorts: 2,
        patchLevel: 'Current',
        networkZone: 'Level 0 — OT Safety',
        encryptionStatus: 'AES-256-GCM Active',
        uptime: '847 days',
      },
    },
    {
      id: 'life-support',
      name: 'Life Support',
      status: 'nominal',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>`,
      description: 'Pressure Sensors & Actuator Control',
      metricLabel: 'O₂ SAT',
      metricValue: '21.4%',
      details: {
        subsystems: ['Atmospheric Processor', 'Pressure Regulation', 'Water Recycler', 'Thermal Management'],
        firmware: 'v8.2.0 — ⚠ Integrity Alert',
        lastAudit: 'SOL 2847 08:00 UTC',
        openPorts: 3,
        patchLevel: 'Current',
        networkZone: 'Level 1 — OT Control',
        encryptionStatus: 'AES-256-GCM Active',
        uptime: '847 days',
      },
    },
    {
      id: 'commlink',
      name: 'CommLink',
      status: 'alert',
      statusLabel: 'ALERT (Jamming)',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0"/></svg>`,
      description: 'Antennas, Decoders & Spectral Security',
      metricLabel: 'SNR',
      metricValue: '-12 dB',
      details: {
        subsystems: ['Deep Space Antenna Array', 'UHF Relay Nodes', 'ISM Band Transceiver', 'Spectral Analyzer'],
        firmware: 'v6.1.3 — Verified',
        lastAudit: 'SOL 2847 12:00 UTC',
        openPorts: 5,
        patchLevel: '1 update pending',
        networkZone: 'Level 2 — IT DMZ',
        encryptionStatus: 'MAC/AES-GCM — Errors Detected',
        uptime: '312 days',
        alertInfo: 'Broadband noise injection detected on 2.4 GHz ISM band. Source triangulated to external hull Sector 7-G.',
      },
    },
    {
      id: 'research-lab',
      name: 'Research Lab',
      status: 'isolated',
      statusLabel: 'ISOLATED',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`,
      description: 'L4 Corporate Infrastructure & Databases',
      metricLabel: 'INTEGRITY',
      metricValue: 'BREACH',
      details: {
        subsystems: ['Specimen Database', 'Genome Sequencer', 'AI Compute Cluster', 'Data Vault'],
        firmware: 'v14.0.2 — Compromised',
        lastAudit: 'SOL 2847 14:30 UTC',
        openPorts: 0,
        patchLevel: 'Frozen — Quarantine',
        networkZone: 'Level 4 — Corporate (ISOLATED)',
        encryptionStatus: 'Keys Rotated — Emergency',
        uptime: 'N/A — Module Isolated',
        alertInfo: 'Unauthorized lateral movement detected from VLAN. East-West traffic blocked at iDMZ L3.5. All database access revoked. Forensic image captured.',
      },
    },
    {
      id: 'access-hub',
      name: 'Access Hub',
      status: 'nominal',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`,
      description: 'Federated Identity & NGFW Control',
      metricLabel: 'SESSIONS',
      metricValue: '1,247',
      details: {
        subsystems: ['SAML/OIDC IdP', 'FIDO2 MFA Gateway', 'NGFW Cluster', 'PAM Vault'],
        firmware: 'v9.8.1 — Verified',
        lastAudit: 'SOL 2847 06:00 UTC',
        openPorts: 4,
        patchLevel: 'Current',
        networkZone: 'Level 3 — IT Perimeter',
        encryptionStatus: 'TLS 1.3 / mTLS Active',
        uptime: '524 days',
      },
    },
    {
      id: 'logistics-bay',
      name: 'Logistics Bay',
      status: 'nominal',
      icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
      description: 'Robotics Fleet & Fortified iDMZ',
      metricLabel: 'BOTS',
      metricValue: '34 / 36',
      details: {
        subsystems: ['Cargo Drones', 'Assembly Arms', 'Transport Rails', 'Inventory AI'],
        firmware: 'v5.3.0 — Verified',
        lastAudit: 'SOL 2847 10:00 UTC',
        openPorts: 3,
        patchLevel: 'Current',
        networkZone: 'Level 2 — OT / IT Boundary (iDMZ)',
        encryptionStatus: 'SPIFFE mTLS Mesh Active',
        uptime: '193 days',
      },
    },
  ],


  /* ── IAM Log Seed Data ──────────────────────────────────────────────── */
  logSeed: [
    {
      ts: '2847.14:32:07',
      identity: { name: 'SVC-ENG-047', role: 'Service Account' },
      module: 'Energy Core',
      risk: { text: 'Phishing-resistant local MFA failure', detail: 'FIDO2 key not presented within timeout', severity: 'critical' },
      verdict: 'DENIED',
    },
    {
      ts: '2847.14:31:42',
      identity: { name: 'DR.YASHIDA', role: 'Research Personnel' },
      module: 'Research Lab',
      risk: { text: 'Event 4625 — Impossible Travel', detail: 'Geo-anomaly: Auth from Sector 9 + Sector 2 within 14s', severity: 'warning' },
      verdict: 'BLOCKED',
    },
    {
      ts: '2847.14:31:18',
      identity: { name: 'CPL.REEVES', role: 'Security Officer' },
      module: 'Access Hub',
      risk: { text: 'Standard biometric + TOTP verified', detail: 'Risk score: 0.12 — within baseline', severity: 'ok' },
      verdict: 'GRANTED',
    },
    {
      ts: '2847.14:30:55',
      identity: { name: 'BOT-LG-019', role: 'Autonomous Unit' },
      module: 'Logistics Bay',
      risk: { text: 'mTLS certificate valid — SPIFFE ID match', detail: 'Workload identity verified via mesh', severity: 'ok' },
      verdict: 'GRANTED',
    },
    {
      ts: '2847.14:30:22',
      identity: { name: 'UNKNOWN', role: 'Unregistered MAC' },
      module: 'CommLink',
      risk: { text: '802.1X RADIUS reject — no certificate', detail: 'Device not enrolled in colony PKI', severity: 'critical' },
      verdict: 'QUARANTINED',
    },
    {
      ts: '2847.14:29:58',
      identity: { name: 'ENG.ORTIZ', role: 'Maintenance Crew' },
      module: 'Life Support',
      risk: { text: 'Elevated privilege request — JIT approval pending', detail: 'PAM escalation to PLC admin role', severity: 'warning' },
      verdict: 'PENDING',
    },
    {
      ts: '2847.14:29:31',
      identity: { name: 'ADM.VASQUEZ', role: 'Commander' },
      module: 'All Modules',
      risk: { text: 'Ω-5 clearance — full chain validated', detail: 'Hardware token + retinal + voice print', severity: 'ok' },
      verdict: 'GRANTED',
    },
  ],


  /* ── Random log generators ──────────────────────────────────────────── */
  randomIdentities: [
    { name: 'SGT.BROOKS', role: 'Guard' },
    { name: 'DR.TANAKA', role: 'Scientist' },
    { name: 'SVC-MON-003', role: 'Monitor Daemon' },
    { name: 'LT.CHEN', role: 'Pilot' },
    { name: 'BOT-MX-042', role: 'Maintenance Bot' },
    { name: 'CPL.NKOMO', role: 'Comms Specialist' },
    { name: 'DR.PETROV', role: 'Medical Officer' },
    { name: 'SVC-LOG-012', role: 'Logistics Service' },
  ],

  randomModules: ['Energy Core', 'Life Support', 'CommLink', 'Research Lab', 'Access Hub', 'Logistics Bay'],

  randomRisks: [
    { text: 'Standard badge + biometric verified', detail: 'Risk score: 0.08', severity: 'ok', verdict: 'GRANTED' },
    { text: 'Session token expired — re-auth required', detail: 'Adaptive policy triggered', severity: 'warning', verdict: 'PENDING' },
    { text: 'Credential stuffing pattern detected', detail: 'UEBA anomaly score: 0.94', severity: 'critical', verdict: 'BLOCKED' },
    { text: 'mTLS mutual auth — certificate chain valid', detail: 'Zero Trust policy: PASS', severity: 'ok', verdict: 'GRANTED' },
    { text: 'Role boundary violation attempt', detail: 'Requested scope exceeds clearance level', severity: 'critical', verdict: 'DENIED' },
    { text: 'Step-up MFA completed successfully', detail: 'TOTP + retinal match', severity: 'ok', verdict: 'GRANTED' },
    { text: 'Behavioral drift flagged by UEBA', detail: 'Unusual access time + target deviation', severity: 'warning', verdict: 'PENDING' },
  ],


  /* ── Threat Feed Entries ────────────────────────────────────────────── */
  threats: [
    {
      id: 'thr-001',
      severity: 'critical',
      title: 'CRYPTO FAILURE',
      time: '14:32:07',
      summary: 'Progressive <strong>MAC/AES-GCM Authentication error</strong> on CommLink subsystem. Cipher integrity checks failing at increasing rate — potential cryptographic oracle attack.',
      mitre: 'T1557',
      module: 'CommLink',
      details: 'The CommLink radio subsystem reports a progressive increase in MAC authentication failures during AES-GCM decryption. Failure rate has increased from 0.02% to 4.7% over the past 45 minutes. This pattern is consistent with a Padding Oracle or chosen-ciphertext attack. Recommendation: rotate session keys and switch to ChaCha20-Poly1305 fallback cipher suite.',
      actions: ['Rotate Session Keys', 'Switch Cipher Suite', 'Isolate Subsystem'],
    },
    {
      id: 'thr-002',
      severity: 'critical',
      title: 'LATERAL MOVEMENT',
      time: '14:31:44',
      summary: 'Anomalous <strong>East-West traffic blocked</strong> attempting to cross the Level 3.5 iDMZ conduit. Source: Research Lab quarantine zone → Logistics Bay OT network.',
      mitre: 'T1021',
      module: 'iDMZ Conduit',
      details: 'Microsegmentation firewall intercepted 2,847 unauthorized packets originating from the quarantined Research Lab VLAN (10.7.4.0/24) targeting Logistics Bay OT endpoints (10.2.1.0/24). Traffic pattern matches SMB lateral movement (port 445). All packets were dropped by iDMZ L3.5 conduit rules.',
      actions: ['View Packet Capture', 'Harden iDMZ Rules', 'File Incident Report'],
    },
    {
      id: 'thr-003',
      severity: 'critical',
      title: 'FIRMWARE TAMPER',
      time: '14:30:11',
      summary: '<strong>Event ID 366 — Configuration Modified.</strong> Firmware alteration detected on Life Support PLC (Schneider M580). Hash mismatch vs golden image. Rollback initiated.',
      mitre: 'T0839',
      module: 'Life Support',
      details: 'Integrity monitoring detected firmware SHA-256 hash mismatch on Life Support PLC (Schneider M580, node LS-PLC-003). Expected: 9a3f...c7e2. Found: 4b1d...8f9a. Automatic rollback to golden image initiated. Physical inspection of the PLC recommended within 2 hours.',
      actions: ['Verify Rollback', 'Physical Inspection', 'Forensic Snapshot'],
    },
    {
      id: 'thr-004',
      severity: 'high',
      title: 'RECON ACTIVITY',
      time: '14:28:33',
      summary: 'Sequential port scanning detected from compromised Research Lab VLAN. <strong>847 SYN packets</strong> to Logistics Bay OT endpoints within 12s.',
      mitre: 'T1046',
      module: 'Network',
      details: 'IDS signature match: SYN-flood reconnaissance pattern originating from 10.7.4.112 (Research Lab VLAN). 847 SYN packets sent to ports 502 (Modbus), 102 (S7comm), 44818 (EtherNet/IP) on Logistics Bay OT endpoints. All connection attempts were RST by microsegmentation policy.',
      actions: ['Block Source IP', 'Update IDS Rules', 'Trace Origin'],
    },
    {
      id: 'thr-005',
      severity: 'warning',
      title: 'SIGNAL ANOMALY',
      time: '14:26:19',
      summary: 'Broadband noise injection on 2.4 GHz ISM band exceeding <strong>-40 dBm</strong> threshold. Potential jamming source triangulated to external hull Sector 7-G.',
      mitre: 'T0803',
      module: 'CommLink',
      details: 'Spectral analyzer detected sustained broadband interference in the 2.4 GHz ISM band. Noise floor elevated from baseline -65 dBm to -28 dBm peak. Triangulation places the source at external hull Sector 7-G, bearing 247°. Recommend dispatching EVA team for physical inspection.',
      actions: ['Dispatch EVA Team', 'Enable Freq Hopping', 'Increase Tx Power'],
    },
  ],


  /* ── Chart Data ─────────────────────────────────────────────────────── */
  charts: {
    volumetry: {
      labels: ['00:00','02:00','04:00','06:00','08:00','10:00','12:00','14:00','16:00','18:00','20:00','22:00'],
      allowed: [1240, 980, 870, 1120, 2340, 3100, 3400, 3650, 3200, 2800, 1900, 1450],
      blocked: [45, 32, 28, 67, 120, 180, 210, 340, 290, 150, 88, 62],
    },

    noiseFloor: {
      generate() {
        const labels = [];
        const data = [];
        const threshold = [];
        for (let i = 0; i <= 60; i += 2) {
          labels.push(`-${60 - i}m`);
          threshold.push(-40);
          let val = -65 + (Math.random() * 6 - 3);
          if (i >= 38 && i <= 52) {
            const peakOffset = Math.abs(i - 46);
            val = -28 + peakOffset * 1.8 + (Math.random() * 3 - 1.5);
          } else if (i >= 30 && i < 38) {
            val = -58 + (Math.random() * 4 - 2);
          }
          data.push(parseFloat(val.toFixed(1)));
        }
        return { labels, data, threshold };
      },
    },
  },
};
