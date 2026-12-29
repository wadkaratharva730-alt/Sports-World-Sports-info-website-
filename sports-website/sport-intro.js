/* Cinematic intro: zoom in, sport animation, then the sport page opens */
(function () {
  var MS = 2700;
  ['images/football-photo.jpg', 'images/cricket-photo.jpg', 'images/f1-photo.jpg']
    .forEach(function (s) { new Image().src = s; });
  var grass = '', sparks = '', i;
  for (i = 0; i < 12; i++) grass += '<i style="--x:' + (Math.cos(i * .52) * 46 - 0) + 'vw;--y:' + (-10 - Math.abs(Math.sin(i * 1.3)) * 30) + 'vh;--d:' + (i % 4) * .03 + 's"></i>';
  for (i = 0; i < 10; i++) sparks += '<i style="--a:' + (i * 36) + 'deg;--l:' + (60 + (i % 3) * 30) + 'px"></i>';
  var scenes = {
    football:
      '<div class="fb-bg"></div><div class="fb-ph"></div><div class="fb-grass">' + grass + '</div>' +
      '<div class="fb-ring"></div><div class="fb-streak"></div><div class="flash"></div>',
    cricket:
      '<div class="ck-bg"></div><div class="ck-ph"></div><div class="ck-sweep"></div><div class="ck-ring"></div>' +
      '<div class="ck-sparks">' + sparks + '</div><div class="flash ck"></div>',
    f1:
      '<div class="f1-bg"></div><div class="f1-ph"></div><div class="f1-warp"></div><div class="f1-flare"></div>'
  };
  document.querySelectorAll('.btn.sport').forEach(function (b) {
    b.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      var t = b.classList.contains('football') ? 'football' : b.classList.contains('cricket') ? 'cricket' : 'f1';
      var o = document.createElement('div');
      o.className = 'fx fx-' + t;
      o.setAttribute('aria-hidden', 'true');
      o.innerHTML = '<div class="shake">' + scenes[t] + '</div><div class="vig"></div><div class="fade"></div>';
      document.body.appendChild(o);
      document.body.classList.add('zooming');
      setTimeout(function () { location.href = b.href; }, MS);
    });
  });
})();
