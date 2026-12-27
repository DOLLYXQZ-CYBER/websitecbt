/* Extra garage vehicles. Load after app.js. t = 3D shape, col = paint colour */
(function () {
  var looks = { keke: ["keke", 0xf7b500], camry: ["sedan", 0x8d99a6], rx: ["suv", 0x7a0f1d], g: ["box", 0x111214] };
  CARS.forEach(function (c) { if (looks[c.id]) { c.t = looks[c.id][0]; c.col = looks[c.id][1]; } });
  [["corolla","Toyota Corolla",9000000,"sedan",0xdfe3e8],["hilux","Toyota Hilux",30000000,"pickup",0x2f4858],
   ["benz","Mercedes C300",45000000,"sedan",0x0b1f3a],["prado","Land Cruiser Prado",90000000,"suv",0xf2f2f2],
   ["porsche","Porsche 911",180000000,"sport",0xd9a404],["rolls","Rolls-Royce Phantom",600000000,"sedan",0x1c1030],
   ["lambo","Lamborghini",700000000,"sport",0x5fbf1f],
   ["okada","Okada",600000,"bike",0xb3121d],["scooter","Scooter",900000,"bike",0x18a999],
   ["cruiser","Cruiser Bike",4000000,"bike",0x15161a],["dirt","Dirt Bike",5000000,"bike",0xff6a00],
   ["super","Super Bike",12000000,"bike",0x1247d6],
   ["heli","Helicopter",2000000000,"heli",0xc0182b],["yacht","Yacht",3500000000,"yacht",0xffffff],
   ["jet","Private Jet",5000000000,"jet",0xf4f6f8]
  ].forEach(function (v) { CARS.push({ id: v[0], n: v[1], p: v[2], t: v[3], col: v[4], d: "" }); });
})();
