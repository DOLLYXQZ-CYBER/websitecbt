/* 16 more homes (20 in total). Load after app.js on house.html and index.html */
(function () {
  [["face","Face-me-I-face-you in Ajegunle",700000,"One room, shared compound, plenty gist.","🚪"],
   ["self","Self-contain in Bariga",4000000,"Your own toilet and kitchen at last.","🛖"],
   ["mini","Mini flat in Iyana Ipaja",7000000,"A quiet start on the mainland.","🏠"],
   ["ikd","1-bed in Ikorodu",10000000,"More space, longer journey.","🏘️"],
   ["aguda","2-bed in Aguda",18000000,"Friendly street, close to everything.","🏠"],
   ["ogba","3-bed flat in Ogba",32000000,"Good for a growing family.","🏢"],
   ["gbagada","Terrace in Gbagada",55000000,"Easy access to Third Mainland.","🏘️"],
   ["magodo","4-bed in Magodo",75000000,"Calm estate with a gate.","🏡"],
   ["ikeja","Duplex in Ikeja GRA",95000000,"Leafy roads near the airport.","🏡"],
   ["vi","Apartment in Victoria Island",180000000,"City lights from your window.","🏙️"],
   ["chevron","Smart home on Chevron Drive",250000000,"Lights and doors from your phone.","🏠"],
   ["oniru","Terrace in Oniru",350000000,"A short walk to the beach.","🏖️"],
   ["ikoyi","Penthouse in Ikoyi",600000000,"Top floor, private lift.","🌆"],
   ["banana","Mansion on Banana Island",1500000000,"Where the big boys stay.","🏰"],
   ["eko","Waterfront villa in Eko Atlantic",3000000000,"Sea view and your own jetty.","🏝️"],
   ["palace","Royal palace",10000000000,"The biggest home in the game.","👑"]
  ].forEach(function (h) { HOUSES.push({ id: h[0], n: h[1], p: h[2], d: h[3] }); IC[h[0]] = h[4]; });
  HOUSES.sort(function (a, b) { return a.p - b.p; });

  if (P === "house") {
    var render = function () {
      list("list", HOUSES, function (x) { return D.house === x.id; }, function (x) {
        var old = HOUSES.find(function (h) { return h.id === D.house; });
        if (old) D.money += Math.round(old.p * 0.7);
        D.money -= x.p; D.house = x.id; save(); render();
      });
    };
    render();
  }
  if (P === "home") home();   // show the name of a new house on the home page
})();
