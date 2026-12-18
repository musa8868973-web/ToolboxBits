import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { saveContact } from '../services/mailer.js';
import { hit, popular } from '../services/stats.js';
import { toolBySlug } from '../data/tools.js';

const r = Router();
const limiter = rateLimit({ windowMs: 60 * 60_000, limit: 5, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many messages. Please try again later.' } });

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(10).max(3000),
  website: z.string().optional(), // honeypot: real users isko khali chhodte hain
});

r.post('/contact', limiter, async (req, res) => {
  const p = schema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: 'Please fill all fields correctly.', details: p.error.flatten().fieldErrors });
  if (p.data.website) return res.json({ ok: true }); // bot ko chup-chaap OK
  const { website, ...msg } = p.data;
  await saveContact(msg);
  res.status(201).json({ ok: true, message: 'Thanks! We received your message.' });
});

r.post('/stats/hit', (req, res) => {
  const p = z.object({ slug: z.string().max(60) }).safeParse(req.body);
  if (!p.success || !toolBySlug(p.data.slug)) return res.status(400).json({ error: 'Invalid slug' });
  hit(p.data.slug);
  res.status(204).end();
});

r.get('/stats/popular', (_req, res) => res.json({ popular: popular() }));

export default r;
