let API_KEY = localStorage.getItem("OPENROUTER_API_KEY");
const apiModal = document.getElementById("apiModal");

if (!API_KEY) {
  apiModal.style.display = "flex";
}

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("text");
const toggleBtn = document.getElementById("themeToggle");

/* ---------- UI helpers ---------- */
function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = "msg " + sender;
  div.textContent = text;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function addTyping() {
  const div = document.createElement("div");
  div.className = "msg bot typing-indicator";
  div.innerHTML = `
    <div class="typing">
      <span></span><span></span><span></span>
    </div>
  `;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function removeTyping() {
  const typing = document.querySelector(".typing-indicator");
  if (typing) typing.remove();
}

/* ---------- Send message ---------- */
async function send() {
  if (!API_KEY) {
    apiModal.style.display = "flex";
    return;
  }

  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, "user");
  input.value = "";

  addTyping();

  try {
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "Chatbot GitHub Project"
      },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();
    removeTyping();

    if (data.reply) {
      addMessage(data.reply, "bot");
    } else {
      addMessage("❌ Invalid response from server", "bot");
    }

  } catch (err) {
    removeTyping();
    addMessage("❌ Could not reach server", "bot");
    console.error(err);
  }
}

/* ---------- Enter key support ---------- */
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") send();
});

/* ---------- Theme toggle ---------- */
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggleBtn.textContent =
    document.body.classList.contains("light") ? "☀️" : "🌙";
});

/* ---------- Save API key ---------- */
function saveApiKey() {
  const key = document.getElementById("apiKeyInput").value.trim();
  if (!key) {
    alert("Please enter a valid OpenRouter API key");
    return;
  }

  localStorage.setItem("OPENROUTER_API_KEY", key);
  API_KEY = key;
  apiModal.style.display = "none";
}
