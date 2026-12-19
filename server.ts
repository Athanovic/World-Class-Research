import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createServer as createViteServer } from 'vite';

interface InquiryRecord {
  id: string;
  submittedAt: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  projectDescription: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(INQUIRIES_FILE)) {
    fs.writeFileSync(INQUIRIES_FILE, '[]', 'utf-8');
  }
}

function readInquiries(): InquiryRecord[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveInquiry(record: InquiryRecord): void {
  const existing = readInquiries();
  existing.push(record);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+0-9()\s-]{7,24}$/;

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const fullName = String(body.fullName ?? '').trim();
    const organization = String(body.organization ?? '').trim();
    const email = String(body.email ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const areaOfInterest = String(body.areaOfInterest ?? '').trim();
    const projectDescription = String(body.projectDescription ?? '').trim();

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (organization.length < 2) {
      fieldErrors.organization = 'Please enter your organization or institution.';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (phone && !PHONE_REGEX.test(phone)) {
      fieldErrors.phone = 'Please provide a valid telephone number.';
    }
    if (areaOfInterest.length < 2) {
      fieldErrors.areaOfInterest = 'Please select an area of interest.';
    }
    if (projectDescription.length < 20) {
      fieldErrors.projectDescription =
        'Please share at least 20 characters describing your research brief.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `WCR-${new Date().getFullYear()}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    const record: InquiryRecord = {
      id: referenceId,
      submittedAt: new Date().toISOString(),
      fullName: fullName.slice(0, 120),
      organization: organization.slice(0, 160),
      email: email.slice(0, 160),
      phone: phone.slice(0, 40),
      areaOfInterest: areaOfInterest.slice(0, 120),
      projectDescription: projectDescription.slice(0, 4000),
    };

    try {
      saveInquiry(record);
      res.status(201).json({
        ok: true,
        referenceId: record.id,
        submittedAt: record.submittedAt,
        message:
          'Your inquiry has been recorded securely. A member of the WCR team will follow up via email.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        message:
          'We could not record your inquiry right now. Please email info@worldclassresearch.co.ke directly.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`WCR server listening on http://localhost:${port}`);
  });
}

startServer();
