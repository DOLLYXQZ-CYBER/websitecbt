/* Falling snow with an on/off switch.
   Add before </body>:  <script src="snow.js"></script> */
(function () {
  function start() {
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99998';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-label', 'Snow');
    btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:8px;padding:8px 10px;border:0;border-radius:30px;background:#14233b;color:#fff;font-size:18px;cursor:pointer';
    btn.innerHTML = '<span aria-hidden="true">\u2744\uFE0F</span><span style="position:relative;width:36px;height:20px;border-radius:20px;display:block"><span style="position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s"></span></span>';
    var track = btn.children[1];
    var knob = track.firstChild;
    document.body.appendChild(canvas);
    document.body.appendChild(btn);

    // one soft flake image, reused for every flake
    var flake = document.createElement('canvas');
    flake.width = flake.height = 32;
    var f = flake.getContext('2d');
    var g = f.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.5, 'rgba(225,238,255,0.9)');   // slight blue so it shows on white pages
    g.addColorStop(1, 'rgba(180,205,240,0)');
    f.fillStyle = g;
    f.fillRect(0, 0, 32, 32);

    var W, H, flakes = [], on = false, frame = 0, last = 0;

    function make(anywhere) {
      var depth = Math.random();                    // 0 = far, 1 = near
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -15,
        size: 2 + depth * depth * 9,
        speed: 25 + depth * 65,
        sway: 8 + Math.random() * 25,
        phase: Math.random() * 6.28,
        alpha: 0.45 + depth * 0.55
      };
    }

    function resize() {
      var ratio = window.devicePixelRatio || 1;
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      var count = Math.min(220, Math.round(W * H / 6000));
      flakes = [];
      for (var i = 0; i < count; i++) flakes.push(make(true));
    }

    function draw(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      var t = now / 1000;
      var wind = Math.sin(t * 0.2) * 20;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var s = flakes[i];
        s.y += s.speed * dt;
        s.x += (Math.sin(t + s.phase) * s.sway + wind) * dt;
        if (s.y > H + 15) flakes[i] = make(false);
        if (s.x > W + 15) s.x = -15;
        if (s.x < -15) s.x = W + 15;
        ctx.globalAlpha = s.alpha;
        ctx.drawImage(flake, s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
      }
      frame = requestAnimationFrame(draw);
    }

    function set(value, save) {
      on = value;
      btn.setAttribute('aria-checked', String(on));
      track.style.background = on ? '#3b9cff' : '#667085';
      knob.style.transform = on ? 'translateX(16px)' : 'none';
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, W, H);
      if (on) { last = performance.now(); frame = requestAnimationFrame(draw); }
      if (save) { try { localStorage.setItem('snow', on ? '1' : '0'); } catch (e) {} }
    }

    btn.addEventListener('click', function () { set(!on, true); });
    window.addEventListener('resize', resize);
    resize();

    var saved = null;
    try { saved = localStorage.getItem('snow'); } catch (e) {}
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    set(saved === null ? !calm : saved === '1', false);
  }

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
