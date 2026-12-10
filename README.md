# EverydayKit

**Small tools. Everyday problems. One place.**

A free website of small, practical everyday tools (30 and counting). Everything runs in the visitor's browser: no accounts, no servers, no paid services.

---

## What is in this folder

```
everydaykit/
├── index.html              The page template (you rarely need to touch this)
├── package.json            The list of building blocks the site uses
├── vite.config.js          Build settings (leave as is)
├── public/                 Files copied to the website as they are
│   ├── favicon.svg           Browser tab icon
│   ├── apple-touch-icon.png  Icon when saved to a phone home screen
│   ├── og-image.png          Picture shown when a link is shared
│   └── _headers              Speed and security settings for Cloudflare
├── scripts/prerender.js    Builds one HTML file per page + sitemap.xml + robots.txt
├── tests/                  Automatic checks that the maths is right
└── src/
    ├── config.js           ★ Your website address and contact email
    ├── data/
    │   ├── tools.js        ★ Every tool's name, description, FAQs and SEO text
    │   └── categories.js   The 8 categories
    ├── tools/              ★ One file per tool (the part you click and type in)
    │   └── index.js        Connects each tool's address to its file
    ├── lib/calc.js         All the maths, in one place
    ├── components/         Shared pieces: header, footer, cards, buttons, search
    ├── pages/              Home, All tools, Categories, About, Privacy…
    └── styles/global.css   All colours and styling
```

The files marked ★ are the ones you will edit most.

---

## Run it on your own computer (optional)

You only need this if you want to change things and see them before publishing.

1. Install **Node.js** (the "LTS" version) from <https://nodejs.org>.
2. Open a terminal in this folder and run:
   ```
   npm install
   npm run dev
   ```
3. Open the address it prints (usually <http://localhost:5173>). Changes appear as soon as you save a file.

Other commands:

| Command | What it does |
|---|---|
| `npm test` | Checks that every calculation is still correct |
| `npm run build` | Builds the finished website into the `dist` folder |
| `npm run preview` | Shows the built website at <http://localhost:4173> |

---

## Publish on GitHub + Cloudflare Pages (free)

### Step 1. Put the code on GitHub

1. Sign in at <https://github.com>.
2. Click **+** (top right) → **New repository**. Name it `everydaykit`, choose **Private**, and **do not** add a README. Click **Create repository**.
3. Upload the code. The easiest ways are:
   - Ask Claude to push it for you (once the repository is connected to your Claude project), or
   - On the new repository page, click **uploading an existing file** and drag in everything in this folder **except** `node_modules` and `dist`.

### Step 2. Connect Cloudflare Pages

1. Create a free account at <https://dash.cloudflare.com>.
2. Go to **Workers & Pages** → **Create application** → choose **Pages** → **Import an existing Git repository**.
3. Pick **GitHub**, allow access to your `everydaykit` repository, then click **Begin setup**.
4. Fill in:
   - **Project name:** `everydaykit` (your free address becomes `https://<project-name>.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** `Vite` (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. After a minute or two, your site is live.

From now on, every change pushed to GitHub is published automatically.

### Step 3. Tell the site its address

`SITE_URL` in `src/config.js` is already set to `https://everydaykit.xyz` (no slash at the end). Check `CONTACT_EMAIL` is an address you can read. If you change anything, save and push. This keeps the sitemap and search engine links correct.

### Step 4. Add your own domain (when you are ready)

Get the first tools working well before buying a domain.

1. Buy a domain from any registrar (Cloudflare Registrar sells at cost).
2. In Cloudflare, open your Pages project → **Custom domains** → **Set up a custom domain** and type your domain (`everydaykit.xyz`).
3. Follow the on-screen steps. If the domain is on Cloudflare, it is set up for you. If not, Cloudflare tells you which record to add at your registrar.

### Step 5. Tell Google about the site

1. Go to <https://search.google.com/search-console> and add your domain.
2. Submit your sitemap: `https://your-domain/sitemap.xml`.

---

## Adding a new tool

1. Add its text (name, description, FAQs, keywords) to `src/data/tools.js`.
2. Put any maths in `src/lib/calc.js` and add a check for it in `tests/calc.test.js`.
3. Create the tool's screen in `src/tools/` (copy a similar tool as a starting point).
4. Register it in `src/tools/index.js`.
5. Add its monthly Google searches to `MONTHLY_SEARCHES` in `src/data/tools.js` (tools are shown most-searched first).
6. Run `npm test` and `npm run build`.

It automatically appears in search, its category, the sitemap and the "All tools" page.

## Ads later

Ads are switched off. `src/components/AdSlot.jsx` marks the places reserved for them (homepage and tool sidebar). When you are ready, set `ADS_ENABLED = true` in `src/config.js` and add your ad code to `AdSlot.jsx`. Update the Privacy Policy at the same time.
