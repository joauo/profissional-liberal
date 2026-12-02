import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type InquiryRecord = {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
};

const inquiries: InquiryRecord[] = [];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.post('/api/contact', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    const rawName = typeof body?.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body?.email === 'string' ? body.email.trim() : '';
    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

    if (rawName.length < 2 || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
      return;
    }

    if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 180) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }

    if (rawMessage.length < 10 || rawMessage.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Please include a short message about your project (at least 10 characters).',
      });
      return;
    }

    const record: InquiryRecord = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: rawName,
      email: rawEmail,
      message: rawMessage,
      submittedAt: new Date().toISOString(),
    };

    inquiries.push(record);

    res.status(201).json({
      ok: true,
      id: record.id,
      message: `Thank you, ${rawName}. Your message has been received and Arjun will respond shortly.`,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
