/* ═══════════════════════════════════════════════════════════════════════════
   ARES-7 SIEM — Application Bootstrap
   ═══════════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize modules in dependency order
  Toasts.init();
  Clock.init();
  Logs.init();
  Charts.init();
  Interactions.init();

  // Welcome toast
  setTimeout(() => {
    Toasts.show(
      'ARES-7 SIEM online. Press <strong>/</strong> to search logs, <strong>P</strong> to pause stream, <strong>Esc</strong> to close panels.',
      'info',
      6000
    );
  }, 1200);
});
