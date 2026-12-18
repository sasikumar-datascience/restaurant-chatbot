// Simple rule-based restaurant chatbot.
// In the original project this assistant was powered by IBM Watson Assistant
// via REST API; this rebuilt version keeps the same intents (menu, timings,
// location, booking, order) with a lightweight keyword matcher so it runs
// anywhere without API keys.

const intents = [
  { keywords: ["menu", "food", "dish", "eat", "biryani", "dosa"],
    reply: "Our popular dishes: Masala Dosa ₹120, Chicken Biryani ₹220, Paneer Butter Masala ₹240 and Filter Coffee ₹40." },
  { keywords: ["time", "open", "close", "timing", "hours"],
    reply: "We are open every day from 8 AM to 10 PM." },
  { keywords: ["location", "address", "where"],
    reply: "We are located in Chennai. Visit us any day between 8 AM and 10 PM!" },
  { keywords: ["book", "table", "reserve", "reservation"],
    reply: "Sure! Please share your name, date, time and number of guests, and we will reserve your table." },
  { keywords: ["order", "delivery", "takeaway"],
    reply: "You can order for takeaway or delivery. Tell me the dish name and quantity to get started." },
  { keywords: ["price", "cost", "rate"],
    reply: "Dosa ₹120, Biryani ₹220, Paneer Butter Masala ₹240, Filter Coffee ₹40." },
  { keywords: ["hi", "hello", "hey"],
    reply: "Hello! Welcome to Spice Garden. Ask me about our menu, timings, location or table booking." },
  { keywords: ["thank"],
    reply: "You are welcome! Hope to see you soon at Spice Garden." },
];

function getBotReply(message) {
  const text = message.toLowerCase();
  for (const intent of intents) {
    if (intent.keywords.some((word) => text.includes(word))) return intent.reply;
  }
  return "Sorry, I did not understand that. You can ask me about menu, timings, location, booking or ordering.";
}

const toggle = document.getElementById("chat-toggle");
const box = document.getElementById("chat-box");
const messages = document.getElementById("chat-messages");
const input = document.getElementById("chat-input");
const send = document.getElementById("chat-send");

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

toggle.addEventListener("click", () => {
  box.hidden = !box.hidden;
  if (!box.hidden && messages.children.length === 0) {
    addMessage("Hello! Welcome to Spice Garden. How can I help you?", "bot");
  }
});

function handleSend() {
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  setTimeout(() => addMessage(getBotReply(text), "bot"), 300);
}

send.addEventListener("click", handleSend);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleSend();
});
