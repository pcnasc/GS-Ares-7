/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — IAM Logs Module
   ═══════════════════════════════════════════════════════════════════════════ */

const Logs = {
  tbody: null,
  intervalId: null,
  currentFilter: 'all',
  searchQuery: '',
  maxRows: 20,

  init() {
    this.tbody = document.querySelector('#logTable tbody');
    if (!this.tbody) return;

    this._renderSeedData();
    this._bindFilters();
    this._bindSearch();
    this._startAutoInject();
  },

  /* ── Render initial seed data ───────────────────────────────────────── */
  _renderSeedData() {
    ARES7.logSeed.forEach(entry => {
      const tr = this._createRow(entry);
      this.tbody.appendChild(tr);
    });
  },

  /* ── Create a table row element ─────────────────────────────────────── */
  _createRow(entry) {
    const severityColor = {
      ok: 'color: var(--neon-green)',
      warning: 'color: var(--neon-yellow)',
      critical: 'color: var(--neon-red)',
    }[entry.risk.severity] || 'color: var(--text-secondary)';

    const pillClass = {
      GRANTED: 'pill-granted',
      DENIED: 'pill-denied',
      BLOCKED: 'pill-blocked',
      PENDING: 'pill-pending',
      QUARANTINED: 'pill-quarantined',
    }[entry.verdict] || 'pill-denied';

    const tr = document.createElement('tr');
    tr.dataset.verdict = entry.verdict.toLowerCase();
    tr.dataset.module = entry.module.toLowerCase();
    tr.dataset.identity = entry.identity.name.toLowerCase();
    tr.innerHTML = `
      <td style="color: var(--text-tertiary); white-space: nowrap;">${entry.ts}</td>
      <td>
        <span style="color: var(--neon-cyan); font-weight: 600;">${entry.identity.name}</span>
        <span style="display:block; font-size:0.6rem; color: var(--text-muted);">${entry.identity.role}</span>
      </td>
      <td style="color: var(--text-secondary);">${entry.module}</td>
      <td>
        <span style="${severityColor}; font-weight: 500;">${entry.risk.text}</span>
        <span style="display:block; font-size:0.6rem; color: var(--text-muted);">${entry.risk.detail}</span>
      </td>
      <td>
        <span class="status-pill ${pillClass}">${entry.verdict}</span>
      </td>
    `;
    return tr;
  },

  /* ── Auto-inject live rows ──────────────────────────────────────────── */
  _startAutoInject() {
    this.intervalId = setInterval(() => this._injectRandom(), 6000);
  },

  _injectRandom() {
    const identity = ARES7.randomIdentities[Math.floor(Math.random() * ARES7.randomIdentities.length)];
    const module = ARES7.randomModules[Math.floor(Math.random() * ARES7.randomModules.length)];
    const risk = ARES7.randomRisks[Math.floor(Math.random() * ARES7.randomRisks.length)];
    const now = new Date();
    const ts = `2847.${String(now.getUTCHours()).padStart(2, '0')}:${String(now.getUTCMinutes()).padStart(2, '0')}:${String(now.getUTCSeconds()).padStart(2, '0')}`;

    const entry = { ts, identity, module, risk, verdict: risk.verdict };
    const tr = this._createRow(entry);

    // Animate in
    tr.style.opacity = '0';
    tr.style.transform = 'translateY(-8px)';
    tr.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    tr.classList.add('highlight-new');

    this.tbody.insertBefore(tr, this.tbody.firstChild);
    requestAnimationFrame(() => {
      tr.style.opacity = '1';
      tr.style.transform = 'translateY(0)';
    });

    // Remove highlight after a moment
    setTimeout(() => tr.classList.remove('highlight-new'), 2500);

    // Apply current filters
    this._applyVisibility(tr);

    // Trim excess rows
    while (this.tbody.children.length > this.maxRows) {
      this.tbody.removeChild(this.tbody.lastChild);
    }

    // Update counter
    this._updateCounter();
  },

  /* ── Filter by verdict ──────────────────────────────────────────────── */
  _bindFilters() {
    document.querySelectorAll('[data-log-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.btn-group');
        if (group) group.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentFilter = btn.dataset.logFilter;
        this._applyAllFilters();
      });
    });
  },

  /* ── Search ─────────────────────────────────────────────────────────── */
  _bindSearch() {
    const input = document.getElementById('logSearch');
    if (!input) return;
    input.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this._applyAllFilters();
    });
  },

  /* ── Filter logic ───────────────────────────────────────────────────── */
  _applyAllFilters() {
    const rows = this.tbody.querySelectorAll('tr');
    let visible = 0;
    rows.forEach(tr => {
      this._applyVisibility(tr);
      if (tr.style.display !== 'none') visible++;
    });
    this._updateCounter(visible);
  },

  _applyVisibility(tr) {
    let show = true;

    // Verdict filter
    if (this.currentFilter !== 'all') {
      show = tr.dataset.verdict === this.currentFilter;
    }

    // Search filter
    if (show && this.searchQuery) {
      const text = tr.textContent.toLowerCase();
      show = text.includes(this.searchQuery);
    }

    tr.style.display = show ? '' : 'none';
  },

  _updateCounter(count) {
    const el = document.getElementById('logCount');
    if (!el) return;
    if (count === undefined) {
      count = this.tbody.querySelectorAll('tr:not([style*="display: none"])').length;
    }
    el.textContent = count;
  },

  /* ── Pause / resume ─────────────────────────────────────────────────── */
  togglePause() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      return false; // paused
    } else {
      this._startAutoInject();
      return true; // resumed
    }
  },

  destroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  },
};
