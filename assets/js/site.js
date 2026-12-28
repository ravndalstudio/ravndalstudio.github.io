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
})();
