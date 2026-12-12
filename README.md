# ToolboxBits

> Free online mini tools: image and PDF compressor, QR code generator, word counter, age calculator and currency converter. No signup, fast, and private.

*(Project name is a placeholder. Replace "ToolboxBits" with your final brand name.)*

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Project Structure](#project-structure)
6. [Getting Started](#getting-started)
7. [Environment Variables](#environment-variables)
8. [API Reference](#api-reference)
9. [Deployment](#deployment)
10. [Adding a New Tool](#adding-a-new-tool)
11. [SEO Checklist](#seo-checklist)
12. [Monetization](#monetization)
13. [Known Limitations](#known-limitations)
14. [Roadmap](#roadmap)
15. [Troubleshooting](#troubleshooting)
16. [License](#license)

---

## Overview

ToolboxBits is a collection of small utilities that people search for every day. Each tool has its own SEO-optimized page so it can rank on Google for its own keyword.

**Core principles**

- **Free, no signup:** every tool works instantly.
- **Private by design:** file tools (image and PDF compression) run in the browser. Files are never uploaded to a server.
- **Fast:** tool pages are code-split and heavy libraries load only where needed.
- **Easy to grow:** adding a new tool takes a few minutes.

## Features

| Tool | Description |
|---|---|
| Image Compressor | Compress JPG, PNG and WebP. Batch upload, quality slider, ZIP download |
| PDF Compressor | Reduce PDF size with Low, Medium or High levels, processed in the browser |
| QR Code Generator | URL, text, WiFi, phone and email QR codes. Custom colors. PNG and SVG download |
| Word Counter | Words, characters, sentences, paragraphs, reading time, keyword density |
| Age Calculator | Exact age in years, months and days, plus next birthday countdown |
| Currency Converter | 150+ currencies with live rates (PKR, USD, EUR, GBP, AED, SAR, INR pinned) |

**Site features:** light and dark mode, mobile-first design, per-tool FAQs and SEO content, structured data (JSON-LD), contact form, ad slot placeholders, cookie banner placeholder.

## Tech Stack

**Frontend**
- React, Vite, TypeScript
- Tailwind CSS
- React Router, React Query, react-helmet-async
- browser-image-compression, pdfjs-dist, pdf-lib, qrcode, jszip
- Built with [Lovable](https://lovable.dev) and synced via GitHub

**Backend**
- Node.js 18+ and Express
- zod (validation), helmet, cors, express-rate-limit, compression
- nodemailer (contact form emails)
- Hosted on Vercel (serverless)

**External services**
- open.er-api.com for exchange rates (supports PKR)
- currency-api via jsDelivr as a fallback rates source

## Architecture

```
Browser (React app)
   |
   |-- Runs locally: image compression, PDF compression, QR, word count, age calculation
   |
   '-- Calls the API for: tool content, SEO data, currency rates, contact form, usage stats
            |
            v
       Express API (Vercel)
            |
            |-- Tool registry and SEO content (src/data/tools.js)
            |-- Currency service: 1-hour cache, provider fallback, stale-on-error
            '-- Contact form: validation, honeypot, rate limit, email via SMTP
```

## Project Structure

The frontend and backend live in separate folders (or separate repos).

```
toolboxbits/
|-- README.md                  <- this file
|-- frontend/                  <- React app (generated with Lovable)
|   |-- src/
|   |   |-- components/        <- ToolLayout, FileDropzone, AdSlot, FaqAccordion ...
|   |   |-- pages/             <- Home, ToolPage, About, Contact, Privacy, Terms, 404
|   |   |-- tools/             <- one folder per tool UI
|   |   '-- lib/api.ts         <- typed API client
|   '-- public/                <- robots.txt, sitemap.xml
'-- backend/                   <- Express API
    |-- api/index.js           <- Vercel serverless entry
    |-- vercel.json
    |-- src/
    |   |-- server.js          <- app setup, CORS, rate limit
    |   |-- config.js          <- env configuration
    |   |-- data/tools.js      <- tool registry and SEO content
    |   |-- routes/            <- tools, currency, contact and stats
    |   |-- services/          <- currency, seo, mailer, stats
    |   '-- test/              <- unit tests
    '-- .env.example
```

> Lovable's GitHub sync puts its project at the repo root, so the simplest setup is **two separate GitHub repos** (`toolboxbits-frontend` and `toolboxbits-backend`). Keep this README in either one, or in a third "docs" repo.

## Getting Started

### Prerequisites
- Node.js 18 or newer
- npm
- A GitHub account (for Lovable and Vercel)

### 1. Run the backend locally

```bash
cd backend
npm install
cp .env.example .env      # edit the values
npm run dev               # starts on http://localhost:3000
npm test                  # run unit tests
```

Verify: open `http://localhost:3000/api/health`. You should see `{"status":"ok"}`.

### 2. Run the frontend locally

```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:3000" > .env.local
npm run dev               # starts on http://localhost:5173
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Local server port (not needed on Vercel) | `3000` |
| `SITE_URL` | Final frontend domain, used for sitemap and canonical URLs | `https://yourdomain.com` |
| `CORS_ORIGINS` | Comma-separated allowed frontend origins | `https://yourdomain.com` |
| `ALLOW_LOVABLE_PREVIEWS` | Allow Lovable preview domains | `true` |
| `CURRENCY_CACHE_MINUTES` | Rates cache duration | `60` |
| `CONTACT_TO` | Email that receives contact messages | `you@example.com` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | SMTP settings for contact emails | `smtp.gmail.com`, `587` |
| `DATA_DIR` | Folder for stats and messages (local only) | `./data` |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Public URL of the deployed backend, no trailing slash |

> **Security:** `VITE_` variables are public in the browser. Never put secrets in them. SMTP credentials stay in the backend only.

## API Reference

Base URL: the deployed backend, for example `https://your-api.vercel.app`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/categories` | List of categories |
| GET | `/api/tools?q=&category=` | List or search tools |
| GET | `/api/tools/:slug` | Full tool content, SEO meta and JSON-LD |
| GET | `/api/seo/home` | Homepage SEO data |
| GET | `/api/currency/currencies` | Currency list (pinned currencies first) |
| GET | `/api/currency/rates?base=USD` | All rates for a base currency |
| GET | `/api/currency/convert?from=USD&to=PKR&amount=10` | Convert an amount |
| POST | `/api/contact` | Submit contact form (`name`, `email`, `message`, `website` honeypot) |
| POST | `/api/stats/hit` | Count a tool visit (`slug`) |
| GET | `/api/stats/popular` | Most used tools |
| GET | `/sitemap.xml`, `/robots.txt` | SEO files |

Errors return JSON like `{ "error": "message" }` with an appropriate HTTP status.

## Deployment

### Backend on Vercel
1. Push the backend to GitHub.
2. In Vercel, choose **Add New > Project** and import the repo. Framework preset: **Other**.
3. Add the environment variables from `.env.example`.
4. Deploy and test `https://your-api.vercel.app/api/health`.

### Frontend on Lovable
1. Build the UI in Lovable using the frontend prompt.
2. Set the API base URL to your Vercel URL (`VITE_API_URL`).
3. Connect Lovable to GitHub for version control.
4. Publish, then connect your custom domain.

### After going live
1. Set `SITE_URL` and `CORS_ORIGINS` in the backend to your final domain, then **redeploy**.
2. Submit `sitemap.xml` in Google Search Console.
3. Add Google Analytics or Plausible if wanted.

## Adding a New Tool

1. **Backend:** add a new object in `backend/src/data/tools.js` with `slug`, `title`, `h1`, `metaTitle`, `metaDescription`, `shortDescription`, `icon`, `category`, `keywords`, `intro`, `howTo`, `faqs` (at least 4), `seoText` and `related`.
2. **Frontend:** create the tool component in `src/tools/` and register it in the slug-to-component map.
3. Add the page to `frontend/public/sitemap.xml`.
4. Run `npm test` in the backend. The registry test checks that FAQs and related tools are valid.

Good next tools: JPG to PNG converter, image resizer, merge PDF, text case converter, password generator, BMI calculator, percentage calculator.

## SEO Checklist

- [ ] Unique title and meta description on every page
- [ ] Canonical URL and Open Graph tags
- [ ] JSON-LD (WebSite, WebApplication, FAQPage, BreadcrumbList)
- [ ] `sitemap.xml` and `robots.txt` in the frontend `public/` folder
- [ ] 300 to 500 words of useful content on each tool page
- [ ] Fast loading (Lighthouse 90+)
- [ ] About, Contact and Privacy Policy pages (required for AdSense)
- [ ] Sitemap submitted to Google Search Console

## Monetization

- Ad placeholders (`AdSlot`): top banner, in-content and desktop sidebar. Replace with Google AdSense code after approval.
- Cookie consent banner placeholder is included.
- AdSense approval generally needs quality content, an About page, a Contact page and a Privacy Policy.

## Known Limitations

- **Serverless storage is temporary.** On Vercel, contact messages and usage counters are not permanent. Use SMTP email for contact messages. For permanent stats, add Upstash Redis or Supabase.
- **PDF compression happens in the browser.** At higher levels, pages become images and text may not be selectable. Very large files depend on the device's memory.
- **Currency rates are mid-market reference rates.** Banks and exchange shops add their own margin.
- **Single-page app SEO.** Content is rendered in the browser. Google can index it, but it can take longer than static pages.

## Roadmap

- [ ] More tools (image resizer, merge PDF, JPG to PNG, password generator)
- [ ] Multi-language support (Urdu, Hindi, Arabic)
- [ ] Permanent database for stats and messages
- [ ] Blog section for extra SEO traffic
- [ ] Pre-rendering or SSR for better SEO
- [ ] Server-side PDF compression (Ghostscript) as an optional high-quality mode

## Troubleshooting

| Problem | Fix |
|---|---|
| Frontend shows CORS error | Add the exact frontend domain to `CORS_ORIGINS`, then redeploy the backend |
| API returns 404 on every URL (Vercel) | Make sure `vercel.json` and `api/index.js` are in the backend repo root |
| API returns 500 | Check Vercel Dashboard > Deployments > Logs |
| Currency converter shows an error | Rates providers may be down. The API returns old rates with `stale: true` when it has a cache; retry shortly |
| Contact form emails not arriving | Check SMTP variables. For Gmail, use an App Password |
| `Failed to fetch` in the frontend | `VITE_API_URL` is wrong or the backend is not deployed |

## Contributing

1. Fork the repo and create a branch (`feature/new-tool`).
2. Make your changes and run the tests.
3. Open a pull request with a short description.

## License

Choose a license before publishing (for example MIT) and add a `LICENSE` file. Until then, all rights are reserved by the project owner.

---

Built with care. Questions or feedback? Use the Contact page on the website.
