/* Interactive enhancements across Sports World pages */
(function () {
  var path = location.pathname.split('/').pop() || 'index.html';

  /* Highlight active nav link */
  document.querySelectorAll('.top span a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path !== 'records.html' && path !== 'index.html' && href === 'sports.html')) {
      a.classList.add('active');
    }
  });

  /* Make 3D cards clickable (triggers the paired .btn so sport-intro.js also runs) */
  document.querySelectorAll('.item .scene').forEach(function (scene) {
    var item = scene.closest('.item');
    var btn = item && item.querySelector('.btn');
    if (!btn) return;
    scene.setAttribute('role', 'link');
    scene.setAttribute('tabindex', '0');
    var label = btn.textContent.trim();
    if (label) scene.setAttribute('aria-label', 'Open ' + label);

    scene.addEventListener('click', function () {
      btn.click();
    });
    scene.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  /* Instant live search dropdown on sports.html */
  var searchInput = document.getElementById('q');
  var dropdown = document.getElementById('search-dropdown');
  if (searchInput && dropdown) {
    var catalog = [
      { name: 'Football', sub: 'Sport · 4 Legends', url: 'football.html', img: 'images/football.jpg' },
      { name: 'Cricket', sub: 'Sport · 4 Legends', url: 'cricket.html', img: 'images/cricket.jpg' },
      { name: 'Formula 1 racing', sub: 'Sport · 4 Legends', url: 'f1.html', img: 'images/f1-car.jpg' },
      { name: 'Lionel Messi', sub: 'Football · Argentina', url: 'lionel-messi.html', img: 'images/players/lionel-messi.jpg' },
      { name: 'Sunil Chhetri', sub: 'Football · India', url: 'sunil-chhetri.html', img: 'images/players/sunil-chhetri.jpg' },
      { name: 'Marta', sub: 'Football · Brazil', url: 'marta.html', img: 'images/players/marta.jpg' },
      { name: 'Bala Devi', sub: 'Football · India', url: 'bala-devi.html', img: 'images/players/bala-devi.jpg' },
      { name: 'Sachin Tendulkar', sub: 'Cricket · India', url: 'sachin-tendulkar.html', img: 'images/players/sachin-tendulkar.jpg' },
      { name: 'Virat Kohli', sub: 'Cricket · India', url: 'virat-kohli.html', img: 'images/players/virat-kohli.jpg' },
      { name: 'Mithali Raj', sub: 'Cricket · India', url: 'mithali-raj.html', img: 'images/players/mithali-raj.jpg' },
      { name: 'Smriti Mandhana', sub: 'Cricket · India', url: 'smriti-mandhana.html', img: 'images/players/smriti-mandhana.jpg' },
      { name: 'Lewis Hamilton', sub: 'Formula 1 · Great Britain', url: 'lewis-hamilton.html', img: 'images/players/lewis-hamilton.jpg' },
      { name: 'Michael Schumacher', sub: 'Formula 1 · Germany', url: 'michael-schumacher.html', img: 'images/players/michael-schumacher.jpg' },
      { name: 'Lella Lombardi', sub: 'Formula 1 · Italy', url: 'lella-lombardi.html', img: 'images/players/lella-lombardi.jpg' },
      { name: 'Susie Wolff', sub: 'Formula 1 · Great Britain', url: 'susie-wolff.html', img: 'images/players/susie-wolff.jpg' }
    ];

    function renderHits(query) {
      var k = query.trim().toLowerCase();
      if (!k) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }
      var hits = catalog.filter(function (entry) {
        return entry.name.toLowerCase().indexOf(k) > -1 || entry.sub.toLowerCase().indexOf(k) > -1;
      }).slice(0, 6);

      if (!hits.length) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }

      dropdown.innerHTML = hits.map(function (h) {
        return (
          '<a class="search-hit" href="' + h.url + '">' +
            '<span class="search-hit-img" style="background-image:url(' + h.img + ')"></span>' +
            '<span class="search-hit-meta">' +
              '<span class="search-hit-name">' + h.name + '</span>' +
              '<span class="search-hit-sub">' + h.sub + '</span>' +
            '</span>' +
            '<span class="search-hit-arrow" aria-hidden="true">&rarr;</span>' +
          '</a>'
        );
      }).join('');
      dropdown.classList.add('open');
    }

    searchInput.addEventListener('input', function () {
      renderHits(searchInput.value);
    });
    searchInput.addEventListener('focus', function () {
      if (searchInput.value.trim()) renderHits(searchInput.value);
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-wrap')) dropdown.classList.remove('open');
    });
  }

  /* Sport filter pills on records.html */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var recCards = document.querySelectorAll('.rec[data-sport]');
  if (filterBtns.length && recCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        recCards.forEach(function (card) {
          var show = filter === 'all' || card.getAttribute('data-sport') === filter;
          card.hidden = !show;
          if (show) {
            var num = card.querySelector('.count');
            if (num) {
              num.style.animation = 'none';
              void num.offsetWidth;
              num.style.animation = '';
            }
          }
        });
      });
    });
  }
})();
