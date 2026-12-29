// TobilobaTech Advert Center - frontend directory demo.

const websites = [
  {name:"Jumia",category:"Shopping",description:"Shop electronics, fashion and everyday products.",url:"https://www.jumia.com.ng"},
  {name:"Konga",category:"Shopping",description:"Explore electronics, appliances and more.",url:"https://www.konga.com"},
  {name:"Amazon",category:"Shopping",description:"Shop products from around the world.",url:"https://www.amazon.com"},
  {name:"AliExpress",category:"Shopping",description:"Discover products from international sellers.",url:"https://www.aliexpress.com"},
  {name:"Temu",category:"Shopping",description:"Explore a wide range of products.",url:"https://www.temu.com"},
  {name:"eBay",category:"Shopping",description:"Browse new and pre-owned products.",url:"https://www.ebay.com"},
  {name:"Etsy",category:"Shopping",description:"Find handmade and creative products.",url:"https://www.etsy.com"},
  {name:"Samsung",category:"Technology",description:"Explore devices and technology.",url:"https://www.samsung.com"},
  {name:"Apple",category:"Technology",description:"Explore Apple products and services.",url:"https://www.apple.com"},
  {name:"HP",category:"Technology",description:"Computers, printers and accessories.",url:"https://www.hp.com"},
  {name:"Lenovo",category:"Technology",description:"Laptops and computing products.",url:"https://www.lenovo.com"},
  {name:"Dell",category:"Technology",description:"Computers and business technology.",url:"https://www.dell.com"},
  {name:"Slot",category:"Technology",description:"Phones, computers and accessories.",url:"https://slot.ng"},
  {name:"SHEIN",category:"Fashion",description:"Discover fashion and accessories.",url:"https://www.shein.com"},
  {name:"Nike",category:"Fashion",description:"Sportswear, shoes and accessories.",url:"https://www.nike.com"},
  {name:"Adidas",category:"Fashion",description:"Sports fashion and footwear.",url:"https://www.adidas.com"},
  {name:"Zara",category:"Fashion",description:"Modern fashion and clothing.",url:"https://www.zara.com"},
  {name:"ASOS",category:"Fashion",description:"Fashion and lifestyle collections.",url:"https://www.asos.com"},
  {name:"Netflix",category:"Entertainment",description:"Movies, documentaries and TV series.",url:"https://www.netflix.com"},
  {name:"Prime Video",category:"Entertainment",description:"Discover movies and television shows.",url:"https://www.primevideo.com"},
  {name:"YouTube",category:"Entertainment",description:"Videos, music and entertainment.",url:"https://www.youtube.com"},
  {name:"Showmax",category:"Entertainment",description:"Movies, series and entertainment.",url:"https://www.showmax.com"},
  {name:"Disney+",category:"Entertainment",description:"Discover movies and original shows.",url:"https://www.disneyplus.com"},
  {name:"Crunchyroll",category:"Entertainment",description:"Anime series and films.",url:"https://www.crunchyroll.com"},
  {name:"Spotify",category:"Music",description:"Music, podcasts and playlists.",url:"https://www.spotify.com"},
  {name:"Audiomack",category:"Music",description:"Discover African and international music.",url:"https://audiomack.com"},
  {name:"Boomplay",category:"Music",description:"Music streaming and playlists.",url:"https://www.boomplay.com"},
  {name:"Apple Music",category:"Music",description:"Discover music and artists.",url:"https://music.apple.com"},
  {name:"Chowdeck",category:"Food",description:"Explore food delivery services.",url:"https://chowdeck.com"},
  {name:"Glovo",category:"Food",description:"Food and delivery services.",url:"https://glovoapp.com"},
  {name:"Uber Eats",category:"Food",description:"Discover restaurants and food delivery.",url:"https://www.ubereats.com"},
  {name:"Bolt",category:"Transport",description:"Explore ride and transport services.",url:"https://bolt.eu"},
  {name:"inDrive",category:"Transport",description:"Discover transportation services.",url:"https://indrive.com"},
  {name:"Uber",category:"Transport",description:"Explore ride services.",url:"https://www.uber.com"},
  {name:"Wakanow",category:"Travel",description:"Discover flights and travel services.",url:"https://www.wakanow.com"},
  {name:"Booking.com",category:"Travel",description:"Explore hotels and accommodation.",url:"https://www.booking.com"},
  {name:"Airbnb",category:"Travel",description:"Discover accommodation around the world.",url:"https://www.airbnb.com"},
  {name:"Expedia",category:"Travel",description:"Explore travel and holiday services.",url:"https://www.expedia.com"},
  {name:"Coursera",category:"Education",description:"Online courses and learning.",url:"https://www.coursera.org"},
  {name:"Udemy",category:"Education",description:"Learn new skills online.",url:"https://www.udemy.com"},
  {name:"Khan Academy",category:"Education",description:"Free educational resources.",url:"https://www.khanacademy.org"},
  {name:"edX",category:"Education",description:"Online learning and courses.",url:"https://www.edx.org"},
  {name:"W3Schools",category:"Education",description:"Learn web development and programming.",url:"https://www.w3schools.com"},
  {name:"Jobberman",category:"Jobs",description:"Explore employment opportunities.",url:"https://www.jobberman.com"},
  {name:"LinkedIn",category:"Jobs",description:"Professional networking and careers.",url:"https://www.linkedin.com"},
  {name:"Fiverr",category:"Jobs",description:"Discover freelance services.",url:"https://www.fiverr.com"},
  {name:"Upwork",category:"Jobs",description:"Freelance work and professional services.",url:"https://www.upwork.com"},
  {name:"Steam",category:"Gaming",description:"Discover PC games.",url:"https://store.steampowered.com"},
  {name:"PlayStation",category:"Gaming",description:"Explore PlayStation games and services.",url:"https://www.playstation.com"},
  {name:"Xbox",category:"Gaming",description:"Discover Xbox gaming.",url:"https://www.xbox.com"},
  {name:"Epic Games",category:"Gaming",description:"Discover games and game development.",url:"https://store.epicgames.com"},
  {name:"Facebook",category:"Social Media",description:"Connect with people and communities.",url:"https://www.facebook.com"},
  {name:"Instagram",category:"Social Media",description:"Photos, videos and social discovery.",url:"https://www.instagram.com"},
  {name:"TikTok",category:"Social Media",description:"Short videos and entertainment.",url:"https://www.tiktok.com"},
  {name:"X",category:"Social Media",description:"News, conversations and updates.",url:"https://x.com"},
  {name:"Snapchat",category:"Social Media",description:"Connect through photos and videos.",url:"https://www.snapchat.com"},
  {name:"Namecheap",category:"Web Services",description:"Domains and web services.",url:"https://www.namecheap.com"},
  {name:"Hostinger",category:"Web Services",description:"Website hosting and domains.",url:"https://www.hostinger.com"},
  {name:"GoDaddy",category:"Web Services",description:"Domains and website services.",url:"https://www.godaddy.com"},
  {name:"Cloudflare",category:"Web Services",description:"Internet infrastructure and security.",url:"https://www.cloudflare.com"},
  {name:"Canva",category:"Design",description:"Create graphics and designs.",url:"https://www.canva.com"},
  {name:"Figma",category:"Design",description:"Design websites and interfaces.",url:"https://www.figma.com"},
  {name:"Adobe",category:"Design",description:"Creative software and tools.",url:"https://www.adobe.com"},
  {name:"ChatGPT",category:"AI & Productivity",description:"AI assistant for learning and productivity.",url:"https://chatgpt.com"},
  {name:"Gemini",category:"AI & Productivity",description:"Google AI assistant.",url:"https://gemini.google.com"},
  {name:"Claude",category:"AI & Productivity",description:"AI assistant and productivity tools.",url:"https://claude.ai"},
  {name:"Perplexity",category:"AI & Productivity",description:"AI-powered information discovery.",url:"https://www.perplexity.ai"}
];

