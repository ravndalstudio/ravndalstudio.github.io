/* Ravndal Studio – felles skript: himmel, meny, ravnens flukt (forsiden), innrulling */
(function () {
  var d = document, root = d.documentElement;
  root.classList.remove('nojs');
  var sky = d.querySelector('.sky'), nav = d.querySelector('.cnav');
  var G = [[[243,206,170],[159,184,206],[92,148,181]],[[198,222,238],[128,176,208],[74,128,176]],[[236,160,120],[88,92,140],[13,33,70]]];
  function mix(a, b, t) { return a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }); }
  function skyAt(p) {
    var n = G.length - 1, i = Math.min(n - 1, Math.floor(p * n)), t = p * n - i;
    var c = G[i].map(function (x, k) { return mix(x, G[i + 1][k], t); });
    return 'linear-gradient(0deg,rgb(' + c[0] + ') 0,rgb(' + c[1] + ') 45%,rgb(' + c[2] + ') 100%)';
  }
  // ravnens bane på forsiden: [seksjon, x i vw, y i vh]
  var bird = d.getElementById('bird'), ghosts = [].slice.call(d.querySelectorAll('.ghost')), S = [].slice.call(d.querySelectorAll('.story'));
  var K = [[0, 50, 40], [1, 32, 19], [2, 68, 19], [3, 88, 34], [3.01, 88, 34]];
  var R = [1, 2, 3, 4].map(function (i) { return d.getElementById('r' + i); }), dep = [.12, .3, .55, .9];
  function pos(s) {
    var last = K.length - 2; s = Math.max(0, Math.min(3, s));
    for (var i = 0; i <= last; i++) if (s <= K[i + 1][0]) {
      var t = (s - K[i][0]) / (K[i + 1][0] - K[i][0]); t = t * t * (3 - 2 * t);
      return { x: K[i][1] + (K[i + 1][1] - K[i][1]) * t, y: K[i][2] + (K[i + 1][2] - K[i][2]) * t, dx: K[i + 1][1] - K[i][1], t: t };
    }
    return { x: 50, y: 72, dx: 0, t: 0 };
  }
  function place(el, s, sz, o) {
    var p = pos(s), bob = Math.sin(s * 14) * 1.2, flip = p.dx < 0 ? -1 : 1, tilt = Math.sin(p.t * Math.PI) * -10 * flip;
    el.style.transform = 'translate3d(' + (p.x * innerWidth / 100) + 'px,' + ((p.y + bob) * innerHeight / 100) + 'px,0) translate(-50%,-50%) scaleX(' + flip + ') rotate(' + tilt + 'deg) scale(' + sz + ')';
    el.style.opacity = o;
  }
  function frame() {
    var h = root.scrollHeight - innerHeight, p = h > 0 ? scrollY / h : 0;
    if (sky) sky.style.background = skyAt(p);
    R.forEach(function (r, i) { if (r) r.style.transform = 'scale(' + (1 + p * dep[i] * 1.1) + ')'; });
    if (nav) nav.classList.toggle('scrolled', scrollY > 40);
    if (bird && S.length > 3) {
      var mid = scrollY + innerHeight / 2, s = 0;
      for (var i = 0; i < 3; i++) {
        var a = S[i].offsetTop + S[i].offsetHeight / 2, b = S[i + 1].offsetTop + S[i + 1].offsetHeight / 2;
        if (mid >= a) s = i + Math.min(1, (mid - a) / (b - a));
      }
      var vis = Math.min(1, scrollY / (innerHeight * .35));
      place(bird, s, 1, vis);
      ghosts.forEach(function (g, i) { place(g, s - 0.06 * (i + 1), .8 - .12 * i, vis * (.3 - .08 * i)); });
    }
  }
  // e-postlenker settes sammen i nettleseren, så adressen ikke står i kildekoden
  d.querySelectorAll('a.m').forEach(function (a) { var m = a.dataset.u + '@' + a.dataset.d; a.href = 'mailto:' + m; if (!a.dataset.t) a.textContent = m; });
  var ticking = false;
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; frame(); }); } }, { passive: true });
  addEventListener('resize', frame); frame();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 });
    d.querySelectorAll('.rv').forEach(function (e) { io.observe(e); });
  } else d.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); });
})();
