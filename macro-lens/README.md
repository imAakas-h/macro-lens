# MACRO·LENS 📊

> Interactive global GDP economic dashboard — 25 years of World Bank data, AI-powered analysis, and algorithmic shock detection.

![MACRO·LENS Dashboard](https://img.shields.io/badge/Built%20with-React%20%2B%20Recharts-38bdf8?style=flat-square)
![Data](https://img.shields.io/badge/Data-World%20Bank%20GDP%202000--2024-f59e0b?style=flat-square)
![AI](https://img.shields.io/badge/AI-Claude%20Sonnet-a78bfa?style=flat-square)

---

## Features

### 📈 Trend Explorer
Select up to 8 countries and compare nominal GDP or YoY growth rates from 2000–2024, with a **5-year Holt exponential smoothing forecast** extending to 2029. Includes a color-coded **regime heatmap** (High Growth / Growth / Stagnation / Contraction) for every year.

### 🌍 Cross-Country Compare
Rank any year's GDP across all countries, filter by continent, and view full growth regime breakdowns side by side.

### 🗺 Continents
Stacked area chart showing global GDP composition by continent over 25 years. Includes share-of-global-GDP breakdowns for 2000, 2010, 2020, and 2024.

### ⚡ Shock Analysis
Resilience matrix showing GDP growth at key crisis years — GFC (2008–2010) and COVID (2020–2022) — plus 5-year forecast outlook per country.

### 🧬 Economic DNA Fingerprint
Every country scored across **6 algorithmic dimensions** derived purely from GDP data:
- ⚡ **Growth Power** — average annual growth rate
- 🛡 **Stability** — inverse of growth volatility
- 💪 **Shock Resistance** — % of years with positive growth
- 🚀 **Recovery Speed** — rebound magnitude after contractions
- 📈 **Momentum** — recent vs. early growth acceleration
- 🎯 **Consistency** — % of years near the country's own average

Includes a full global leaderboard and side-by-side country comparison.

### ⚡ Auto Shock Detection
Algorithmic engine that **scans all countries across all years** without hardcoded crisis dates. Automatically surfaces GFC 2009 and COVID 2020 as peak shock years. Configurable sensitivity threshold, severity ratings (Mild / Moderate / Severe), and recovery tracking.

### 🤖 AI Brief
Select any country and generate a **Claude-powered 3-paragraph macroeconomic brief** covering growth trajectory, shock resilience, and forward outlook — grounded in real GDP data.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Charts | Recharts |
| Build | Vite |
| AI | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Data | World Bank GDP (Nominal USD, 2000–2024) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/macro-lens.git
cd macro-lens

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## AI Brief — Anthropic API

The **AI Brief** tab calls the Anthropic API directly from the browser. To use it:

1. The app sends requests to `https://api.anthropic.com/v1/messages`
2. If you're running this via **Claude.ai artifacts**, the API key is handled automatically
3. For standalone deployment, you'll need to set up a **backend proxy** to avoid exposing your API key in the browser

> ⚠️ Do not embed your Anthropic API key directly in client-side code for production deployments. Use a server-side proxy or edge function instead.

### Example backend proxy (Node.js / Express)

```js
app.post('/api/brief', async (req, res) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.json(data);
});
```

Then change the fetch URL in `App.jsx` from `https://api.anthropic.com/v1/messages` to `/api/brief`.

---

## Deploy to Vercel / Netlify

```bash
# Vercel
npx vercel --prod

# Netlify
npm run build
# Then drag the dist/ folder to Netlify dashboard
```

---

## Data

All GDP data is **nominal USD** sourced from the **World Bank** (2000–2024), covering countries across:

- 🌍 Africa — Algeria, Egypt, Morocco, Tunisia, Libya
- 🌏 Asia — China, India, Japan, Korea, Indonesia, Bangladesh, Thailand, Vietnam, Malaysia, Singapore, Philippines
- 🌏 Australia — Australia, New Zealand
- 🌍 Europe — Germany, UK, France, Italy, Spain, Netherlands, Russia, Switzerland, Poland, Sweden, Norway, Belgium, Ireland
- 🌎 North America — United States, Canada
- 🌎 South America — Brazil, Argentina, Colombia, Chile, Peru

---

## License

MIT — free to use, modify, and deploy.

---

*Built with Claude · Data from World Bank · Charts by Recharts*
