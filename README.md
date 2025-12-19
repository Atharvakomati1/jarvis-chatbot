# Jarvis 0.1 – AI Chatbot (OpenRouter)

A ChatGPT-style AI chatbot built with HTML, CSS, JavaScript, and Node.js,
using OpenRouter API.

## Features
- ChatGPT-like full-page UI
- Light/Dark mode
- Typing animation
- Enter-to-send
- User-provided API key (secure)
- No API keys stored in repo

## How to Run Locally

### Backend
```bash
cd backend
npm install
node server.js
## Frontend

```bash
cd frontend
python -m http.server 5500
## Security

- API key is entered by the user
- Stored only in browser localStorage
- Backend does not store any secrets
## Tech Stack

- HTML, CSS, JavaScript
- Node.js, Express
- OpenRouter API
