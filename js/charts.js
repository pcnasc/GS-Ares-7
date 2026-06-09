/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Charts Module (Chart.js)
   ═══════════════════════════════════════════════════════════════════════════ */

const Charts = {
  barChart: null,
  lineChart: null,
  activeRange: '24h',

  init() {
    this._setDefaults();
    this._createBarChart();
    this._createLineChart();
    this._bindRangeButtons();
  },

  _setDefaults() {
    Chart.defaults.color = '#64748b';
    Chart.defaults.borderColor = 'rgba(100,116,139,0.10)';
    Chart.defaults.font.family = "'JetBrains Mono', monospace";
    Chart.defaults.font.size = 10;
  },

  _tooltipConfig(borderColor) {
    return {
      backgroundColor: 'rgba(10,14,23,0.96)',
      borderColor,
      borderWidth: 1,
      titleFont: { family: "'Orbitron', sans-serif", size: 10 },
      bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
      padding: 12,
      cornerRadius: 8,
      displayColors: true,
    };
  },

  _legendConfig() {
    return {
      position: 'top',
      align: 'end',
      labels: {
        boxWidth: 10, boxHeight: 10,
        borderRadius: 2, useBorderRadius: true,
        padding: 16,
        font: { size: 10, family: "'JetBrains Mono', monospace" },
      },
    };
  },

  /* ── Bar Chart: Network Volumetry ───────────────────────────────────── */
  _createBarChart() {
    const ctx = document.getElementById('barChart');
    if (!ctx) return;

    const d = ARES7.charts.volumetry;

    this.barChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: d.labels,
        datasets: [
          {
            label: 'Allowed',
            data: d.allowed,
            backgroundColor: 'rgba(0,255,136,0.45)',
            borderColor: '#00ff88',
            borderWidth: 1,
            borderRadius: 4,
            borderSkipped: false,
          },
          {
            label: 'Blocked',
            data: d.blocked,
            backgroundColor: 'rgba(255,34,85,0.45)',
            borderColor: '#ff2255',
            borderWidth: 1,
            borderRadius: 4,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        plugins: {
          legend: this._legendConfig(),
          tooltip: {
            ...this._tooltipConfig('rgba(0,229,255,0.2)'),
            callbacks: {
              label: (ctx) => `  ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} req`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 9 } } },
          y: {
            grid: { color: 'rgba(100,116,139,0.07)' },
            ticks: {
              font: { size: 9 },
              callback: (v) => v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v,
            },
          },
        },
      },
    });
  },

  /* ── Line Chart: Radio Noise Floor ──────────────────────────────────── */
  _createLineChart() {
    const canvas = document.getElementById('lineChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const noise = ARES7.charts.noiseFloor.generate();

    const gradient = ctx.createLinearGradient(0, 0, 0, 260);
    gradient.addColorStop(0, 'rgba(255,214,0,0.22)');
    gradient.addColorStop(0.5, 'rgba(255,34,85,0.06)');
    gradient.addColorStop(1, 'rgba(255,34,85,0)');

    this.lineChart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: noise.labels,
        datasets: [
          {
            label: 'Noise Floor (dBm)',
            data: noise.data,
            borderColor: '#ffd600',
            backgroundColor: gradient,
            borderWidth: 2,
            fill: true,
            tension: 0.35,
            pointRadius: 0,
            pointHitRadius: 10,
            pointHoverRadius: 4,
            pointHoverBackgroundColor: '#ffd600',
            pointHoverBorderColor: '#fff',
            pointHoverBorderWidth: 2,
          },
          {
            label: 'Alert Threshold',
            data: noise.threshold,
            borderColor: 'rgba(255,34,85,0.5)',
            borderWidth: 1.5,
            borderDash: [6, 4],
            fill: false,
            pointRadius: 0,
            pointHitRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        plugins: {
          legend: this._legendConfig(),
          tooltip: {
            ...this._tooltipConfig('rgba(255,214,0,0.25)'),
            callbacks: {
              label: (ctx) => `  ${ctx.dataset.label}: ${ctx.parsed.y} dBm`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: 9 }, maxTicksLimit: 12 },
          },
          y: {
            min: -80, max: -15,
            grid: { color: 'rgba(100,116,139,0.07)' },
            ticks: {
              font: { size: 9 },
              callback: (v) => v + ' dBm',
            },
          },
        },
      },
    });
  },

  /* ── Range Buttons ──────────────────────────────────────────────────── */
  _bindRangeButtons() {
    document.querySelectorAll('[data-chart-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        const range = btn.dataset.chartRange;
        const group = btn.closest('.btn-group');
        if (group) {
          group.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
        }
        btn.classList.add('active');
        this.activeRange = range;

        // Simulate data shift
        this._simulateRangeChange(range);
        Toasts.show(`Chart range updated to ${range}`, 'info');
      });
    });
  },

  _simulateRangeChange(range) {
    if (!this.barChart) return;
    const multipliers = { '6h': 0.3, '12h': 0.6, '24h': 1, '7d': 2.5 };
    const m = multipliers[range] || 1;
    const d = ARES7.charts.volumetry;

    this.barChart.data.datasets[0].data = d.allowed.map(v => Math.round(v * m * (0.85 + Math.random() * 0.3)));
    this.barChart.data.datasets[1].data = d.blocked.map(v => Math.round(v * m * (0.7 + Math.random() * 0.6)));
    this.barChart.update('active');
  },

  /* ── Refresh noise chart ────────────────────────────────────────────── */
  refreshNoise() {
    if (!this.lineChart) return;
    const noise = ARES7.charts.noiseFloor.generate();
    this.lineChart.data.datasets[0].data = noise.data;
    this.lineChart.update('active');
  },
};
