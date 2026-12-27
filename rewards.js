/* Daily reward + job promotions. Load after app.js on index.html */
(function () {
  var work = document.getElementById("work");
  if (!work) return;
  // [shifts needed, job, pay per shift]
  var JOBS = [[0,"Danfo conductor",250000],[10,"Chef",1000000],[25,"Banker",5000000],[50,"Tech bro",20000000],[100,"CEO",100000000]];
  var hint = document.querySelector(".home-hint");
  var daily = document.createElement("button");
  daily.type = "button"; daily.className = "btn";
  work.parentNode.insertBefore(daily, work.nextSibling);

  function job() { return JOBS.filter(function (j) { return (D.shifts || 0) >= j[0]; }).pop(); }
  function day(offset) { var d = new Date(); d.setDate(d.getDate() + offset); return d.toDateString(); }
  function refresh() {
    var j = job(), next = JOBS[JOBS.indexOf(j) + 1];
    work.textContent = "💼 " + j[1] + " · +" + N(j[2]);
    if (hint) hint.textContent = next ? (next[0] - (D.shifts || 0)) + " more shifts to become " + next[1] : "You're at the top job.";
    var claimed = D.claimed === day(0);
    daily.disabled = claimed;
    daily.textContent = claimed ? "🎁 Come back tomorrow" : "🎁 Claim daily reward";
    var m = document.getElementById("homeMoney"), g = document.getElementById("homeGems");
    if (m) m.textContent = N(D.money);
    if (g) g.textContent = D.gems || 0;
    cash(); showGems();
  }
  work.onclick = function () {
    D.money += job()[2]; D.shifts = (D.shifts || 0) + 1; save(); refresh();
    work.disabled = true;               // short rest between shifts
    setTimeout(function () { work.disabled = false; }, 1500);
  };
  daily.onclick = function () {
    if (D.claimed === day(0)) return;
    D.streak = D.claimed === day(-1) ? (D.streak || 0) + 1 : 1;
    D.claimed = day(0);
    var n = Math.min(D.streak, 7);
    D.money += n * 1000000;
    if (D.streak % 7 === 0) D.gems = (D.gems || 0) + 5;
    save(); refresh();
  };
  refresh();
})();
