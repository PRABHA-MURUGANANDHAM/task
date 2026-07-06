# Spearmint 🌿 — AI Product Recommender

A beautiful, AI-powered product recommendation web app built with **React + Vite + Tailwind CSS**, backed by **Groq's Llama 3.3 70B** model for natural language product search.

Describe what you're looking for in plain English — _"I want a lightweight laptop for travel under $1000"_ — and the AI will find the best matches from the catalog.

---

## ✨ Features

- 🤖 **AI Recommendations** — Natural language search via Groq + Llama 3.3
- 🔍 **Basic Mode** — Keyword + price filter fallback (no API key needed)
- 📱 **18 Products** across Phones, Laptops, Headphones, and Watches
- 💎 **Dark glassmorphism UI** with animated product cards
- ⚡ **Loading skeletons** while AI processes your query
- 🛡️ **Graceful error handling** with user-friendly messages

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/spearmint.git
cd spearmint
```

### 2. Install dependencies
```bash
npm install
```

### 3. Get a free Groq API key

1. Visit **[console.groq.com](https://console.groq.com)**
2. Sign up for a free account
3. Go to **API Keys** → click **Create API Key**
4. Copy the key

### 4. Add your API key

Create a `.env` file in the project root:
```bash
cp .env.example .env
```
Then edit `.env`:
```
VITE_GROQ_API_KEY=gsk_your_actual_key_here
```

> **⚠️ Important:** Never commit your `.env` file. It's already in `.gitignore`.

### 5. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗️ Project Structure

```
spearmint/
├── src/
│   ├── api/
│   │   └── groq.js          # Groq API integration + local fallback
│   ├── components/
│   │   ├── ProductCard.jsx  # Individual product card with highlight support
│   │   ├── ProductGrid.jsx  # Responsive grid wrapper
│   │   └── RecommendationInput.jsx  # Search bar + mode badge + errors
│   ├── data/
│   │   └── products.js      # Hardcoded product catalog (18 items)
│   ├── App.jsx              # Root component with state management
│   ├── index.css            # Global styles + Tailwind
│   └── main.jsx             # React entry point
├── .env.example             # Template for environment variables
├── .gitignore               # Includes .env
├── index.html               # HTML with SEO meta tags
├── vite.config.js
└── README.md
```

---

## 🌐 Deploy to Vercel

### Option A: One-click deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option B: CLI
```bash
npm install -g vercel
vercel
```

**Add your environment variable in Vercel:**
1. Go to your project on [vercel.com](https://vercel.com)
2. Settings → Environment Variables
3. Add `VITE_GROQ_API_KEY` with your key value

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool + dev server |
| Tailwind CSS v4 | Utility-first styling |
| Groq API | LLM inference (Llama 3.3 70B) |

---

## 📝 How the AI Integration Works

1. User types a natural language preference in the search box
2. App sends the preference + full product catalog (as JSON) to Groq
3. Model returns a JSON array of product IDs matching the request
4. App filters and highlights recommended products in a special section

If no API key is set, a local keyword + price parser runs instead (Basic Mode).

---

## 📄 License

MIT
