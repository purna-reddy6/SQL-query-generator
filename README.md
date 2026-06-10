# SQL Query Generator

A clean, zero-dependency web app that turns natural language into production-ready SQL — powered by Google Gemini.

## Features

* **6 SQL dialects** — PostgreSQL, MySQL, SQLite, BigQuery, Snowflake, T-SQL
* **Schema-aware** — paste your `CREATE TABLE` statements for precise, column-accurate queries
* **Plain English → SQL** — describe what you need; get clean, production-ready SQL back
* **Explanation panel** — every query includes a plain-English breakdown
* **One-click copy** — grab the SQL instantly
* **Zero dependencies** — pure HTML, CSS, and JavaScript; no build step required
* **Responsive** — works on mobile and desktop
* **Powered by Gemini AI** — fast SQL generation using Google's Gemini models

---

## Quick Start

### 1. Clone

```bash
git clone https://github.com/your-username/sql-query-generator.git
cd sql-query-generator
```

### 2. Add your Gemini API Key

Open `src/api.js` and replace:

```js
var GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```

with your actual Gemini API key.

Get your API key from:

https://aistudio.google.com/app/apikey

> ⚠️ Never commit a real API key to GitHub.

### 3. Open in your browser

```bash
# Any static file server works:

npx serve .

# or

python3 -m http.server 8080

# or simply open index.html
```

---

## Project Structure

```text
sql-query-generator/
├── index.html
├── src/
│   ├── style.css
│   ├── api.js
│   └── app.js
├── .gitignore
└── README.md
```

### File Overview

| File          | Purpose                                      |
| ------------- | -------------------------------------------- |
| index.html    | Main UI layout                               |
| src/style.css | Styling and responsive design                |
| src/api.js    | Gemini API integration and prompt generation |
| src/app.js    | UI interactions and event handling           |

---

## Using Environment Variables

### Option A — Vite

Install Vite:

```bash
npm create vite@latest . -- --template vanilla
```

Create a `.env` file:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Then update `src/api.js`:

```js
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
```

---

### Deployment

### Vercel

1. Push your project to GitHub.
2. Import the repository into Vercel.
3. Deploy the project.

### Netlify

1. Push your project to GitHub.
2. Connect the repository to Netlify.
3. Deploy the project.

### GitHub Pages

```bash
Settings → Pages → Deploy from Branch → main → root
```

Note: GitHub Pages can only host static sites. API keys exposed in frontend code will be visible to users.

---

## Customization

| What                      | Where                   |
| ------------------------- | ----------------------- |
| Add/remove SQL dialects   | index.html + src/api.js |
| Change example prompts    | src/app.js              |
| Change Gemini model       | src/api.js              |
| Modify prompt engineering | src/api.js              |
| Restyle UI                | src/style.css           |

---

## Gemini Models

You can switch models in `src/api.js`:

```js
gemini-2.5-flash
```

or

```js
gemini-2.5-pro
```

depending on your quality and cost requirements.

---

## Security Notes

Avoid exposing API keys directly inside frontend JavaScript:

```js
var GEMINI_API_KEY = 'AIza...';
```

For production deployments, use a backend proxy with environment variables.

Add `.env` to `.gitignore`:

```gitignore
.env
node_modules
```

---

## License

MIT License
