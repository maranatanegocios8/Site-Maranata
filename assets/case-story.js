/* Animação do site da Karol começa quando a seção entra na tela. */
(function () {
  var live = document.querySelector('.cs-live');
  if (!live) return;
  if (!('IntersectionObserver' in window)) { live.classList.add('is-in'); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { live.classList.add('is-in'); io.disconnect(); }
    });
  }, { threshold: 0.3 });
  io.observe(live);
})();

/* Celular 3D do case acompanha o mouse (só em telas com mouse e sem "reduzir movimento"). */
(function () {
  var vis = document.querySelector('.cs-phone'), tilt = document.getElementById('p3tilt');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!vis || !tilt || reduce || !window.matchMedia('(hover: hover)').matches) return;
  var pend = null;
  vis.addEventListener('pointermove', function (e) {
    if (pend) { pend = e; return; }
    pend = e;
    requestAnimationFrame(function () {
      var ev = pend; pend = null;
      var r = vis.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      tilt.style.setProperty('--ry', (x * 30).toFixed(1) + 'deg');
      tilt.style.setProperty('--rx', (-y * 18).toFixed(1) + 'deg');
    });
  }, { passive: true });
  vis.addEventListener('pointerleave', function () {
    tilt.style.setProperty('--ry', '0deg');
    tilt.style.setProperty('--rx', '0deg');
  });
})();
