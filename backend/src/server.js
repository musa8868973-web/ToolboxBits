import compression from 'compression';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { config } from './config.js';
import contactRoutes from './routes/contact.js';
import currencyRoutes from './routes/currency.js';
import toolRoutes from './routes/tools.js';
import { robotsTxt, sitemapXml } from './services/seo.js';

const app = express();
export { app };
export default app;
app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression());
app.use(express.json({ limit: '50kb' }));

const lovable = /^https:\/\/[a-z0-9-]+\.(lovable\.app|lovableproject\.com|lovable\.dev)$/i;
const vercelOrigin = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '';
app.use(cors({
  origin(origin, cb) {
    if (!origin) return cb(null, true); // curl / server-to-server
    const ok = config.corsOrigins.includes(origin)
      || (vercelOrigin && origin === vercelOrigin)
      || /^http:\/\/localhost:\d+$/.test(origin)
      || (config.allowLovablePreviews && lovable.test(origin));
    cb(null, ok);
  },
  methods: ['GET', 'POST'],
}));

app.use('/api', rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));

app.get('/', (_req, res) => res.json({ name: 'Free Mini Tools API', status: 'ok' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));
app.use('/api', toolRoutes);
app.use('/api', currencyRoutes);
app.use('/api', contactRoutes);

app.get('/sitemap.xml', (_req, res) => res.type('application/xml').send(sitemapXml()));
app.get('/robots.txt', (_req, res) => res.type('text/plain').send(robotsTxt()));

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  app.listen(config.port, '0.0.0.0', () => console.log(`API running on port ${config.port}`));
}
