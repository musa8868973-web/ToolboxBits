import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config.js';

// Privacy-friendly: sirf har tool ka total counter, koi user data nahi.
const file = path.join(config.dataDir, 'stats.json');
let counts = {};
try { counts = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* first run */ }

let timer;
export function hit(slug) {
  counts[slug] = (counts[slug] || 0) + 1;
  // Avoid dangling timers in serverless environments where the runtime freezes after response
  if (process.env.VERCEL) return;
  clearTimeout(timer);
  timer = setTimeout(() => fs.writeFile(file, JSON.stringify(counts), () => {}), 2000);
}
export const popular = (limit = 6) =>
  Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([slug, uses]) => ({ slug, uses }));
