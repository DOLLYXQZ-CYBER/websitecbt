// Simple rule-based helper. This is not a real AI chatbot.
const assistant = {
  price: "",
  payment: "",
  duration: "",
  email: "tobilobasalawu04@gmail.com",
  whatsapp: "2348136150914"
};
const byId = id => document.getElementById(id);

function addMessage(text,isUser=false) {
  const p = document.createElement("p");
  p.textContent = text;
  if (isUser) p.className = "user";
  byId("assistantMessages").append(p);
  byId("assistantMessages").scrollTop = byId("assistantMessages").scrollHeight;
}

function getReply(question) {
  const q = question.toLowerCase();
  if (/\b(hi|hello|hey|good morning|good afternoon)\b/.test(q))
    return "Hello! Welcome to TobilobaTech Advert Center. I can help with directory listings and advertising enquiries.";
  if (/price|cost|how much|fee|charge/.test(q))
    return assistant.price || "Advertising is a paid service. Prices depend on the placement and campaign details. Please contact us on WhatsApp for a quote.";
  if (/advert|promot|feature|sponsor/.test(q))
    return "We offer standard business listings, featured placements and custom promotion enquiries. All promotional placements are paid and agreed before publication.";
  if (/submit|send|require|need|list my business/.test(q))
    return "Prepare your business name, category, short description, website or social link and contact email. Submissions are reviewed before publication.";
  if (/pay|payment|transfer/.test(q))
    return assistant.payment || "Please request the official payment instructions directly from TobilobaTech after agreeing on the advert details. Do not send payment to an unverified account.";
  if (/duration|how long|days|week/.test(q))
    return assistant.duration || "The campaign duration is agreed before an advert is published. Contact us for available options.";
  if (/contact|whatsapp|email|number/.test(q))
    return "WhatsApp: 0813 615 0914. Email: " + assistant.email;
  if (/website|site|directory|category/.test(q))
    return "Browse the directory by category or use the search bar to find shopping, technology, fashion, entertainment, food, travel, education and more.";
  if (/about|tobiloba/.test(q))
    return "TobilobaTech Advert Center is a website discovery directory with paid advertising opportunities for businesses.";
  return "I don't have that information yet. Please contact our team on WhatsApp and we'll help with your enquiry.";
}

function askAssistant(message) {
  const q = message.trim();
  if (!q) return;
  addMessage(q,true);
  addMessage(getReply(q));
  byId("assistantInput").value = "";
}

byId("assistantForm").addEventListener("submit",event => {
  event.preventDefault();
  askAssistant(byId("assistantInput").value);
});

["Advertising prices","How do I advertise?","What details should I send?","Contact details"].forEach(label => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click",() => askAssistant(label));
  byId("assistantQuick").append(button);
});

byId("assistantOpen").addEventListener("click",() => {
  byId("assistant").hidden = false;
  byId("assistantOpen").hidden = true;
  byId("assistantOpen").setAttribute("aria-expanded","true");
  byId("assistantInput").focus();
});
byId("assistantClose").addEventListener("click",() => {
  byId("assistant").hidden = true;
  byId("assistantOpen").hidden = false;
  byId("assistantOpen").setAttribute("aria-expanded","false");
});
addMessage("Hello! Welcome to TobilobaTech Advert Center. Ask me about our websites, paid advertising, submissions or contact details.");
