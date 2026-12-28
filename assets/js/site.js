// Ravndal Studio – meny og små detaljer (ingen avhengigheter)
(function () {
  var lang = document.documentElement.lang || 'no';
  var L = lang === 'en'
    ? { home: 'Home', about: 'About', portfolio: 'Portfolio', contact: 'Contact', menu: 'Menu', skip: 'Skip to content' }
    : { home: 'Hjem', about: 'Om Oss', portfolio: 'Portefølje', contact: 'Kontakt', menu: 'Meny', skip: 'Hopp til innhold' };
  var items = [['index.html', L.home], ['about.html', L.about], ['portfolio.html', L.portfolio], ['contact.html', L.contact]];
  var current = location.pathname.split('/').pop() || 'index.html';
  var bar = document.querySelector('.topbar-in');
  if (!bar) return;
  var lis = items.map(function (i) {
    return '<li' + (i[0] === current ? ' class="active"' : '') + '><a href="' + i[0] + '"' + (i[0] === current ? ' aria-current="page"' : '') + '>' + i[1] + '</a></li>';
  }).join('');
  bar.insertAdjacentHTML('beforeend',
    '<button class="nav-toggle" aria-label="' + L.menu + '" aria-expanded="false" aria-controls="nav"><span></span></button>' +
    '<nav id="nav" aria-label="' + L.menu + '"><ul class="links">' + lis + '</ul>' +
    '<ul class="icons"><li><a href="https://github.com/ravndalstudio" class="icon brands fa-github" rel="noopener"><span class="label">GitHub</span></a></li></ul></nav>');
  var nav = document.getElementById('nav'), btn = bar.querySelector('.nav-toggle');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });
  // Animasjoner: scroll-reveal, topbar-skygge, lysglimt som følger musen
  var topbar = document.querySelector('.topbar');
  function onScroll() { topbar.classList.toggle('scrolled', window.scrollY > 20); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var items2 = document.querySelectorAll('#main > article, .reveal');
  items2.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items2.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else { items2.forEach(function (el) { el.classList.add('in'); }); }
  document.querySelectorAll('#main > article').forEach(function (a) {
    a.addEventListener('pointermove', function (e) {
      var r = a.getBoundingClientRect();
      a.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      a.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
