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

  // Fremdriftslinje
  var bar2 = document.createElement('div'); bar2.className = 'progress'; document.body.appendChild(bar2);
  // Fjell (parallax), skyer og ravn
  var scene = document.createElement('div'); scene.className = 'scene'; scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML =
    '<div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>' +
    '<svg class="raven" viewBox="0 0 56 28"><path d="M4 12 Q16 8 28 14 Q40 8 52 12 Q44 14 34 17 L28 22 L22 17 Q12 14 4 12Z"/><g class="wing"><path d="M28 14 Q38 -2 54 2 Q42 6 34 16Z"/><path d="M28 14 Q18 -2 2 2 Q14 6 22 16Z"/></g></svg>' +
    '<svg class="ridge r1" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V160L120 110L240 150L380 70L520 140L660 90L800 150L940 60L1080 130L1200 100V300Z"/></svg>' +
    '<svg class="ridge r2" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V190L160 130L300 180L460 100L600 170L760 120L900 180L1040 110L1200 170V300Z"/></svg>' +
    '<svg class="ridge r3" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 300V210L140 170L320 210L500 150L680 205L860 160L1040 210L1200 180V300Z"/></svg>';
  document.body.insertBefore(scene, document.body.firstChild);
  var ridges = scene.querySelectorAll('.ridge');
  function parallax() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight || 1;
    bar2.style.width = (y / h * 100) + '%';
    ridges.forEach(function (r, i) { r.style.transform = 'translateY(' + (-(y * (0.04 + i * 0.05))) + 'px)'; });
  }
  parallax(); window.addEventListener('scroll', parallax, { passive: true });
  // Ord-for-ord overskrift og skrivemaskin-tagline
  var h1 = document.querySelector('.hero h1');
  if (h1) {
    var n = 0;
    h1.innerHTML = h1.innerHTML.split(/(<br\s*\/?>)/).map(function (part) {
      return /^<br/.test(part) ? part : part.trim().split(/\s+/).map(function (w) { return '<span class="w" style="--i:' + (n++) + '">' + w + '</span>'; }).join(' ');
    }).join('');
  }
  var tag = document.querySelector('.tagline');
  if (tag && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var full = tag.textContent; tag.textContent = '';
    var caret = document.createElement('span'); caret.className = 'caret';
    tag.appendChild(caret); var k = 0;
    setTimeout(function type() {
      if (k < full.length) { caret.insertAdjacentText('beforebegin', full[k++]); setTimeout(type, 55); }
      else setTimeout(function () { caret.classList.add('done'); }, 800);
    }, 1200);
  }
  // 3D-tilt på logo
  var logo = document.querySelector('.hero-logo');
  if (logo && matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', function (e) {
      var x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      logo.style.transform = 'perspective(700px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 10) + 'deg)';
    });
  }
})();
