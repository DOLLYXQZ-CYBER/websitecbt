/* "My Lagos Life" share card. Needs app.js.
   Add below avatar-live.js:  <script src="share-card.js"></script> */
(function () {
  var actions = document.querySelector('.home-actions');
  if (!actions) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn';
  btn.textContent = '📸 Share my life';
  actions.insertBefore(btn, actions.querySelector('.home-hint'));

  function picture() {
    return new Promise(function (ok, fail) {
      var img = new Image();
      var svg = avatar(600).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
      img.onload = function () { ok(img); };
      img.onerror = fail;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }

  function draw(img) {
    var c = document.createElement('canvas');
    c.width = 1080; c.height = 1920;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 1080, 1920);
    g.addColorStop(0, '#102b34'); g.addColorStop(1, '#167b73');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    x.textAlign = 'center';

    function text(t, y, size, colour) {
      x.fillStyle = colour || '#fff';
      x.font = '800 ' + size + 'px Figtree, system-ui, sans-serif';
      x.fillText(t, 540, y, 960);
    }
    text('MY LAGOS LIFE', 180, 90, '#ffc247');
    text(D.name, 280, 60);
    x.drawImage(img, 240, 340, 600, 750);

    var house = HOUSES.find(function (h) { return h.id === D.house; });
    var cars = CARS.filter(function (v) { return D.cars.indexOf(v.id) > -1; });
    var best = cars.sort(function (a, b) { return b.p - a.p; })[0];
    text('💵 ' + N(D.money), 1230, 80);
    text('🏡 ' + (house ? house.n : 'No house yet'), 1360, 52);
    text('🚗 ' + (best ? best.n : 'Still trekking'), 1460, 52);
    text('💎 ' + (D.gems || 0) + ' diamonds', 1560, 52);
    text('Can you beat me?', 1720, 70, '#ffc247');
    text('tobilobatech.com', 1820, 56);
    return c;
  }

  btn.addEventListener('click', function () {
    btn.disabled = true;
    picture().then(function (img) {
      draw(img).toBlob(function (blob) {
        btn.disabled = false;
        var file = new File([blob], 'my-lagos-life.png', { type: 'image/png' });
        function download() {
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = file.name;
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: 'Can you beat my Lagos Life? https://tobilobatech.com' })
            .catch(function (e) { if (e.name !== 'AbortError') download(); });
        } else download();
      });
    }).catch(function () {
      btn.disabled = false;
      alert('Could not make your card. Please try again.');
    });
  });
})();