// FEATURED BUSINESSES
// AgroFarmz replaces TobilobaTech here.
const featured = [
  {
    name: "AgroFarmz",
    category: "Agriculture",
    description: "Explore AgroFarmz online.",
    url: "https://agrofarmz.netlify.app",
    featured: true
  }
];

const $ = id => document.getElementById(id);

let activeCategory = "All";
let searchTerm = "";

function safeHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// CREATE WEBSITE CARDS
function makeCard(item, isFeatured = false) {
  const card = document.createElement("article");
  card.className = "business-card" + (isFeatured ? " featured-card" : "");

  const top = document.createElement("div");
  top.className = "card-top";

  const img = document.createElement("img");
  img.className = "site-icon";
  img.alt = "";
  img.loading = "lazy";
  img.src = "https://www.google.com/s2/favicons?domain=" +
    encodeURIComponent(safeHost(item.url)) + "&sz=128";

  img.onerror = () => {
    img.hidden = true;
  };

  const label = document.createElement("span");
  label.className = isFeatured ? "paid-badge" : "category-label";
  label.textContent = isFeatured ? "FEATURED" : item.category;

  top.append(img, label);

  const title = document.createElement("h3");
  title.textContent = item.name;

  const desc = document.createElement("p");
  desc.textContent = item.description;

  const link = document.createElement("a");
  link.className = "visit-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Visit website ↗";

  card.append(top, title, desc, link);

  return card;
}

