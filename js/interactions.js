/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Interactions Module
   Handles: slide panel, dropdowns, threat feed expand/filter, module
   actions, notification bell, keyboard shortcuts, etc.
   ═══════════════════════════════════════════════════════════════════════════ */

const Interactions = {

  /* ── State ───────────────────────────────────────────────────────────── */
  _openDropdown: null,
  _threatFilter: 'all',

  init() {
    this._bindModuleCards();
    this._bindSlidePanel();
    this._bindDropdowns();
    this._bindThreatFeed();
    this._bindThreatFilters();
    this._bindActionButtons();
    this._bindNotificationBell();
    this._bindKeyboardShortcuts();
    this._bindPauseButton();
    this._bindRefreshButtons();
    this._bindExportButtons();

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (this._openDropdown && !e.target.closest('.dropdown')) {
        this._closeAllDropdowns();
      }
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     MODULE CARDS → SLIDE PANEL
     ═══════════════════════════════════════════════════════════════════════ */
  _bindModuleCards() {
    document.querySelectorAll('[data-module-id]').forEach(card => {
      card.addEventListener('click', () => {
        const moduleId = card.dataset.moduleId;
        const mod = ARES7.modules.find(m => m.id === moduleId);
        if (mod) this._openModulePanel(mod);
      });
    });
  },

  _bindSlidePanel() {
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('panelClose');

    if (backdrop) backdrop.addEventListener('click', () => this._closePanel());
    if (closeBtn) closeBtn.addEventListener('click', () => this._closePanel());
  },

  _openModulePanel(mod) {
    const panel = document.getElementById('slidePanel');
    const backdrop = document.getElementById('modalBackdrop');
    const content = document.getElementById('panelContent');
    if (!panel || !content) return;

    const statusMap = {
      nominal: { label: 'NOMINAL', pillClass: 'pill-nominal', dotClass: 'dot-green' },
      alert: { label: mod.statusLabel || 'ALERT', pillClass: 'pill-alert', dotClass: 'dot-yellow' },
      isolated: { label: mod.statusLabel || 'ISOLATED', pillClass: 'pill-isolated', dotClass: 'dot-red' },
    };
    const st = statusMap[mod.status] || statusMap.nominal;
    const d = mod.details;

    const alertSection = d.alertInfo ? `
      <div style="background: var(--neon-red-bg); border: 1px solid var(--neon-red-border); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px;">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="dot dot-red"></span>
          <span class="font-display" style="font-size:0.65rem; color:var(--neon-red); font-weight:700; letter-spacing:0.1em;">ACTIVE ALERT</span>
        </div>
        <p class="font-mono" style="font-size:0.72rem; color:var(--text-secondary); line-height:1.6;">${d.alertInfo}</p>
      </div>
    ` : '';

    const actionButtons = mod.status === 'isolated' ? `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
        <button class="btn btn-danger btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'restore')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Restore Connection
        </button>
        <button class="btn btn-ghost btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'forensic')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          Forensic Report
        </button>
      </div>
    ` : mod.status === 'alert' ? `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
        <button class="btn btn-danger btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'isolate')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>
          Isolate Module
        </button>
        <button class="btn btn-primary btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'acknowledge')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          Acknowledge Alert
        </button>
        <button class="btn btn-ghost btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'scan')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          Deep Scan
        </button>
      </div>
    ` : `
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:16px;">
        <button class="btn btn-primary btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'scan')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          Deep Scan
        </button>
        <button class="btn btn-ghost btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'audit')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
          Run Audit
        </button>
        <button class="btn btn-ghost btn-sm" onclick="Interactions._moduleAction('${mod.id}', 'restart')">
          <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          Restart
        </button>
      </div>
    `;

    content.innerHTML = `
      <!-- Module Header -->
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:24px;">
        <div style="display:flex; align-items:center; gap:14px;">
          <div style="width:44px; height:44px; border-radius:var(--radius-md); background:var(--surface-3); border:1px solid var(--border-default); display:flex; align-items:center; justify-content:center; color: ${mod.status === 'nominal' ? 'var(--neon-green)' : mod.status === 'alert' ? 'var(--neon-yellow)' : 'var(--neon-red)'};">
            ${mod.icon}
          </div>
          <div>
            <h3 class="font-display" style="font-size:0.9rem; font-weight:700; color:#fff; letter-spacing:0.1em;">${mod.name}</h3>
            <p class="font-mono" style="font-size:0.6rem; color:var(--text-muted); margin-top:2px;">${mod.description}</p>
          </div>
        </div>
        <span class="status-pill ${st.pillClass}">
          <span class="dot ${st.dotClass}"></span> ${st.label}
        </span>
      </div>

      ${alertSection}

      <!-- Subsystems -->
      <div style="margin-bottom:20px;">
        <h4 class="font-display" style="font-size:0.65rem; color:var(--text-tertiary); letter-spacing:0.15em; margin-bottom:10px;">SUBSYSTEMS</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
          ${d.subsystems.map(s => `
            <div style="display:flex; align-items:center; gap:8px; padding:8px 12px; background:var(--surface-2); border:1px solid var(--border-subtle); border-radius:var(--radius-sm);">
              <span class="dot ${mod.status === 'isolated' ? 'dot-red' : 'dot-green'}" style="width:5px;height:5px;"></span>
              <span class="font-mono" style="font-size:0.68rem; color:var(--text-secondary);">${s}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Details grid -->
      <div style="margin-bottom:20px;">
        <h4 class="font-display" style="font-size:0.65rem; color:var(--text-tertiary); letter-spacing:0.15em; margin-bottom:10px;">SECURITY POSTURE</h4>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1px; background:var(--border-subtle); border-radius:var(--radius-md); overflow:hidden;">
          ${[
            ['Firmware', d.firmware],
            ['Last Audit', d.lastAudit],
            ['Open Ports', d.openPorts],
            ['Patch Level', d.patchLevel],
            ['Network Zone', d.networkZone],
            ['Encryption', d.encryptionStatus],
            ['Uptime', d.uptime],
            [mod.metricLabel, mod.metricValue],
          ].map(([label, value]) => `
            <div style="background:var(--surface-2); padding:10px 14px;">
              <div class="font-mono" style="font-size:0.55rem; color:var(--text-muted); margin-bottom:3px; text-transform:uppercase; letter-spacing:0.08em;">${label}</div>
              <div class="font-mono" style="font-size:0.72rem; color:${
                String(value).includes('⚠') || String(value).includes('Compromised') || String(value).includes('BREACH')
                  ? 'var(--neon-red)'
                  : String(value).includes('Errors') || String(value).includes('pending')
                    ? 'var(--neon-yellow)'
                    : 'var(--text-primary)'
              }; font-weight:500;">${value}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Actions -->
      <div>
        <h4 class="font-display" style="font-size:0.65rem; color:var(--text-tertiary); letter-spacing:0.15em; margin-bottom:4px;">QUICK ACTIONS</h4>
        ${actionButtons}
      </div>
    `;

    // Open panel
    panel.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  _closePanel() {
    const panel = document.getElementById('slidePanel');
    const backdrop = document.getElementById('modalBackdrop');
    if (panel) panel.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  },

  _moduleAction(moduleId, action) {
    const mod = ARES7.modules.find(m => m.id === moduleId);
    const name = mod ? mod.name : moduleId;
    const messages = {
      isolate: [`⚠ ${name} isolation initiated. All network interfaces shutting down...`, 'warning'],
      restore: [`↻ ${name} restore sequence initiated. Verifying integrity checksums...`, 'info'],
      forensic: [`📋 Forensic snapshot captured for ${name}. Report ID: FR-${Date.now().toString(36).toUpperCase()}`, 'success'],
      acknowledge: [`✓ Alert acknowledged for ${name}. SLA timer started (4h response window).`, 'success'],
      scan: [`🔍 Deep scan initiated on ${name}. Estimated time: 45 seconds...`, 'info'],
      audit: [`📋 Security audit queued for ${name}. Audit ID: SA-${Date.now().toString(36).toUpperCase()}`, 'info'],
      restart: [`↻ Graceful restart initiated on ${name}. Services will be briefly unavailable.`, 'warning'],
    };
    const [msg, type] = messages[action] || [`Action "${action}" executed on ${name}`, 'info'];
    Toasts.show(msg, type, 5000);
    this._closePanel();
  },


  /* ═══════════════════════════════════════════════════════════════════════
     DROPDOWN MENUS
     ═══════════════════════════════════════════════════════════════════════ */
  _bindDropdowns() {
    document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const dropdown = trigger.closest('.dropdown');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (!menu) return;

        const isOpen = menu.classList.contains('open');
        this._closeAllDropdowns();

        if (!isOpen) {
          menu.classList.add('open');
          this._openDropdown = menu;
        }
      });
    });

    // Bind dropdown item clicks
    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', () => {
        const action = item.dataset.action;
        if (action) this._handleSystemAction(action);
        this._closeAllDropdowns();
      });
    });
  },

  _closeAllDropdowns() {
    document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
    this._openDropdown = null;
  },

  _handleSystemAction(action) {
    const messages = {
      'lock-all':        ['🔒 All colony modules locked. Commander override required to unlock.', 'warning'],
      'rotate-keys':     ['🔑 Emergency key rotation initiated across all modules...', 'info'],
      'full-scan':       ['🔍 Colony-wide deep scan started. ETA: 12 minutes.', 'info'],
      'export-report':   ['📊 SIEM report exported. File: ARES7_SIEM_SOL2847.pdf', 'success'],
      'silence-alerts':  ['🔇 Non-critical alerts silenced for 30 minutes.', 'warning'],
      'emergency':       ['🚨 EMERGENCY PROTOCOL ALPHA initiated. All non-essential systems entering safe mode.', 'error'],
    };
    const [msg, type] = messages[action] || ['Action executed.', 'info'];
    Toasts.show(msg, type, 6000);
  },


  /* ═══════════════════════════════════════════════════════════════════════
     THREAT FEED — EXPAND / COLLAPSE + FILTER
     ═══════════════════════════════════════════════════════════════════════ */
  _bindThreatFeed() {
    document.querySelectorAll('.threat-item[data-threat-id]').forEach(item => {
      item.addEventListener('click', () => {
        const wasExpanded = item.classList.contains('expanded');
        // Collapse all
        document.querySelectorAll('.threat-item.expanded').forEach(i => i.classList.remove('expanded'));
        // Toggle current
        if (!wasExpanded) item.classList.add('expanded');
      });
    });
  },

  _bindThreatFilters() {
    document.querySelectorAll('[data-threat-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.btn-group');
        if (group) group.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._threatFilter = btn.dataset.threatFilter;
        this._applyThreatFilter();
      });
    });
  },

  _applyThreatFilter() {
    document.querySelectorAll('.threat-item[data-severity]').forEach(item => {
      if (this._threatFilter === 'all' || item.dataset.severity === this._threatFilter) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     ACTION BUTTONS
     ═══════════════════════════════════════════════════════════════════════ */
  _bindActionButtons() {
    // Threat action buttons inside expanded threat items
    document.querySelectorAll('[data-threat-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.threatAction;
        const threatId = btn.closest('.threat-item').dataset.threatId;
        const threat = ARES7.threats.find(t => t.id === threatId);
        Toasts.show(`Action "${action}" executed for ${threat ? threat.title : 'threat'}.`, 'success', 4000);
      });
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     NOTIFICATION BELL
     ═══════════════════════════════════════════════════════════════════════ */
  _bindNotificationBell() {
    const bell = document.getElementById('notifBell');
    if (!bell) return;
    bell.addEventListener('click', () => {
      Toasts.show('3 unread alerts. Use the Threat Feed panel to review.', 'info');
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     PAUSE / RESUME LOG STREAM
     ═══════════════════════════════════════════════════════════════════════ */
  _bindPauseButton() {
    const btn = document.getElementById('logPauseBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isRunning = Logs.togglePause();
      const icon = btn.querySelector('.pause-icon');
      const label = btn.querySelector('.pause-label');
      if (isRunning) {
        if (icon) icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"/>`;
        if (label) label.textContent = 'LIVE';
        btn.classList.remove('btn-danger');
        btn.classList.add('btn-ghost');
        Toasts.show('Log stream resumed.', 'success', 2500);
      } else {
        if (icon) icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`;
        if (label) label.textContent = 'PAUSED';
        btn.classList.remove('btn-ghost');
        btn.classList.add('btn-danger');
        Toasts.show('Log stream paused.', 'warning', 2500);
      }
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     REFRESH BUTTONS
     ═══════════════════════════════════════════════════════════════════════ */
  _bindRefreshButtons() {
    document.querySelectorAll('[data-refresh]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.refresh;
        // Spin animation
        const svg = btn.querySelector('svg');
        if (svg) {
          svg.style.transition = 'transform 0.5s ease';
          svg.style.transform = 'rotate(360deg)';
          setTimeout(() => { svg.style.transform = ''; svg.style.transition = ''; }, 600);
        }

        if (target === 'noise') {
          Charts.refreshNoise();
          Toasts.show('Noise floor data refreshed.', 'info', 2500);
        } else if (target === 'volumetry') {
          Charts._simulateRangeChange(Charts.activeRange);
          Toasts.show('Volumetry data refreshed.', 'info', 2500);
        }
      });
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     EXPORT BUTTONS
     ═══════════════════════════════════════════════════════════════════════ */
  _bindExportButtons() {
    document.querySelectorAll('[data-export]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.export;
        Toasts.show(`📁 Exporting ${target} data... File saved to /colony/reports/`, 'success', 4000);
      });
    });
  },


  /* ═══════════════════════════════════════════════════════════════════════
     KEYBOARD SHORTCUTS
     ═══════════════════════════════════════════════════════════════════════ */
  _bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Escape — close panel / dropdown
      if (e.key === 'Escape') {
        this._closePanel();
        this._closeAllDropdowns();
      }
      // '/' — focus log search
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        const search = document.getElementById('logSearch');
        if (search) search.focus();
      }
      // 'p' — toggle pause
      if (e.key === 'p' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
        const btn = document.getElementById('logPauseBtn');
        if (btn) btn.click();
      }
    });
  },
};
