import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  GEMINI_MODEL_CHAIN,
  VANGUARD_SYSTEM_INSTRUCTION,
  buildGeminiContents,
  generateOfflineConciergeReply,
  sanitizeChatPayload,
} from './src/lib/conciergeEngine.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

function getConfiguredApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return raw;
}

async function generateConciergeResponse(
  message: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
): Promise<{ reply: string; provider: 'gemini' | 'offline'; model: string }> {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return {
      reply: generateOfflineConciergeReply(message, history),
      provider: 'offline',
      model: 'vanguard-concierge-local',
    };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const contents = buildGeminiContents(message, history);

  for (const model of GEMINI_MODEL_CHAIN) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: VANGUARD_SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text?.trim();
      if (text) {
        return {
          reply: text,
          provider: 'gemini',
          model,
        };
      }
    } catch (err) {
      console.warn(`[Vanguard Concierge] Model ${model} unavailable, trying fallback:`, (err as Error)?.message ?? err);
    }
  }

  return {
    reply: generateOfflineConciergeReply(message, history),
    provider: 'offline',
    model: 'vanguard-concierge-local',
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', studio: 'Vanguard Studio' });
  });

  app.post('/api/gemini/chat', async (req, res) => {
    const sanitized = sanitizeChatPayload(req.body);
    if (!sanitized) {
      res.status(400).json({
        error: 'Please enter a valid message (1 to 2,000 characters).',
      });
      return;
    }

    try {
      const result = await generateConciergeResponse(sanitized.message, sanitized.history);
      res.status(200).json(result);
    } catch {
      res.status(200).json({
        reply: generateOfflineConciergeReply(sanitized.message, sanitized.history),
        provider: 'offline',
        model: 'vanguard-concierge-local',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vanguard Studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Vanguard Studio server:', err);
  process.exit(1);
});
