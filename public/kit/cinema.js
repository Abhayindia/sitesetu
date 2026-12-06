/* SiteSetu cinema runtime v3: camera moves for the one-page sites (lib/sitekit/cinema.mjs).
   Uses GSAP + ScrollTrigger + Lenis when present. Without them, or with reduced motion, the page stays as it is. */
(function () {
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  window.__cine = true;

  /* ---------- header ---------- */
  var header = document.querySelector('header.site');
  function onScroll() { if (header) header.classList.toggle('scrolled', scrollY > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- shader backdrops (WebGL1, the business's palette) ---------- */
  function hex(h) { var v = parseInt(h.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]; }
  var FRAG = 'precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a,b,c;' +
    'void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*2.2;float f=0.;' +
    'for(int i=0;i<5;i++){p+=vec2(sin(p.y*1.27+t*.17+float(i)),cos(p.x*1.13-t*.13))*.33;f+=sin(p.x*.9+p.y*1.1)*.5;}' +
    'float q=.5+.5*sin(f+uv.x*2.4-t*.05);float w=.3+.7*smoothstep(.1,1.,uv.y*.85+uv.x*.45);' +
    'vec3 col=mix(b,a,smoothstep(.25,.95,q)*.62*w);col=mix(col,c,smoothstep(.8,1.,q)*.1*w);' +
    'col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.035;gl_FragColor=vec4(col,1.);}';
  function shader(cv) {
    var host = cv.parentElement, img = host && host.querySelector('img');
    if (img) return; /* a photo covers it: do not spend the GPU (if it fails, the CSS gradient shows) */
    var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'v'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(pr, n); };
    gl.uniform3fv(U('a'), hex(cv.dataset.a)); gl.uniform3fv(U('b'), hex(cv.dataset.b)); gl.uniform3fv(U('c'), hex(cv.dataset.c));
    var uR = U('r'), uT = U('t'), visible = false, t0 = performance.now(), raf = 0;
    function size() { var s = 0.5, w = Math.max(1, cv.clientWidth * s | 0), h = Math.max(1, cv.clientHeight * s | 0); cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h); }
    function frame(now) { gl.uniform1f(uT, (now - t0) / 1000 + 7); gl.drawArrays(gl.TRIANGLES, 0, 3); if (visible && !reduce) raf = requestAnimationFrame(frame); }
    size(); addEventListener('resize', size);
    frame(t0);
    cv.style.background = 'none';
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; cancelAnimationFrame(raf); if (visible && !reduce) raf = requestAnimationFrame(frame); }).observe(cv);
  }
  document.querySelectorAll('canvas.shader').forEach(function (cv) { try { shader(cv); } catch (e) { /* CSS gradient stays */ } });

  if (reduce || !G || !ST) { root.classList.remove('js'); return; }
  G.registerPlugin(ST);

  /* ---------- smooth scroll ---------- */
  if (window.Lenis) {
    var lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ST.update);
    G.ticker.add(function (time) { lenis.raf(time * 1000); });
    G.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) { var id = a.getAttribute('href'); var el = id.length > 1 && document.querySelector(id); if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -(header ? header.offsetHeight : 72) }); } });
    });
  }

  var E = 'expo.out';
  /* ---------- opening shot ---------- */
  var hero = document.querySelector('.hero');
  var intro = G.timeline({ defaults: { ease: E } });
  var heroImg = hero && hero.querySelector('.hero-img');
  if (heroImg) intro.fromTo(heroImg, { scale: 1.22 }, { scale: 1.04, duration: 2.6 }, 0);
  if (hero && hero.dataset.scene === 'split') intro.fromTo(hero.querySelector('.split-media'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power4.inOut' }, 0);
  if (hero && hero.dataset.scene === 'window') intro.fromTo(hero.querySelector('.window'), { clipPath: 'inset(18% 22% 0% 22%)' }, { clipPath: 'inset(8% 10% 0% 10%)', duration: 1.8 }, 0.1);
  intro.to(hero ? hero.querySelectorAll('.split-lines .ln > span') : [], { y: 0, duration: 1.4, stagger: 0.07 }, 0.25)
    .to(hero ? hero.querySelectorAll('.rise') : [], { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.75);

  /* ---------- camera while scrolling the opening ---------- */
  if (hero) {
    var scene = hero.dataset.scene;
    if (scene === 'cover' && heroImg) {
      G.to(heroImg, { yPercent: 14, scale: 1.14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      G.to(hero.querySelector('.hero-text'), { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '35% top', end: 'bottom top', scrub: true } });
    }
    if (scene === 'window') {
      var win = hero.querySelector('.window');
      G.to(win, { clipPath: 'inset(0% 0% 0% 0%)', borderRadius: 0, ease: 'none', scrollTrigger: { trigger: win, start: 'top 85%', end: 'top 5%', scrub: true } });
      if (heroImg) G.to(heroImg, { scale: 1.16, yPercent: 6, ease: 'none', scrollTrigger: { trigger: win, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
    if (scene === 'split' && heroImg) G.to(heroImg, { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- the statement lights up as it is read ---------- */
  document.querySelectorAll('.lightup').forEach(function (p) {
    G.to(p.querySelectorAll('span'), { opacity: 1, stagger: 0.04, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 42%', scrub: true } });
  });

  /* ---------- rises, line masks, counts ---------- */
  ST.batch(document.querySelectorAll('main > section:not(.hero) .rise'), { start: 'top 88%', once: true, onEnter: function (b) { G.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, ease: E }); } });
  document.querySelectorAll('main > section:not(.hero) .split-lines').forEach(function (h) {
    G.to(h.querySelectorAll('.ln > span'), { y: 0, duration: 1.3, stagger: 0.06, ease: E, scrollTrigger: { trigger: h, start: 'top 82%', once: true } });
  });
  document.querySelectorAll('[data-count]').forEach(function (b) {
    var to = parseFloat(b.dataset.count), dec = Number(b.dataset.dec || 0), o = { v: 0 };
    G.to(o, { v: to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true },
      onUpdate: function () { b.textContent = dec ? o.v.toFixed(dec) : Math.round(o.v).toLocaleString('en-US'); } });
  });

  /* ---------- services on a pinned track (wide screens) ---------- */
  var mm = G.matchMedia();
  mm.add('(min-width: 861px)', function () {
    var sec = document.querySelector('.svc-track');
    if (!sec) return;
    var track = sec.querySelector('.track'), row = sec.querySelector('.track-row');
    track.style.overflow = 'visible';
    var dist = function () { return Math.max(0, row.scrollWidth - track.clientWidth + 48); };
    if (dist() < 40) return;
    G.to(row, { x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: { trigger: sec, start: function () { return 'top ' + (header ? header.offsetHeight : 0); }, end: function () { return '+=' + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
  });

  /* ---------- gallery frames settle into place ---------- */
  document.querySelectorAll('.frame img').forEach(function (im) {
    G.fromTo(im, { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom 40%', scrub: true } });
  });

  addEventListener('load', function () { ST.refresh(); });
})();
