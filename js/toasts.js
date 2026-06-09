/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Toast Notifications
   ═══════════════════════════════════════════════════════════════════════════ */

const Toasts = {
  container: null,

  init() {
    this.container = document.getElementById('toastContainer');
  },

  /**
   * @param {string} message
   * @param {'success'|'error'|'warning'|'info'} type
   * @param {number} duration  — ms before auto-dismiss (0 = manual)
   */
  show(message, type = 'info', duration = 3500) {
    if (!this.container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div style="flex:1; line-height: 1.5;">${message}</div>
      <button class="toast-close" aria-label="Dismiss">
        <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => this._dismiss(toast));
    this.container.appendChild(toast);

    // Trigger entrance
    requestAnimationFrame(() => toast.classList.add('show'));

    if (duration > 0) {
      setTimeout(() => this._dismiss(toast), duration);
    }

    return toast;
  },

  _dismiss(toast) {
    toast.classList.remove('show');
    toast.classList.add('hiding');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    // Fallback removal
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 500);
  },
};
