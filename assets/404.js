/* Página 404: ano do rodapé e brilho dos cards seguindo o mouse */
(function () {
  var y = document.getElementById('footer-year');
  if (y) y.textContent = new Date().getFullYear();
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('.e404-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--x', (e.clientX - r.left) + 'px');
      card.style.setProperty('--y', (e.clientY - r.top) + 'px');
    }, { passive: true });
  });
})();
