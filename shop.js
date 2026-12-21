(function(){
  "use strict";
  var outfits=[
    {id:"lagos_gold",name:"Lagos Gold Tee",type:"Streetwear",price:25000,color:"#F7B500",icon:"👕",desc:"A bright Lagos-inspired everyday look."},
    {id:"island_blue",name:"Island Blue Tee",type:"Streetwear",price:35000,color:"#2878B8",icon:"👕",desc:"Cool blue for a relaxed Island day."},
    {id:"mainland_red",name:"Mainland Red Tee",type:"Streetwear",price:40000,color:"#C0392B",icon:"👕",desc:"A bold red look for the city."},
    {id:"purple_vibe",name:"Purple Vibe Hoodie",type:"Hoodies",price:65000,color:"#7651A8",icon:"🧥",desc:"A little colour, a lot of confidence."},
    {id:"fresh_white",name:"Fresh White Shirt",type:"Smart wear",price:30000,color:"#F2F2EC",icon:"👔",desc:"A clean classic for any occasion."},
    {id:"teal_classic",name:"Teal Classic Tee",type:"Streetwear",price:45000,color:"#0E6F73",icon:"👕",desc:"A Lagos Life favourite in deep teal."},
    {id:"black_hood",name:"Midnight Hoodie",type:"Hoodies",price:85000,color:"#24272B",icon:"🧥",desc:"A dark, laid-back premium hoodie."},
    {id:"pink_cloud",name:"Pink Cloud Hoodie",type:"Hoodies",price:80000,color:"#E78FB3",icon:"🧥",desc:"Soft colour with a bold street feel."},
    {id:"cream_hood",name:"Cream Oversized Hoodie",type:"Hoodies",price:95000,color:"#D9CDB5",icon:"🧥",desc:"Relaxed oversized comfort."},
    {id:"royal_jersey",name:"Royal Blue Jersey",type:"Sportswear",price:70000,color:"#1749B5",icon:"🥅",desc:"Match-day energy for your avatar."},
    {id:"red_jersey",name:"Red Match Jersey",type:"Sportswear",price:70000,color:"#B51F35",icon:"🥅",desc:"A bold football-inspired kit."},
    {id:"green_jersey",name:"Lagos Green Jersey",type:"Sportswear",price:75000,color:"#13834A",icon:"🥅",desc:"Green colours for a winning mood."},
    {id:"gold_jersey",name:"Golden Champion Kit",type:"Sportswear",price:110000,color:"#D9A51B",icon:"🥇",desc:"A premium champion look."},
    {id:"black_suit",name:"Black Executive Suit",type:"Smart wear",price:180000,color:"#17191D",icon:"🤵🏽",desc:"A sharp formal look for big occasions."},
    {id:"navy_suit",name:"Navy Business Suit",type:"Smart wear",price:175000,color:"#263B65",icon:"🤵🏽",desc:"Smart, calm and professional."},
    {id:"wine_suit",name:"Wine Red Suit",type:"Smart wear",price:195000,color:"#68263C",icon:"🤵🏽",desc:"A statement look for special nights."},
    {id:"agbada_white",name:"Royal White Agbada",type:"Traditional",price:220000,color:"#F0EBDD",icon:"🥻",desc:"A graceful traditional celebration fit."},
    {id:"agbada_blue",name:"Blue Senator Agbada",type:"Traditional",price:210000,color:"#254E86",icon:"🥻",desc:"A modern traditional style."},
    {id:"aso_oke",name:"Aso-Oke Celebration",type:"Traditional",price:250000,color:"#9C6B32",icon:"👘",desc:"A rich woven-inspired occasion look."},
    {id:"ankara",name:"Ankara Street Fit",type:"Traditional",price:135000,color:"#B64D2E",icon:"👘",desc:"A colourful Lagos-inspired print look."},
    {id:"lemon_set",name:"Lemon Summer Set",type:"Casual",price:90000,color:"#D5D64A",icon:"🩳",desc:"Bright and easy for sunny days."},
    {id:"sky_set",name:"Sky Blue Tracksuit",type:"Casual",price:125000,color:"#78B7D9",icon:"🏃🏽",desc:"Comfortable matching set."},
    {id:"charcoal_set",name:"Charcoal Tracksuit",type:"Casual",price:130000,color:"#4A5058",icon:"🏃🏽",desc:"A clean athletic everyday fit."},
    {id:"orange_bomber",name:"Sunset Bomber Jacket",type:"Jackets",price:145000,color:"#D96B2B",icon:"🧥",desc:"A standout jacket for the night."},
    {id:"denim_jacket",name:"Classic Denim Jacket",type:"Jackets",price:155000,color:"#426A9B",icon:"🧥",desc:"A timeless denim-inspired layer."},
    {id:"olive_jacket",name:"Olive Utility Jacket",type:"Jackets",price:150000,color:"#66734A",icon:"🧥",desc:"A rugged utility style."},
    {id:"lavender_tee",name:"Lavender Premium Tee",type:"Streetwear",price:50000,color:"#A78BC7",icon:"👕",desc:"A fresh premium colour."},
    {id:"orange_tee",name:"Orange Pop Tee",type:"Streetwear",price:45000,color:"#E77C2C",icon:"👕",desc:"Bring a little sunshine to the streets."},
    {id:"forest_hood",name:"Forest Green Hoodie",type:"Hoodies",price:90000,color:"#285D48",icon:"🧥",desc:"Deep green with a relaxed fit."},
    {id:"silver_fit",name:"Silver Night Fit",type:"Premium",price:300000,color:"#9CA6B2",icon:"✨",desc:"A limited premium look for the city."},
    {id:"diamond_fit",name:"Diamond VIP Outfit",type:"Premium",price:450000,color:"#6CC7C7",icon:"💎",desc:"The top-floor Lagos Life fashion statement."}
  ];
  if(!Array.isArray(D.clothesOwned))D.clothesOwned=[];
  var grid=document.getElementById("outfitGrid"),msg=document.getElementById("shopMessage"),search=document.getElementById("outfitSearch"),filters=document.getElementById("shopFilters"),active="All";
  var categories=["All","Streetwear","Hoodies","Sportswear","Smart wear","Traditional","Casual","Jackets","Premium"];
  function money(n){return "₦"+Number(n).toLocaleString("en-NG")}
  function owned(item){return D.clothesOwned.indexOf(item.id)!==-1}
  function drawAvatar(){var a=document.getElementById("shopAvatar");if(a&&typeof avatar==="function")a.innerHTML=avatar(180);var w=document.getElementById("shopWearing");if(w)w.textContent=D.outfitEquipped||"Your current look";var c=document.getElementById("shopCash");if(c)c.textContent=money(D.money||0)}
  function drawFilters(){filters.innerHTML="";categories.forEach(function(cat){var b=document.createElement("button");b.type="button";b.className="shop-filter"+(active===cat?" active":"");b.textContent=cat;b.onclick=function(){active=cat;drawFilters();draw()};filters.appendChild(b)})}
  function draw(){drawAvatar();var q=(search.value||"").toLowerCase().trim();var list=outfits.filter(function(x){return(active==="All"||x.type===active)&&(!q||(x.name+" "+x.type+" "+x.desc).toLowerCase().indexOf(q)>-1)});document.getElementById("outfitCount").textContent=list.length+" styles · "+D.clothesOwned.length+" owned";grid.innerHTML="";
    if(!list.length){grid.innerHTML='<div class="shop-empty">No outfits found. Try another search or category.</div>';return;}
    list.forEach(function(item){var has=owned(item),wearing=D.outfitEquipped===item.id||(D.shirt===item.color&&!D.outfitEquipped);var card=document.createElement("article");card.className="shop-item shop-item-new"+(wearing?" is-wearing":"");card.innerHTML='<div class="shop-item-art shop-art-new" style="--outfit-color:'+item.color+'"><span class="shop-clothes-icon">'+item.icon+'</span><span class="shop-art-label">LAGOS LIFE</span><span class="shop-colour" style="--outfit-color:'+item.color+'"></span></div><div class="shop-item-info"><div class="shop-item-meta"><span class="shop-item-type">'+item.type+'</span>'+(has?'<span class="shop-owned-tag">OWNED</span>':'')+'</div><h3>'+item.name+'</h3><p>'+item.desc+'</p><strong class="shop-price">'+money(item.price)+'</strong></div>';
      var b=document.createElement("button");b.type="button";b.className="btn shop-buy";
      if(wearing){b.textContent="Currently wearing ✓";b.disabled=true;}
      else if(has){b.textContent="Wear outfit";b.onclick=function(){D.shirt=item.color;D.outfitEquipped=item.id;save();msg.textContent="You are now wearing "+item.name+".";draw()};}
      else{b.textContent="Buy outfit · "+money(item.price);b.disabled=Number(D.money||0)<item.price;b.onclick=function(){if(Number(D.money||0)<item.price){msg.textContent="You need "+money(item.price-Number(D.money||0))+" more to buy this outfit.";return;}D.money=Number(D.money||0)-item.price;D.clothesOwned.push(item.id);D.shirt=item.color;D.outfitEquipped=item.id;save();if(typeof cash==="function")cash();msg.textContent="Purchased! "+item.name+" is now yours.";draw()};}
      card.appendChild(b);grid.appendChild(card);
    });
  }
  var saved=localStorage.getItem("lagosLifeTheme");document.body.setAttribute("data-theme",saved==="dark"?"dark":"light");
  search.addEventListener("input",draw);drawFilters();draw();
})();
