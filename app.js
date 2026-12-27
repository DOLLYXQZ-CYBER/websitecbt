var SES=null;try{SES=localStorage.getItem("ll_session")}catch(e){}
if(document.body.dataset.page!=="login"&&!SES){location.replace("login.html")}
var KEY="ll_data_"+(SES||"x"),D={name:SES||"Guest",skin:"#8D5524",hair:"#1b1b1b",shirt:"#F7B500",money:3000000,gems:0,house:null,cars:[],chat:[]};
try{var s=JSON.parse(localStorage.getItem(KEY));if(s)for(var k in s)D[k]=s[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
function N(n){return "₦"+n.toLocaleString("en-NG")}
var HOUSES=[{id:"room",n:"Room in Mushin",p:2000000,d:"Small, cheap and close to the danfo stop."},{id:"flat",n:"2-bed flat in Yaba",p:25000000,d:"Near the tech hub, with a short ride to the mainland action."},{id:"sur",n:"3-bed in Surulere",p:40000000,d:"Roomy family home near the stadium and good food."},{id:"lek",n:"Duplex in Lekki",p:120000000,d:"Gated estate on the Island with space for several cars."}];
var CARS=[{id:"keke",n:"Keke Napep",p:1500000,d:"Tight streets are no problem."},{id:"camry",n:"Used Toyota Camry",p:6000000,d:"The classic Lagos workhorse."},{id:"rx",n:"Lexus RX",p:25000000,d:"Smooth ride over Third Mainland."},{id:"g",n:"G-Wagon",p:150000000,d:"You will be noticed."}];
var BOTS=["Tunde","Ada","Bisi","Emeka"];
function avatar(sz){return '<svg width="'+sz+'" height="'+sz*1.25+'" viewBox="0 0 160 200" role="img" aria-label="Your avatar"><path d="M30 200c0-45 22-62 50-62s50 17 50 62z" fill="'+D.shirt+'"/><rect x="68" y="108" width="24" height="34" rx="8" fill="'+D.skin+'"/><circle cx="80" cy="76" r="40" fill="'+D.skin+'"/><path d="M40 72c0-30 18-44 40-44s40 14 40 44c-10-16-24-22-40-22s-30 6-40 22z" fill="'+D.hair+'"/><circle cx="66" cy="80" r="4" fill="#26282B"/><circle cx="94" cy="80" r="4" fill="#26282B"/><path d="M68 96q12 10 24 0" stroke="#26282B" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'}
var P=document.body.dataset.page,L=[["index.html","home","Home"],["world3d.html","world","World"],["avatar.html","avatar","Avatar"],["house.html","house","House"],["cars.html","cars","Garage"],["shop.html","shop","Shop"],["taxi.html","taxi","Taxi"],["chat.html","chat","Chat"],["play.html","play","Play"]];
if(P!=="login")document.body.insertAdjacentHTML("afterbegin",'<header class="top"><div class="in"><a class="logo" href="index.html">Lagos Life</a><nav aria-label="Main">'+L.map(function(l){return '<a href="'+l[0]+'"'+(l[1]===(/^(snake|whot|ludo|chess)$/.test(P)?"play":P)?' class="on" aria-current="page"':'')+'>'+l[2]+'</a>'}).join("")+'</nav><span class="cash" id="gems"></span><span class="cash" id="cash"></span><button class="out" id="out">Log out</button></div></header>');
function cash(){var c=document.getElementById("cash");if(c)c.textContent=N(D.money)}cash();
function showGems(){var g=document.getElementById("gems");if(g)g.textContent="💎 "+(D.gems||0)}showGems();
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
var LINES=["Wetin dey happen? How far?","Third Mainland was crazy today.","Anybody know a good spot in Surulere?","Una don see the new BRT route?","Hustle no dey end o.","Lekki traffic is a whole lifestyle.","Come chop later, the suya is ready."];
if(P==="chat"){
 $("who").innerHTML=BOTS.map(function(b){return "<span>"+b+"</span>"}).join("");
 function show(){$("log").innerHTML=D.chat.map(function(m){return '<div class="msg'+(m.me?" me":"")+'"><b>'+esc(m.n)+"</b>"+esc(m.t)+"</div>"}).join("");$("log").scrollTop=1e9}
 function add(n,t,me){D.chat.push({n:n,t:t,me:me});D.chat=D.chat.slice(-50);save();show()}
 $("f").onsubmit=function(e){e.preventDefault();var t=$("t").value.trim();if(!t)return;$("t").value="";add(D.name,t,true);
  setTimeout(function(){var b=BOTS[Math.floor(Math.random()*4)],h=HOUSES.find(function(x){return x.id===D.house}),l=LINES[Math.floor(Math.random()*LINES.length)];
  if(h&&Math.random()<.4)l="Nice, I hear you stay in "+h.n.split(" in ").pop()+"!";add(b,l,false)},900)};
 if(!D.chat.length)add("Ada","Welcome to the Lagos Life lobby, "+D.name+"!",false);show();
}

if(P==="snake"){
 function pshow(){$("plog").innerHTML=D.chat.map(function(m){return '<div class="msg'+(m.me?" me":"")+'"><b>'+esc(m.n)+"</b>"+esc(m.t)+"</div>"}).join("");$("plog").scrollTop=1e9}
 function padd(n,t,me){D.chat.push({n:n,t:t,me:me});D.chat=D.chat.slice(-50);save();pshow()}
 function psend(){var t=$("pmsg").value.trim();if(!t)return;$("pmsg").value="";padd(D.name,t,true);
  setTimeout(function(){padd(BOTS[Math.floor(Math.random()*4)],LINES[Math.floor(Math.random()*LINES.length)],false)},900)}
 $("psend").onclick=psend;
 $("pmsg").addEventListener("keydown",function(e){if(e.key==="Enter")psend()});
 if(!D.chat.length)padd("Ada","Welcome to the Lagos Life lobby, "+D.name+"!",false);pshow();
 var PJ={4:25,13:46,27:5,33:49,40:3,42:63,43:18,50:69,54:31,62:81,66:45,74:92,76:58,89:53,99:41};
 var pb=$("board"),proll=$("roll"),pst=$("status"),ppos,pbusy;
 function pbuild(){pb.innerHTML="";
  for(var r=0;r<10;r++)for(var c=0;c<10;c++){
   var br=9-r,n=br*10+(br%2===0?c+1:10-c),cell=document.createElement("div");
   cell.className="pl-cell"+(PJ[n]?(PJ[n]>n?" l":" s"):"");cell.dataset.n=n;cell.textContent=n;
   if(PJ[n]){var t=document.createElement("span");t.className="pl-tag";t.textContent=(PJ[n]>n?"▲":"▼")+PJ[n];cell.appendChild(t)}
   pb.appendChild(cell)}}
 function pdraw(){
  Array.prototype.forEach.call(pb.querySelectorAll(".pl-tok"),function(t){t.remove()});
  [["you",ppos.you],["bot",ppos.bot]].forEach(function(a){
   var cell=pb.querySelector('[data-n="'+Math.max(a[1],1)+'"]'),t=document.createElement("span");
   t.className="pl-tok "+a[0];cell.appendChild(t)})}
 function pmove(who){
  var d=1+Math.floor(Math.random()*6),p=ppos[who]+d;
  if(p>100)p=ppos[who];
  if(PJ[p])p=PJ[p];
  ppos[who]=p;pdraw();return d}
 function pnew(){ppos={you:0,bot:0};pbusy=false;proll.disabled=false;pst.textContent="Your turn.";pbuild();pdraw()}
 function pfinish(who){
  pbusy=true;proll.disabled=true;
  if(who==="you"){D.gems=(D.gems||0)+10;save();showGems();pst.textContent="You won! +10 diamonds."}
  else pst.textContent="The computer won. Try again."}
 proll.onclick=function(){
  if(pbusy)return;pbusy=true;proll.disabled=true;
  var d=pmove("you");pst.textContent="You rolled "+d+".";
  if(ppos.you===100)return pfinish("you");
  setTimeout(function(){
   var e=pmove("bot");pst.textContent="You rolled "+d+". Computer rolled "+e+".";
   if(ppos.bot===100)return pfinish("bot");
   pbusy=false;proll.disabled=false},800)};
 $("reset").onclick=pnew;
 pnew();
}

if(P==="whot"){(function(){
 var SY={o:"●",t:"▲",c:"✚",q:"■",s:"★"},NM={o:"circle",t:"triangle",c:"cross",q:"square",s:"star"};
 var SET={o:[1,2,3,4,5,7,8,10,11,12,13,14],t:[1,2,3,4,5,7,8,10,11,12,13,14],c:[1,2,3,5,7,10,11,13,14],q:[1,2,3,5,7,10,11,13,14],s:[1,2,3,4,5,7,8]};
 var SPECIAL=[1,2,5,8,14],deck,pile,hand,turn,need,over,pend;
 function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
 function build(){var d=[];for(var s in SET)SET[s].forEach(function(n){d.push({s:s,n:n})});for(var i=0;i<5;i++)d.push({s:"w",n:20});return shuffle(d)}
 function top(){return pile[pile.length-1]}
 function label(c){return c.n===20?"Whot":SY[c.s]+c.n}
 function draw(who,k){for(var i=0;i<k;i++){if(!deck.length){var t=pile.pop();deck=shuffle(pile);pile=[t];if(!deck.length)return}hand[who].push(deck.pop())}}
 function ok(c){if(c.n===20)return true;if(need)return c.s===need;var t=top();return c.s===t.s||c.n===t.n}
 function render(msg){
  $("wbot").textContent="Computer has "+hand.bot.length+" card"+(hand.bot.length===1?"":"s")+".";
  $("wdeck").textContent=deck.length;
  var t=top();$("wtop").className="w-card s-"+t.s;$("wtop").textContent=label(t);
  $("wneed").textContent=need?"Asked for: "+SY[need]+" "+NM[need]:"";
  $("wstatus").textContent=over?msg:(msg||"")+(turn==="you"?" Your turn.":"");
  var h=$("whand");h.innerHTML="";
  hand.you.forEach(function(c,i){
   var b=document.createElement("button");b.className="w-card s-"+c.s;b.textContent=label(c);
   b.setAttribute("aria-label",c.n===20?"Whot card":NM[c.s]+" "+c.n);
   b.disabled=over||turn!=="you"||pend!==null||!ok(c);
   b.onclick=function(){choose(i)};h.appendChild(b)});
  $("wmarket").disabled=over||turn!=="you"||pend!==null;
 }
 function choose(i){
  if(over||turn!=="you"||!ok(hand.you[i]))return;
  if(hand.you[i].n===20){
   pend=i;var p=$("wpick");p.hidden=false;p.innerHTML="";
   Object.keys(SY).forEach(function(s){var b=document.createElement("button");b.className="btn";b.textContent=SY[s]+" "+NM[s];
    b.onclick=function(){var k=pend;pend=null;p.hidden=true;play("you",k,s)};p.appendChild(b)});
   render("Pick a shape.");return}
  play("you",i)}
 function play(who,i,shape){
  var c=hand[who].splice(i,1)[0],opp=who==="you"?"bot":"you",extra=false,msg="";
  pile.push(c);need=null;
  if(c.n===20){need=shape;msg=", asking for "+NM[shape]}
  else if(c.n===2){draw(opp,2);extra=true;msg=": opponent picks 2"}
  else if(c.n===5){draw(opp,3);extra=true;msg=": opponent picks 3"}
  else if(c.n===14){draw(opp,1);extra=true;msg=": general market, opponent picks 1"}
  else if(c.n===1||c.n===8){extra=true;msg=": play again"}
  var text=(who==="you"?"You":"Computer")+" played "+label(c)+msg+".";
  if(!hand[who].length){finish(who,text);return}
  if(hand[who].length===1)text+=" Last card!";
  turn=extra?who:opp;render(text);next()}
 function next(){if(turn==="bot"&&!over)setTimeout(bot,900)}
 function bot(){
  var h=hand.bot,pick=-1,i;
  for(i=0;i<h.length;i++)if(h[i].n!==20&&ok(h[i])&&SPECIAL.indexOf(h[i].n)>-1){pick=i;break}
  if(pick<0)for(i=0;i<h.length;i++)if(h[i].n!==20&&ok(h[i])){pick=i;break}
  if(pick<0)for(i=0;i<h.length;i++)if(h[i].n===20){pick=i;break}
  if(pick<0){draw("bot",1);turn="you";render("Computer went to market.");return}
  var shape;
  if(h[pick].n===20){var cnt={};h.forEach(function(c,k){if(k!==pick&&c.s!=="w")cnt[c.s]=(cnt[c.s]||0)+1});
   shape=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0]||"o"}
  play("bot",pick,shape)}
 function finish(who,text){
  over=true;
  if(who==="you"){D.gems=(D.gems||0)+10;save();showGems();render(text+" You won! +10 diamonds.")}
  else render(text+" The computer won. Try again.")}
 $("wmarket").onclick=function(){if(over||turn!=="you"||pend!==null)return;draw("you",1);turn="bot";render("You went to market.");next()};
 function start(){
  deck=build();hand={you:[],bot:[]};draw("you",6);draw("bot",6);
  var c;while(true){c=deck.pop();if(c.n===20||SPECIAL.indexOf(c.n)>-1){deck.unshift(c);continue}break}
  pile=[c];need=null;over=false;pend=null;turn="you";$("wpick").hidden=true;render("New game.")}
 $("wnew").onclick=start;start();
})()}

if(P==="ludo"){(function(){
 var TR=[];function seg(r,c,dr,dc,n){for(var i=0;i<n;i++)TR.push([r+dr*i,c+dc*i])}
 seg(6,1,0,1,5);seg(5,6,-1,0,6);seg(0,7,0,1,2);seg(1,8,1,0,5);seg(6,9,0,1,6);seg(7,14,1,0,2);
 seg(8,13,0,-1,5);seg(9,8,1,0,6);seg(14,7,0,-1,2);seg(13,6,-1,0,5);seg(8,5,0,-1,6);seg(7,0,-1,0,2);
 var OFF={you:0,bot:26},SAFE=[0,8,13,21,26,34,39,47],
 YARD={you:[[2,2],[2,3],[3,2],[3,3]],bot:[[11,11],[11,12],[12,11],[12,12]]},
 T,turn,rolled,over,note,CL={};
 function mark(l,k){l.forEach(function(x){var q=x[0]+","+x[1];CL[q]=(CL[q]||"")+" "+k})}
 mark(TR,"t");SAFE.forEach(function(a){mark([TR[a]],"sf")});mark([TR[0]],"sy");mark([TR[26]],"sb");
 mark([[7,1],[7,2],[7,3],[7,4],[7,5]],"hy");mark([[7,9],[7,10],[7,11],[7,12],[7,13]],"hb");
 mark(YARD.you,"ya");mark(YARD.bot,"yb");mark([[7,6]],"fy");mark([[7,8]],"fb");mark([[7,7]],"ct");
 function cellOf(w,i){var r=T[w][i];
  if(r<0)return YARD[w][i];
  if(r<=50)return TR[(OFF[w]+r)%52];
  if(r<56)return w==="you"?[7,r-50]:[7,14-(r-50)];
  return w==="you"?[7,6]:[7,8]}
 function movable(w,i,d){var r=T[w][i];return r<0?d===6:(r<56&&r+d<=56)}
 function any(w,d){return [0,1,2,3].some(function(i){return movable(w,i,d)})}
 function rnd(){return 1+Math.floor(Math.random()*6)}
 function render(){var bd=$("lboard"),cells=[],cnt={},rr,cc,k;bd.innerHTML="";
  for(rr=0;rr<15;rr++)for(cc=0;cc<15;cc++){var e=document.createElement("div"),c=CL[rr+","+cc];
   if(!c)c=(rr<6&&cc<6)?" qy":(rr>8&&cc>8)?" qb":((rr<6&&cc>8)||(rr>8&&cc<6))?" qn":" ct";
   e.className="l-c"+c;cells.push(e)}
  ["you","bot"].forEach(function(w){T[w].forEach(function(r,i){var p=cellOf(w,i),q=p[0]*15+p[1];(cnt[q]=cnt[q]||[]).push([w,i])})});
  Object.keys(cnt).forEach(function(q){cnt[q].forEach(function(x){var w=x[0],i=x[1],b=document.createElement("button");
   b.className="l-tok "+w+(cnt[q].length>1?" m":"");b.textContent=i+1;
   b.setAttribute("aria-label",(w==="you"?"Your":"Computer")+" token "+(i+1));
   var can=w==="you"&&turn==="you"&&rolled&&!over&&movable("you",i,rolled);b.disabled=!can;
   if(can){b.className+=" go";b.onclick=function(){moveYou(i)}}
   cells[Number(q)].appendChild(b)})});
  cells.forEach(function(e){bd.appendChild(e)});
  var fy=T.you.filter(function(r){return r===56}).length,fb=T.bot.filter(function(r){return r===56}).length;
  $("lscore").textContent="Home: you "+fy+"/4, computer "+fb+"/4";
  $("lroll").disabled=over||turn!=="you"||!!rolled;
  $("lstatus").textContent=(note||"")+(over?"":(turn==="you"?(rolled?" Pick a token to move.":" Your turn: roll the dice."):" Computer is playing..."))}
 function apply(w,i,d){var r=T[w][i],nr=r<0?0:r+d,cap=false,o=w==="you"?"bot":"you";T[w][i]=nr;
  if(nr<=50){var a=(OFF[w]+nr)%52;
   if(SAFE.indexOf(a)<0)T[o].forEach(function(x,k){if(x>=0&&x<=50&&(OFF[o]+x)%52===a){T[o][k]=-1;cap=true}})}
  return cap||nr===56||d===6}
 function chk(){var f=function(r){return r===56};
  if(T.you.every(f)){over=true;D.gems=(D.gems||0)+15;save();showGems();note="You won! +15 diamonds."}
  else if(T.bot.every(f)){over=true;note="The computer won. Try again."}}
 function moveYou(i){if(over||turn!=="you"||!rolled||!movable("you",i,rolled))return;
  var d=rolled,ex;rolled=0;ex=apply("you",i,d);note="You moved token "+(i+1)+".";chk();
  if(!over&&!ex)turn="bot";render();if(!over&&turn==="bot")setTimeout(botGo,800)}
 function botGo(){if(over)return;var d=rnd(),best=-1,bs=-1;
  [0,1,2,3].forEach(function(i){if(!movable("bot",i,d))return;var r=T.bot[i],nr=r<0?0:r+d,s=r<0?50:nr;
   if(nr===56)s=100;
   else if(nr<=50){var a=(OFF.bot+nr)%52;
    if(SAFE.indexOf(a)>-1)s+=10;
    else if(T.you.some(function(x){return x>=0&&x<=50&&(OFF.you+x)%52===a}))s+=80}
   if(s>bs){bs=s;best=i}});
  if(best<0){note="Computer rolled "+d+". No move.";if(d!==6)turn="you";render();if(turn==="bot")setTimeout(botGo,900);return}
  var ex=apply("bot",best,d);note="Computer rolled "+d+" and moved token "+(best+1)+".";chk();
  if(!over&&!ex)turn="you";render();if(!over&&turn==="bot")setTimeout(botGo,900)}
 $("lroll").onclick=function(){if(over||turn!=="you"||rolled)return;var d=rnd();
  if(!any("you",d)){note="You rolled "+d+". No move.";if(d!==6)turn="bot";render();if(turn==="bot")setTimeout(botGo,900);return}
  rolled=d;note="You rolled "+d+".";render()};
 function newGame(){T={you:[-1,-1,-1,-1],bot:[-1,-1,-1,-1]};turn="you";rolled=0;over=false;note="New game.";render()}
 $("lnew").onclick=newGame;newGame();
})()}

if(P==="chess"){(function(){
 var GL={wK:"♔",wQ:"♕",wR:"♖",wB:"♗",wN:"♘",wP:"♙",bK:"♚",bQ:"♛",bR:"♜",bB:"♝",bN:"♞",bP:"♟"},
 NMS={K:"king",Q:"queen",R:"rook",B:"bishop",N:"knight",P:"pawn"},
 VAL={P:100,N:320,B:330,R:500,Q:900,K:0},
 KD=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],
 ND=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],
 S,sel=null,targets=[],over=false,msg="";
 function start(){var b=new Array(64).fill(null),bk="RNBQKBNR".split("");
  for(var c=0;c<8;c++){b[c]="b"+bk[c];b[8+c]="bP";b[48+c]="wP";b[56+c]="w"+bk[c]}
  return {b:b,t:"w",c:{wK:1,wQ:1,bK:1,bQ:1},ep:-1}}
 function att(b,s,by){var r=s>>3,c=s&7,i,d,rr,cc,p,pr=by==="w"?r+1:r-1;
  if(pr>=0&&pr<8){if(c>0&&b[pr*8+c-1]===by+"P")return true;if(c<7&&b[pr*8+c+1]===by+"P")return true}
  for(i=0;i<8;i++){d=ND[i];rr=r+d[0];cc=c+d[1];if(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===by+"N")return true;
   d=KD[i];rr=r+d[0];cc=c+d[1];if(rr>=0&&rr<8&&cc>=0&&cc<8&&b[rr*8+cc]===by+"K")return true}
  for(i=0;i<8;i++){d=KD[i];var dg=d[0]!==0&&d[1]!==0;rr=r+d[0];cc=c+d[1];
   while(rr>=0&&rr<8&&cc>=0&&cc<8){p=b[rr*8+cc];if(p){if(p[0]===by&&(p[1]==="Q"||(dg?p[1]==="B":p[1]==="R")))return true;break}rr+=d[0];cc+=d[1]}}
  return false}
 function gen(S){var b=S.b,t=S.t,o=t==="w"?"b":"w",m=[],s,p,r,c,i,d,rr,cc,to,q;
  for(s=0;s<64;s++){p=b[s];if(!p||p[0]!==t)continue;r=s>>3;c=s&7;q=p[1];
   if(q==="P"){var dr=t==="w"?-1:1,sr=t==="w"?6:1,pr=t==="w"?0:7;
    to=s+dr*8;if(!b[to]){m.push({f:s,t:to,p:r+dr===pr});if(r===sr&&!b[to+dr*8])m.push({f:s,t:to+dr*8})}
    for(var dc=-1;dc<=1;dc+=2){cc=c+dc;if(cc<0||cc>7)continue;to=(r+dr)*8+cc;
     if(b[to]&&b[to][0]===o)m.push({f:s,t:to,p:r+dr===pr});else if(to===S.ep)m.push({f:s,t:to,e:1})}}
   else if(q==="N"||q==="K"){var DD=q==="N"?ND:KD;
    for(i=0;i<8;i++){rr=r+DD[i][0];cc=c+DD[i][1];if(rr<0||rr>7||cc<0||cc>7)continue;to=rr*8+cc;if(!b[to]||b[to][0]===o)m.push({f:s,t:to})}
    if(q==="K"){var h=t==="w"?56:0;if(s===h+4&&!att(b,s,o)){
     if(S.c[t+"K"]&&b[h+7]===t+"R"&&!b[h+5]&&!b[h+6]&&!att(b,h+5,o)&&!att(b,h+6,o))m.push({f:s,t:h+6,k:1});
     if(S.c[t+"Q"]&&b[h]===t+"R"&&!b[h+1]&&!b[h+2]&&!b[h+3]&&!att(b,h+3,o)&&!att(b,h+2,o))m.push({f:s,t:h+2,k:2})}}}
   else{for(i=0;i<8;i++){d=KD[i];var dg=d[0]!==0&&d[1]!==0;if((q==="B"&&!dg)||(q==="R"&&dg))continue;rr=r+d[0];cc=c+d[1];
    while(rr>=0&&rr<8&&cc>=0&&cc<8){to=rr*8+cc;if(b[to]){if(b[to][0]===o)m.push({f:s,t:to});break}m.push({f:s,t:to});rr+=d[0];cc+=d[1]}}}}
  return m}
 function make(S,m){var b=S.b.slice(),p=b[m.f],t=S.t,c={wK:S.c.wK,wQ:S.c.wQ,bK:S.c.bK,bQ:S.c.bQ},ep=-1;
  b[m.t]=m.p?t+"Q":p;b[m.f]=null;
  if(m.e)b[(m.f>>3)*8+(m.t&7)]=null;
  if(m.k===1){b[m.f+1]=b[m.f+3];b[m.f+3]=null}
  if(m.k===2){b[m.f-1]=b[m.f-4];b[m.f-4]=null}
  if(p[1]==="K"){c[t+"K"]=0;c[t+"Q"]=0}
  if(m.f===0||m.t===0)c.bQ=0;if(m.f===7||m.t===7)c.bK=0;if(m.f===56||m.t===56)c.wQ=0;if(m.f===63||m.t===63)c.wK=0;
  if(p[1]==="P"&&Math.abs(m.t-m.f)===16)ep=(m.f+m.t)/2;
  return {b:b,t:t==="w"?"b":"w",c:c,ep:ep}}
 function inCheck(S){return att(S.b,S.b.indexOf(S.t+"K"),S.t==="w"?"b":"w")}
 function legal(S){var o=S.t==="w"?"b":"w";return gen(S).filter(function(m){var n=make(S,m);return !att(n.b,n.b.indexOf(S.t+"K"),o)})}
 function ev(S){var v=0;for(var s=0;s<64;s++){var p=S.b[s];if(!p)continue;var r=s>>3,c=s&7,q=p[1],
  x=VAL[q]+((q==="N"||q==="B"||q==="P"||q==="Q")?(7-Math.abs(r-3.5)-Math.abs(c-3.5))*3:0);v+=p[0]==="w"?x:-x}
  return S.t==="w"?v:-v}
 function nm(S,d,a,b){var ms=legal(S);if(!ms.length)return inCheck(S)?-99999-d:0;if(!d)return ev(S);
  for(var i=0;i<ms.length;i++){var v=-nm(make(S,ms[i]),d-1,-b,-a);if(v>=b)return b;if(v>a)a=v}return a}
 function pick(S){var ms=legal(S),best=null,bv=-1e9;
  ms.forEach(function(m){var v=-nm(make(S,m),1,-1e9,1e9)+Math.random()*12;if(v>bv){bv=v;best=m}});return best}
 function after(by){var ms=legal(S);
  if(!ms.length){over=true;
   if(inCheck(S)){if(by==="w"){D.gems=(D.gems||0)+20;save();showGems();msg="Checkmate! You win. +20 diamonds."}else msg="Checkmate. The computer wins."}
   else msg="Stalemate. It is a draw."}
  else msg=inCheck(S)?"Check!":"";
  render()}
 function render(){var bd=$("cboard");bd.innerHTML="";
  for(var s=0;s<64;s++){var r=s>>3,c=s&7,b=document.createElement("button"),p=S.b[s];
   b.className="c-sq "+((r+c)%2?"d":"l")+(s===sel?" sel":"")+(targets.indexOf(s)>-1?" tg":"");
   if(p){b.textContent=GL[p]+"\uFE0E";b.className+=" "+p[0]}
   b.setAttribute("aria-label",String.fromCharCode(97+c)+(8-r)+(p?" "+(p[0]==="w"?"white ":"black ")+NMS[p[1]]:" empty"));
   b.onclick=(function(s){return function(){click(s)}})(s);bd.appendChild(b)}
  $("cstatus").textContent=over?msg:(S.t==="w"?"Your move (white). ":"Computer is thinking... ")+msg}
 function click(s){if(over||S.t!=="w")return;var p=S.b[s];
  if(sel!==null&&targets.indexOf(s)>-1){var m=legal(S).filter(function(x){return x.f===sel&&x.t===s})[0];sel=null;targets=[];
   S=make(S,m);after("w");if(!over)setTimeout(bot,500);return}
  if(p&&p[0]==="w"){sel=s;targets=legal(S).filter(function(x){return x.f===s}).map(function(x){return x.t})}else{sel=null;targets=[]}
  render()}
 function bot(){if(over)return;var m=pick(S);if(!m)return;S=make(S,m);after("b")}
 function newGame(){S=start();sel=null;targets=[];over=false;msg="";render()}
 $("cnew").onclick=newGame;newGame();
})()}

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