// DISPLAY FEATURED BUSINESSES
function renderFeatured() {
  const grid = $("featuredGrid");

  grid.replaceChildren();

  featured.forEach(item => {
    grid.append(makeCard(item, true));
  });
}

// DISPLAY WEBSITE DIRECTORY
function renderDirectory() {
  const grid = $("directoryGrid");

  grid.replaceChildren();

  const results = websites.filter(item => {
    const categoryOK =
      activeCategory === "All" || item.category === activeCategory;

    const haystack =
      `${item.name} ${item.category} ${item.description}`.toLowerCase();

    return categoryOK && haystack.includes(searchTerm);
  });

  $("resultCount").textContent = `${results.length} results`;
  $("emptyState").hidden = results.length !== 0;

  results.forEach(item => {
    grid.append(makeCard(item));
  });
}

// RECENTLY ADDED WEBSITES
function renderRecent() {
  const grid = $("recentGrid");

  grid.replaceChildren();

  websites.slice(-4).reverse().forEach(item => {
    grid.append(makeCard(item));
  });
}

// CATEGORY FILTERS
function renderFilters() {
  const container = $("categoryFilters");

  const categories = [
    "All",
    ...new Set(websites.map(item => item.category))
  ];

  container.replaceChildren();

  categories.forEach(category => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = category;

    button.classList.toggle("active", category === activeCategory);

    button.setAttribute(
      "aria-pressed",
      String(category === activeCategory)
    );

    button.addEventListener("click", () => {
      activeCategory = category;

      renderFilters();
      renderDirectory();

      $("directory").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    container.append(button);
  });
}

// SEARCH
$("searchForm").addEventListener("submit", event => {
  event.preventDefault();

  searchTerm = $("searchInput").value.trim().toLowerCase();
  activeCategory = "All";

  renderFilters();
  renderDirectory();

  $("directory").scrollIntoView({
    behavior: "smooth"
  });
});

$("searchInput").addEventListener("input", () => {
  searchTerm = $("searchInput").value.trim().toLowerCase();
  activeCategory = "All";

  renderFilters();
  renderDirectory();
});

// WEBSITE STATISTICS AND FOOTER YEAR
$("siteTotal").textContent = websites.length + "+";
$("year").textContent = new Date().getFullYear();

// ========================================
// BUSINESS SUBMISSION TO WHATSAPP
// ========================================

const businessForm = $("businessForm");

// Your WhatsApp number with Nigeria country code.
// Do not put the first zero in this number.
const whatsappNumber = "2348136150914";

if (businessForm) {
  const submitButton =
    businessForm.querySelector('button[type="submit"]');

  const formNote =
    businessForm.querySelector(".form-note");

  if (submitButton) {
    submitButton.textContent = "Continue to WhatsApp";
  }

  if (formNote) {
    formNote.textContent =
      "WhatsApp will open with your details filled in. " +
      "Review the message and tap Send. " +
      "Advertising and featured placements are paid services.";
  }

  businessForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!businessForm.reportValidity()) {
      return;
    }

    const data = Object.fromEntries(
      new FormData(businessForm).entries()
    );

    const message = [
      "Hello TobilobaTech Advert Center!",
      "",
      "I want to submit my business for listing.",
      "",
      `Business Name: ${data.businessName}`,
      `Category: ${data.category}`,
      `Website / Social Link: ${data.link || "Not provided"}`,
      `Description: ${data.description}`,
      `Contact Email: ${data.email}`,
      "",
      "Please send me the available advertising packages and next steps.",
      "",
      "I understand that featured placements and advertising are paid services.",
      "I also understand that submission does not guarantee publication."
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    const whatsappTab = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    // If the browser blocks a new tab, use the current tab.
    if (!whatsappTab) {
      window.location.href = whatsappURL;
    }

    const formMessage = $("formMessage");

    if (formMessage) {
      formMessage.textContent =
        "Your submission is ready in WhatsApp. " +
        "Review the details and tap Send to deliver it.";
    }
  });
}

// MOBILE NAVIGATION
$("menuToggle").addEventListener("click", () => {
  $("mainNav").classList.toggle("open");
});

$("mainNav").querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    $("mainNav").classList.remove("open");
  });
});

// INITIALIZE WEBSITE
renderFeatured();
renderFilters();
renderDirectory();
renderRecent();
