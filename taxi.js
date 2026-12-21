(function(){
  var routes=[
    {from:"Ikeja City Mall",to:"Maryland",distance:"6.5 km",fare:85000},
    {from:"Yaba Market",to:"Surulere",distance:"5.2 km",fare:72000},
    {from:"Lekki Phase 1",to:"Victoria Island",distance:"7.8 km",fare:110000},
    {from:"Ojuelegba",to:"Lagos Island",distance:"8.1 km",fare:125000},
    {from:"Agege",to:"Ikeja",distance:"6.0 km",fare:80000},
    {from:"Festac Town",to:"Mile 2",distance:"4.4 km",fare:65000},
    {from:"Ikorodu",to:"Maryland",distance:"13.2 km",fare:155000},
    {from:"Ajah",to:"Lekki Phase 1",distance:"9.0 km",fare:120000}
  ];
  var trip=null,phase="idle",completed=Number(D.taxiTrips||0),lastIndex=-1;
  var $=function(id){return document.getElementById(id)};
  var cashEl=$("taxiCash"),countEl=$("tripCount"),vehicleEl=$("taxiVehicle"),action=$("taxiAction"),skip=$("taxiSkip"),message=$("taxiMessage");
  function money(n){return "₦"+Number(n).toLocaleString("en-NG")}
  function vehicle(){
    var owned=D.cars||[];
    if(owned.indexOf("keke")>-1)return "Keke Napep";
    if(owned.indexOf("camry")>-1)return "Toyota Camry";
    if(owned.indexOf("rx")>-1)return "Lexus RX";
    if(owned.indexOf("g")>-1)return "G-Wagon";
    return "Company taxi";
  }
  function stats(){cashEl.textContent=money(D.money);countEl.textContent=completed;vehicleEl.textContent=vehicle()}
  function setIdle(){
    phase="idle";trip=null;
    $("routeTitle").textContent="Ready for a passenger?";
    $("pickupName").textContent="Choose a trip";$("dropoffName").textContent="Your destination";
    $("fareAmount").textContent="₦—";$("routeDistance").textContent="—";
    $("routeIcon").textContent="🧍🏽";message.textContent="Tap “Find passenger” to get your next job.";
    action.textContent="Find passenger";skip.disabled=true;
  }
  function findTrip(){
    var i=Math.floor(Math.random()*routes.length);
    if(routes.length>1&&i===lastIndex)i=(i+1)%routes.length;
    lastIndex=i;trip=routes[i];phase="pickup";
    $("routeTitle").textContent="Passenger waiting!";
    $("pickupName").textContent=trip.from;$("dropoffName").textContent=trip.to;
    $("fareAmount").textContent=money(trip.fare);$("routeDistance").textContent=trip.distance;
    $("routeIcon").textContent="🚕";message.textContent="You have accepted a passenger. Pick them up to begin the trip.";
    action.textContent="Pick up passenger";skip.disabled=false;
  }
  function completeTrip(){
    phase="dropoff";message.textContent="Passenger is in the car. Drive safely to "+trip.to+" and complete the trip.";
    $("routeTitle").textContent="Passenger on board";$("routeIcon").textContent="🛣️";
    action.textContent="Complete trip";
  }
  function payFare(){
    D.money+=trip.fare;D.gems=(D.gems||0)+2;completed++;D.taxiTrips=completed;save();stats();if(typeof showGems==="function")showGems();
    phase="paid";message.textContent="Trip completed! You earned "+money(trip.fare)+" and +2 💎 diamonds. Nice driving!";
    $("routeTitle").textContent="Fare collected!";$("routeIcon").textContent="🎉";
    action.textContent="Find another passenger";skip.disabled=true;
  }
  action.addEventListener("click",function(){
    if(phase==="idle"||phase==="paid"){findTrip();return;}
    if(phase==="pickup"){completeTrip();return;}
    if(phase==="dropoff"){payFare();return;}
  });
  skip.addEventListener("click",function(){if(phase==="pickup"){setIdle();message.textContent="Trip skipped. Find another passenger whenever you're ready.";}});
  var theme=localStorage.getItem("lagosLifeTheme");document.body.setAttribute("data-theme",theme==="dark"?"dark":"light");
  stats();setIdle();
})();
