/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Live Clock Module
   ═══════════════════════════════════════════════════════════════════════════ */

const Clock = {
  el: null,
  intervalId: null,

  init() {
    this.el = document.getElementById('liveClock');
    if (!this.el) return;
    this.tick();
    this.intervalId = setInterval(() => this.tick(), 1000);
  },

  tick() {
    const now = new Date();
    const h = String(now.getUTCHours()).padStart(2, '0');
    const m = String(now.getUTCMinutes()).padStart(2, '0');
    const s = String(now.getUTCSeconds()).padStart(2, '0');
    this.el.innerHTML = `${h}<span class="clock-colon">:</span>${m}<span class="clock-colon">:</span>${s}`;
  },

  destroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  },
};
