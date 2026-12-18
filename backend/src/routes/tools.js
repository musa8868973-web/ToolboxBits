import { Router } from 'express';
import { categories, tools, toolBySlug, toSummary } from '../data/tools.js';
import { homeSeo, toolSeo } from '../services/seo.js';

const r = Router();

r.get('/categories', (_req, res) => res.json({ categories }));

r.get('/tools', (req, res) => {
  const q = String(req.query.q || '').toLowerCase().trim();
  const cat = String(req.query.category || '');
  const list = tools.filter((t) =>
    (!cat || t.category === cat) &&
    (!q || [t.title, t.shortDescription, ...t.keywords].join(' ').toLowerCase().includes(q)));
  res.json({ tools: list.map(toSummary) });
});

r.get('/tools/:slug', (req, res) => {
  const tool = toolBySlug(req.params.slug);
  if (!tool) return res.status(404).json({ error: 'Tool not found' });
  const related = tool.related.map(toolBySlug).filter(Boolean).map(toSummary);
  res.json({ tool, related, seo: toolSeo(tool) });
});

r.get('/seo/home', (_req, res) => res.json(homeSeo()));

export default r;
