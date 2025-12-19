const express = require("express");
const cors = require("cors");

// node-fetch (CommonJS safe)
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const app = express();

app.use(cors({
  origin: "*",
  methods: ["POST"],
  allowedHeaders: ["Content-Type", "Authorization", "HTTP-Referer", "X-Title"]
}));

app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    // ✅ req is available ONLY here
    const apiKey = req.headers.authorization?.replace("Bearer ", "");

    if (!apiKey) {
      return res.json({ reply: "❌ API key missing" });
    }

    const userMessage = req.body.message;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": req.headers["http-referer"] || "http://localhost",
          "X-Title": "Jarvis 0.1"
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [{ role: "user", content: userMessage }]
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      return res.json({ reply: "❌ " + data.error.message });
    }

    res.json({
      reply: data.choices[0].message.content
    });

  } catch (err) {
    console.error(err);
    res.json({ reply: "❌ Server error" });
  }
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
