/* Live avatar: colour glow, breathing, blinking, tap to jump.
   Add after app.js:  <script src="avatar-live.js"></script> */
(function () {
  var css = `
  .stage{position:relative;isolation:isolate;cursor:pointer;animation:avGlow 6s linear infinite}
  .stage::before{content:"";position:absolute;inset:8px;border-radius:inherit;z-index:-1;
    background:radial-gradient(circle at 50% 40%,#ff4d8d,transparent 70%);opacity:.75;
    animation:avHue 5s linear infinite}
  .stage svg{animation:avBreathe 3s ease-in-out infinite;transform-origin:50% 100%}
  .stage svg .av-eye{transform-box:fill-box;transform-origin:center;animation:avBlink 4s infinite}
  .stage.av-jump svg{animation:avJump .8s ease}
  @keyframes avGlow{
    0%,100%{box-shadow:0 0 22px 4px #ff4d8d}
    25%{box-shadow:0 0 22px 4px #ffc247}
    50%{box-shadow:0 0 22px 4px #36e2b4}
    75%{box-shadow:0 0 22px 4px #4da3ff}}
  @keyframes avHue{to{filter:hue-rotate(360deg)}}
  @keyframes avBreathe{50%{transform:translateY(-5px) scale(1.03)}}
  @keyframes avBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
  @keyframes avJump{30%{transform:translateY(-22px) rotate(-8deg)}60%{transform:translateY(0) rotate(8deg)}}
  @media (prefers-reduced-motion:reduce){.stage,.stage::before,.stage svg,.stage svg .av-eye{animation:none!important}}
  `;
  // New cartoon look. Replaces avatar() from app.js and keeps the chosen colours.
  window.avatar = function (sz) {
    var line = ' stroke="#2b1a14" stroke-width="2.5" stroke-linejoin="round"';
    function eye(x) {
      return '<g class="av-eye"><ellipse cx="' + x + '" cy="80" rx="10" ry="11" fill="#fff"' + line + '/>' +
        '<circle cx="' + x + '" cy="82" r="6.5" fill="#4a2a17"/><circle cx="' + x + '" cy="82" r="3.5" fill="#120a07"/>' +
        '<circle cx="' + (x + 2.5) + '" cy="79" r="2.2" fill="#fff"/></g>';
    }
    return '<svg width="' + sz + '" height="' + sz * 1.25 + '" viewBox="0 0 160 200" role="img" aria-label="Your avatar">' +
      // hoodie
      '<path d="M20 200c0-42 24-60 60-60s60 18 60 60z" fill="' + D.shirt + '"' + line + '/>' +
      '<path d="M54 144q26 28 52 0" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M68 162v22M92 162v22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      // neck and ears
      '<path d="M67 118h26v26q-13 11-26 0z" fill="' + D.skin + '"' + line + '/>' +
      '<circle cx="35" cy="84" r="10" fill="' + D.skin + '"' + line + '/><circle cx="125" cy="84" r="10" fill="' + D.skin + '"' + line + '/>' +
      // face
      '<path d="M36 70c0-30 19-46 44-46s44 16 44 46c0 36-22 64-44 64S36 106 36 70z" fill="' + D.skin + '"' + line + '/>' +
      // hair
      '<path d="M34 76C26 36 50 12 82 14c32-2 54 22 44 62-4-10-6-20-10-27-20 8-52 6-68-4-8 8-11 19-14 31z" fill="' + D.hair + '"' + line + '/>' +
      '<path d="M55 28q18-10 40-4" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>' +
      // brows, eyes, nose
      '<path d="M50 65q11-8 22-2M88 63q11-6 22 2" fill="none" stroke="#1b1009" stroke-width="4.5" stroke-linecap="round"/>' +
      eye(61) + eye(99) +
      '<path d="M78 90q-5 10 3 11" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>' +
      // cheeks and smile
      '<circle cx="50" cy="99" r="7" fill="#ff5a6e" opacity=".25"/><circle cx="110" cy="99" r="7" fill="#ff5a6e" opacity=".25"/>' +
      '<path d="M62 108q18 5 36 0q-4 17-18 17t-18-17z" fill="#5a1620"' + line + '/>' +
      '<path d="M66 110q14 3 28 0l-2 5q-12 3-24 0z" fill="#fff"/>' +
      '</svg>';
  };
  var holder = document.getElementById('av');
  if (holder) holder.innerHTML = window.avatar(document.body.dataset.page === 'avatar' ? 170 : 150);

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  document.addEventListener('click', function (e) {
    var stage = e.target.closest('.stage');
    if (!stage) return;
    stage.classList.remove('av-jump');
    void stage.offsetWidth;               // restart the jump on every tap
    stage.classList.add('av-jump');
    setTimeout(function () { stage.classList.remove('av-jump'); }, 800);
  });
})();
