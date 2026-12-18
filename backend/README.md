# Free Mini Tools – Backend API

Node.js + Express API. Tools (image/PDF compress, QR, word counter, age calc) browser mein chalte hain,
backend sirf yeh kaam karta hai: tool content + SEO data, live currency rates (cache + fallback),
contact form, privacy-friendly usage counter, sitemap/robots.

## Run
```bash
npm install
cp .env.example .env     # values edit karo
npm run dev              # ya: npm start
npm test
```

## Replit / Render deploy
1. Is folder ko GitHub par push karo (ya Replit mein upload).
2. Run command: `npm start`. Secrets/Env mein `.env.example` wale variables daalo.
3. Deploy karo, public URL milega (e.g. https://xyz.replit.app).
4. Lovable mein `VITE_API_URL=https://xyz.replit.app` set karo.
5. Production mein `SITE_URL` aur `CORS_ORIGINS` apne final domain par set karo.

## Endpoints
| Method | Path | Kaam |
|---|---|---|
| GET | /api/health | health check |
| GET | /api/categories | categories list |
| GET | /api/tools?q=&category= | tools list (search/filter) |
| GET | /api/tools/:slug | full content (intro, howTo, faqs, seoText, related) + seo meta + JSON-LD |
| GET | /api/seo/home | homepage meta + JSON-LD |
| GET | /api/currency/currencies | currency list (pinned PKR/USD/EUR/GBP/AED/SAR/INR pehle) |
| GET | /api/currency/rates?base=USD | saari rates, `updatedAt`, `stale` |
| GET | /api/currency/convert?from=&to=&amount= | conversion + rate |
| POST | /api/contact | {name,email,message,website(honeypot)} |
| POST | /api/stats/hit | {slug} tool usage counter |
| GET | /api/stats/popular | popular tools |
| GET | /sitemap.xml, /robots.txt | SEO files |

## Naya tool add karna
`src/data/tools.js` mein ek object add karo (slug, h1, metaTitle, faqs, related...). Sitemap, API aur SEO data khud update ho jayega. Frontend par us slug ka component banao.

## Notes
- Currency: primary open.er-api.com (PKR support), fallback currency-api (jsDelivr). Frankfurter mein PKR nahi hota.
- Rates 1 ghante cache hote hain; API down ho to purani rates `stale: true` ke saath milti hain.
- Contact messages `data/messages.jsonl` mein save hote hain, SMTP set ho to email bhi aati hai.
- Replit par `data/` folder restart par reset ho sakta hai; serious use ke liye database (Supabase/Postgres) lagao.

## Vercel deploy (short)
1. Repo GitHub par push karo (node_modules/.env nahi).
2. vercel.com > Add New > Project > repo import. Framework: "Other". Build/Output settings khali chhodo.
3. Environment Variables mein `.env.example` wale daalo (SITE_URL, CORS_ORIGINS, SMTP_*, CONTACT_TO).
4. Deploy. URL: https://project-name.vercel.app  ->  /api/health test karo.
Note: Vercel par file storage temporary hai (/tmp). Contact messages email (SMTP) se aayenge, stats counter reset ho sakta hai.
