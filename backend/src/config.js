import 'dotenv/config';
import fs from 'node:fs';

const list = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);

export const config = {
  port: Number(process.env.PORT) || 3000,
  siteUrl: (process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, ''),
  corsOrigins: list(process.env.CORS_ORIGINS),
  allowLovablePreviews: process.env.ALLOW_LOVABLE_PREVIEWS !== 'false',
  currencyTtlMs: (Number(process.env.CURRENCY_CACHE_MINUTES) || 60) * 60_000,
  dataDir: process.env.DATA_DIR || (process.env.VERCEL ? '/tmp/data' : './data'),
  contactTo: process.env.CONTACT_TO || '',
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
};

try { fs.mkdirSync(config.dataDir, { recursive: true }); } catch (e) { console.warn('data dir unavailable:', e.message); }
