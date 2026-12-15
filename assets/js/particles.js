/* Black background with white particles behind every page.
   Self-hosted particles.js (MIT). No stats widget.
   Motion stops for visitors who ask for reduced motion; phones get fewer particles. */
(function () {
  var box = document.getElementById('particles-js');
  if (!box || typeof particlesJS !== 'function') return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 700;

  particlesJS('particles-js', {
    particles: {
      number: { value: small ? 40 : 80, density: { enable: true, value_area: 800 } },
      color: { value: '#faf5f5' },
      shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
      opacity: { value: 0.5, random: false },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
      move: { enable: !reduce, speed: 3, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: !reduce && !small, mode: 'repulse' },
        onclick: { enable: false, mode: 'push' },
        resize: true
      },
      modes: { repulse: { distance: 200, duration: 0.4 } }
    },
    retina_detect: true
  });

  // Pause the animation while the tab is hidden (saves battery).
  document.addEventListener('visibilitychange', function () {
    var inst = window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS;
    if (!inst || reduce) return;
    if (document.hidden) { inst.particles.move.enable = false; }
    else { inst.particles.move.enable = true; inst.fn.vendors.draw(); }
  });
})();
