/* Shutter reveal: slices the cover into slats that rotate open as you scroll. */
(function () {
  var section = document.getElementById('shutter');
  if (!section) return;
  var stage = section.querySelector('.shutter-stage');
  var slatsEl = section.querySelector('.shutter-slats');
  var tpl = document.getElementById('shutter-cover');
  var canvas = section.querySelector('.shutter-art');
  var cue = section.querySelector('.scroll-cue');
  var header = document.querySelector('.site-header');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── The graphic behind the shutter: a halftone sun on a ruled page ── */
  function drawArt() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = stage.clientWidth, h = stage.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    var c = canvas.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#f5f0e6'; c.fillRect(0, 0, w, h);

    var cx = w * (w > 700 ? 0.7 : 0.6), cy = h * 0.38, R = Math.min(w, h) * 0.42;
    var step = Math.max(9, Math.round(Math.min(w, h) / 70));
    for (var y = step / 2; y < h; y += step) {
      for (var x = step / 2; x < w; x += step) {
        var dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy);
        var t;
        if (d < R) t = 1 - Math.pow(d / R, 3) * 0.55;          // the sun's disc
        else t = Math.max(0, 0.45 - (d - R) / (R * 1.4));       // its glow
        // gentle horizon bands below the sun
        if (y > cy + R * 0.55) t *= 0.55 + 0.45 * Math.sin((y - cy) / (step * 1.6)) ** 2;
        var r = (step / 2) * t * 0.95;
        if (r < 0.35) continue;
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
        c.fillStyle = d < R ? '#d2402a' : '#1a1816';
        c.globalAlpha = d < R ? 1 : 0.85;
        c.fill();
      }
    }
    c.globalAlpha = 1;
    // a fine horizon rule
    c.fillStyle = '#1a1816';
    c.fillRect(0, Math.round(cy + R * 0.55), w, 1);
  }

  /* ── Slice the cover into slats ── */
  var slats = [];
  function buildSlats() {
    var h = stage.clientHeight;
    var n = Math.max(8, Math.min(16, Math.round(h / 60)));
    slatsEl.innerHTML = '';
    slats = [];
    var sh = h / n;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('div');
      s.className = 'slat';
      s.style.top = (i * sh) + 'px';
      s.style.height = Math.ceil(sh + 1) + 'px'; // +1 hides hairline seams
      var inner = document.createElement('div');
      inner.className = 'slat-inner';
      inner.style.top = (-i * sh) + 'px';
      inner.appendChild(tpl.content.cloneNode(true));
      inner.firstElementChild.style.setProperty('--n', n);
      s.appendChild(inner);
      slatsEl.appendChild(s);
      slats.push(s);
    }
  }

  /* ── Map scroll to slat angles ── */
  var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  function progress() {
    var rect = section.getBoundingClientRect();
    var span = section.offsetHeight - stage.clientHeight;
    return Math.min(1, Math.max(0, -rect.top / span));
  }
  function update() {
    var p = progress();
    var n = slats.length, open = 0.8; // finish opening at 80%, then rest
    var window_ = 0.45;               // how much of the range each slat uses
    for (var i = 0; i < n; i++) {
      var start = (i / (n - 1)) * (open - window_);
      var t = Math.min(1, Math.max(0, (p - start) / window_));
      var e = ease(t);
      slats[i].style.transform = 'rotateX(' + (e * 90).toFixed(2) + 'deg)';
      slats[i].style.setProperty('--shade', (e * 0.6).toFixed(3));
      // fade the last stretch so near-edge-on slats don't leave dark slivers
      slats[i].style.opacity = e > 0.8 ? ((1 - e) / 0.2).toFixed(3) : '1';
      slats[i].style.visibility = e >= 0.999 ? 'hidden' : 'visible';
    }
    section.classList.toggle('opening', p > 0.02);
    section.classList.toggle('revealed', p > open - 0.12);
    if (header) header.classList.toggle('solid', p > 0.1);
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; update(); });
  }

  function layout() { drawArt(); if (!reduce) { buildSlats(); update(); } }

  layout();
  if (reduce) { section.classList.add('revealed'); return; }

  window.addEventListener('scroll', onScroll, { passive: true });
  var lastW = window.innerWidth, rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      // ignore mobile URL-bar height jitter; rebuild on width change or big height change
      layout(); lastW = window.innerWidth;
    }, 120);
  });
  if (cue) cue.addEventListener('click', function () {
    var target = section.offsetTop + (section.offsetHeight - stage.clientHeight) * 0.85;
    window.scrollTo({ top: target, behavior: 'smooth' });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
})();
