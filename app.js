var SES=null;try{SES=localStorage.getItem("ll_session")}catch(e){}
if(document.body.dataset.page!=="login"&&!SES){location.replace("login.html")}
var KEY="ll_data_"+(SES||"x"),D={name:SES||"Guest",skin:"#8D5524",hair:"#1b1b1b",shirt:"#F7B500",money:3000000,house:null,cars:[],chat:[]};
try{var s=JSON.parse(localStorage.getItem(KEY));if(s)for(var k in s)D[k]=s[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
function N(n){return "₦"+n.toLocaleString("en-NG")}
var HOUSES=[{id:"room",n:"Room in Mushin",p:2000000,d:"Small, cheap and close to the danfo stop."},{id:"flat",n:"2-bed flat in Yaba",p:25000000,d:"Near the tech hub, with a short ride to the mainland action."},{id:"sur",n:"3-bed in Surulere",p:40000000,d:"Roomy family home near the stadium and good food."},{id:"lek",n:"Duplex in Lekki",p:120000000,d:"Gated estate on the Island with space for several cars."}];
var CARS=[{id:"keke",n:"Keke Napep",p:1500000,d:"Tight streets are no problem."},{id:"camry",n:"Used Toyota Camry",p:6000000,d:"The classic Lagos workhorse."},{id:"rx",n:"Lexus RX",p:25000000,d:"Smooth ride over Third Mainland."},{id:"g",n:"G-Wagon",p:150000000,d:"You will be noticed."}];
var BOTS=["Tunde","Ada","Bisi","Emeka"];
function avatar(sz){return '<svg width="'+sz+'" height="'+sz*1.25+'" viewBox="0 0 160 200" role="img" aria-label="Your avatar"><path d="M30 200c0-45 22-62 50-62s50 17 50 62z" fill="'+D.shirt+'"/><rect x="68" y="108" width="24" height="34" rx="8" fill="'+D.skin+'"/><circle cx="80" cy="76" r="40" fill="'+D.skin+'"/><path d="M40 72c0-30 18-44 40-44s40 14 40 44c-10-16-24-22-40-22s-30 6-40 22z" fill="'+D.hair+'"/><circle cx="66" cy="80" r="4" fill="#26282B"/><circle cx="94" cy="80" r="4" fill="#26282B"/><path d="M68 96q12 10 24 0" stroke="#26282B" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'}
var P=document.body.dataset.page,L=[["index.html","home","Home"],["world.html","world","World"],["avatar.html","avatar","Avatar"],["house.html","house","House"],["cars.html","cars","Garage"],["chat.html","chat","Chat"]];
if(P!=="login")document.body.insertAdjacentHTML("afterbegin",'<header class="top"><div class="in"><a class="logo" href="index.html">Lagos Life</a><nav aria-label="Main">'+L.map(function(l){return '<a href="'+l[0]+'"'+(l[1]===P?' class="on" aria-current="page"':'')+'>'+l[2]+'</a>'}).join("")+'</nav><span class="cash" id="cash"></span><button class="out" id="out">Log out</button></div></header>');
function cash(){var c=document.getElementById("cash");if(c)c.textContent=N(D.money)}cash();
function esc(t){var d=document.createElement("div");d.textContent=t;return d.innerHTML}
var $=function(i){return document.getElementById(i)};
if(P==="home"){
 function home(){$("av").innerHTML=avatar(150);$("nm").textContent="Welcome, "+D.name;var h=HOUSES.find(function(x){return x.id===D.house});$("st").textContent=(h?"You live in a "+h.n+". ":"You have no home yet. ")+"Cars owned: "+D.cars.length+".";cash()}
 $("work").onclick=function(){D.money+=250000;save();home()};home();
}
if(P==="avatar"){
 var SK=["#F1C27D","#C68642","#8D5524","#5C3A1E"],HR=["#1b1b1b","#4a2c10","#B8860B","#C0392B"],SH=["#F7B500","#0E6F73","#C0392B","#5B3FA0","#FFFFFF"];
 function sw(id,arr,key){$(id).innerHTML="";arr.forEach(function(c){var b=document.createElement("button");b.className="sw";b.style.background=c;b.setAttribute("aria-label",key+" "+c);b.setAttribute("aria-pressed",D[key]===c);b.onclick=function(){D[key]=c;save();draw()};$(id).appendChild(b)})}
 function draw(){$("av").innerHTML=avatar(170);sw("sk",SK,"skin");sw("hr",HR,"hair");sw("sh",SH,"shirt")}
 $("nm").value=D.name;$("nm").oninput=function(){D.name=this.value.trim()||"Guest";save()};draw();
}
var IC={room:"🏚️",flat:"🏢",sur:"🏡",lek:"🏰",keke:"🛺",camry:"🚗",rx:"🚙",g:"🚘"};
function list(id,items,own,buy){
 $(id).innerHTML="";items.forEach(function(x){var o=own(x),c=document.createElement("div");c.className="card"+(o?" owned":"");
 c.innerHTML='<div class="ic">'+(IC[x.id]||"")+"</div><h3>"+x.n+"</h3><p>"+x.d+'</p><div class="price">'+N(x.p)+"</div>";
 var b=document.createElement("button");b.className="btn";b.style.marginTop="10px";
 if(o){b.disabled=true;b.textContent="Owned"}else{b.textContent="Buy";b.disabled=D.money<x.p;b.onclick=function(){buy(x)}}
 c.appendChild(b);$(id).appendChild(c)});cash()}
if(P==="house"){
 function hs(){list("list",HOUSES,function(x){return D.house===x.id},function(x){var old=HOUSES.find(function(h){return h.id===D.house});if(old)D.money+=Math.round(old.p*.7);D.money-=x.p;D.house=x.id;save();hs()})}
 hs();
}
if(P==="cars"){
 function cs(){list("list",CARS,function(x){return D.cars.indexOf(x.id)>-1},function(x){D.money-=x.p;D.cars.push(x.id);save();cs()})}
 cs();
}
if(P==="chat"){
 var LINES=["Wetin dey happen? How far?","Third Mainland was crazy today.","Anybody know a good spot in Surulere?","Una don see the new BRT route?","Hustle no dey end o.","Lekki traffic is a whole lifestyle.","Come chop later, the suya is ready."];
 $("who").innerHTML=BOTS.map(function(b){return "<span>"+b+"</span>"}).join("");
 function show(){$("log").innerHTML=D.chat.map(function(m){return '<div class="msg'+(m.me?" me":"")+'"><b>'+esc(m.n)+"</b>"+esc(m.t)+"</div>"}).join("");$("log").scrollTop=1e9}
 function add(n,t,me){D.chat.push({n:n,t:t,me:me});D.chat=D.chat.slice(-50);save();show()}
 $("f").onsubmit=function(e){e.preventDefault();var t=$("t").value.trim();if(!t)return;$("t").value="";add(D.name,t,true);
  setTimeout(function(){var b=BOTS[Math.floor(Math.random()*4)],h=HOUSES.find(function(x){return x.id===D.house}),l=LINES[Math.floor(Math.random()*LINES.length)];
  if(h&&Math.random()<.4)l="Nice, I hear you stay in "+h.n.split(" in ").pop()+"!";add(b,l,false)},900)};
 if(!D.chat.length)add("Ada","Welcome to the Lagos Life lobby, "+D.name+"!",false);show();
}

if(P==="world"){
 var B=[{n:"House",u:"house.html",x:6,y:8,w:26,h:24,c:"#C0392B"},{n:"Garage",u:"cars.html",x:68,y:8,w:26,h:24,c:"#5B3FA0"},{n:"Chat lounge",u:"chat.html",x:6,y:66,w:26,h:24,c:"#0E6F73"},{n:"Market (work a shift)",x:68,y:66,w:26,h:24,c:"#9A6B00"}];
 var map=$("map"),me=$("me"),en=$("enter"),px=50,py=52,tg=null,keys={},dir={x:0,y:0},near=null,last=0;
 me.innerHTML=avatar(60)+'<span id="car"></span>';
 if(D.cars.length)$("car").textContent="🚗";
 B.forEach(function(b){var e=document.createElement("div");e.className="b";e.textContent=b.n;e.style.cssText="left:"+b.x+"%;top:"+b.y+"%;width:"+b.w+"%;height:"+b.h+"%;background-color:"+b.c;map.insertBefore(e,me)});
 [[40,30],[60,45],[45,60],[38,88],[62,92],[50,6],[94,50],[4,50]].forEach(function(t){var e=document.createElement("span");e.className="tree";e.textContent="🌴";e.style.left=t[0]+"%";e.style.top=t[1]+"%";map.insertBefore(e,me)});
 function step(t){var dt=Math.min((t-last)/1000,.1);last=t;var sp=D.cars.length?34:18,dx=dir.x,dy=dir.y;
  if(keys.ArrowLeft||keys.a)dx-=1;if(keys.ArrowRight||keys.d)dx+=1;if(keys.ArrowUp||keys.w)dy-=1;if(keys.ArrowDown||keys.s)dy+=1;
  if(dx||dy)tg=null;else if(tg){var ex=tg.x-px,ey=tg.y-py,d=Math.hypot(ex,ey);if(d<1)tg=null;else{dx=ex/d;dy=ey/d}}
  var m=Math.hypot(dx,dy);if(m){px+=dx/m*sp*dt;py+=dy/m*sp*dt}
  px=Math.max(4,Math.min(96,px));py=Math.max(14,Math.min(98,py));
  me.style.left=px+"%";me.style.top=py+"%";
  near=B.find(function(b){return px>b.x-3&&px<b.x+b.w+3&&py>b.y&&py<b.y+b.h+14});
  en.hidden=!near;if(near)en.textContent=near.u?"Enter "+near.n:"Work a shift (+₦250,000)";
  requestAnimationFrame(step)}
 requestAnimationFrame(function(t){last=t;step(t)});
 function go(){if(!near)return;if(near.u)location.href=near.u;else{D.money+=250000;save();cash()}}
 en.onclick=go;
 addEventListener("keydown",function(e){if(/INPUT|TEXTAREA/.test(e.target.tagName))return;var k=e.key.length===1?e.key.toLowerCase():e.key;if(k==="Enter"&&near){go();return}if(/^Arrow/.test(k)||"wasd".indexOf(k)>-1){keys[k]=1;e.preventDefault()}});
 addEventListener("keyup",function(e){var k=e.key.length===1?e.key.toLowerCase():e.key;delete keys[k]});
 map.addEventListener("pointerdown",function(e){var r=map.getBoundingClientRect();tg={x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100}});
 document.querySelectorAll(".dpad button").forEach(function(b){var v=b.dataset.d.split(",").map(Number);
  b.addEventListener("pointerdown",function(e){e.preventDefault();dir={x:v[0],y:v[1]}});
  ["pointerup","pointerleave","pointercancel"].forEach(function(n){b.addEventListener(n,function(){dir={x:0,y:0}})})});
}

var out=$("out");if(out)out.onclick=function(){try{localStorage.removeItem("ll_session")}catch(e){}location.href="login.html"};
var h1=document.querySelector("main>h1");if(h1){var w=document.createElement("div");w.className="ph";h1.parentNode.insertBefore(w,h1);w.appendChild(h1);var sb=w.nextElementSibling;if(sb&&sb.classList.contains("sub"))w.appendChild(sb)}
if(P==="login"){
 if(SES)location.replace("index.html");
 var mode="in";
 function hash(u,p){var t=u+"::"+p;if(window.crypto&&crypto.subtle){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")})}return Promise.resolve(btoa(unescape(encodeURIComponent(t))))}
 function users(){try{return JSON.parse(localStorage.getItem("ll_users"))||{}}catch(e){return {}}}
 function tab(m){mode=m;$("ti").setAttribute("aria-pressed",m==="in");$("tu").setAttribute("aria-pressed",m==="up");$("go").textContent=m==="in"?"Log in":"Create account";$("msg").textContent="";$("p").autocomplete=m==="in"?"current-password":"new-password"}
 $("ti").onclick=function(){tab("in")};$("tu").onclick=function(){tab("up")};
 $("lf").onsubmit=function(e){e.preventDefault();var u=$("u").value.trim().toLowerCase(),p=$("p").value,m=$("msg");
  if(u.length<3||!/^[a-z0-9_]+$/.test(u)){m.textContent="Use 3 to 20 letters, numbers or underscores for your username.";return}
  if(p.length<6){m.textContent="Your password needs at least 6 characters.";return}
  hash(u,p).then(function(h){var us=users();
   if(mode==="up"){if(us[u]){m.textContent="That username is taken. Try another or log in.";return}us[u]=h}
   else if(us[u]!==h){m.textContent="Wrong username or password.";return}
   try{localStorage.setItem("ll_users",JSON.stringify(us));localStorage.setItem("ll_session",u)}catch(err){m.textContent="Your browser blocked saving. Allow site storage and try again.";return}
   location.href="index.html"})};
}
