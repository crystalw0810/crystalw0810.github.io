/* Black background with white particles behind every page.
   Self-hosted particles.js (MIT). No stats widget.
   Motion stops for visitors who ask for reduced motion; phones get fewer particles. */
(function () {
  var box = document.getElementById('particles-js');
  if (!box || typeof particlesJS !== 'function') return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 700;
  // Hover interaction only on devices with a real mouse/trackpad (not touch) and when motion is allowed.
  // Touch-first devices report a coarse pointer (a finger). Headless/desktop report 'none' or 'fine', so only 'coarse' counts as touch.
  var coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  var touchOnly = coarse || (navigator.maxTouchPoints > 0 && !(window.matchMedia && window.matchMedia('(pointer: fine)').matches));
  var finePointer = !touchOnly;
  var hoverOK = false;

  if (reduce) return;
  particlesJS('particles-js', {
    particles: {
      number: { value: small ? 20 : 45, density: { enable: true, value_area: 800 } },
      color: { value: '#faf5f5' },
      shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
      opacity: { value: 0.22, random: false },
      size: { value: 2, random: true },
      line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.12, width: 1 },
      move: { enable: !reduce, speed: 0.8, direction: 'none', random: false, straight: false, out_mode: 'out', bounce: false }
    },
    interactivity: {
      // 'window' so the mouse is tracked across the whole page even though the canvas ignores pointer events
      detect_on: 'window',
      events: {
        onhover: { enable: hoverOK, mode: 'repulse' },
        onclick: { enable: hoverOK, mode: 'push' },
        resize: true
      },
      modes: {
        grab: { distance: 400, line_linked: { opacity: 1 } },
        bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
        repulse: { distance: 200, duration: 0.4 },
        push: { particles_nb: 4 },
        remove: { particles_nb: 2 }
      }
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
