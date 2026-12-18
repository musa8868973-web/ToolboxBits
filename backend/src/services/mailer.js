import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { config } from '../config.js';

const file = path.join(config.dataDir, 'messages.jsonl');
const transport = config.smtp.host
  ? nodemailer.createTransport({
      host: config.smtp.host, port: config.smtp.port,
      auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.pass } : undefined,
    })
  : null;

export async function saveContact(msg) {
  try { fs.appendFileSync(file, JSON.stringify({ ...msg, at: new Date().toISOString() }) + '\n'); } catch { /* read-only FS */ }
  if (transport && config.contactTo) {
    await transport.sendMail({
      from: config.smtp.user || config.contactTo, to: config.contactTo, replyTo: msg.email,
      subject: `[Contact] ${msg.name}`, text: `${msg.message}\n\nFrom: ${msg.name} <${msg.email}>`,
    }).catch((e) => console.error('mail failed:', e.message));
  }
}
