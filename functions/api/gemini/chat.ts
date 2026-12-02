import {
  GEMINI_MODEL_CHAIN,
  VANGUARD_SYSTEM_INSTRUCTION,
  buildGeminiContents,
  generateOfflineConciergeReply,
  sanitizeChatPayload,
} from '../../../src/lib/conciergeEngine';

interface CloudflarePagesEnv {
  GEMINI_API_KEY?: string;
}

interface CloudflarePagesContext {
  request: Request;
  env: CloudflarePagesEnv;
}

interface GeminiRestResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: CloudflarePagesContext): Promise<Response> {
  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON request payload.' }, 400);
  }

  const sanitized = sanitizeChatPayload(body);
  if (!sanitized) {
    return jsonResponse(
      { error: 'Please enter a valid message (1 to 2,000 characters).' },
      400,
    );
  }

  const apiKey = context.env?.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return jsonResponse({
      reply: generateOfflineConciergeReply(sanitized.message, sanitized.history),
      provider: 'offline',
      model: 'vanguard-concierge-local',
    });
  }

  const contents = buildGeminiContents(sanitized.message, sanitized.history);

  for (const model of GEMINI_MODEL_CHAIN) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
          'User-Agent': 'aistudio-build',
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: VANGUARD_SYSTEM_INSTRUCTION }],
          },
          contents,
        }),
      });

      if (!upstream.ok) {
        continue;
      }

      const data = (await upstream.json()) as GeminiRestResponse;
      const text = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? '')
        .join('')
        .trim();

      if (text) {
        return jsonResponse({
          reply: text,
          provider: 'gemini',
          model,
        });
      }
    } catch {
      // Fall through to next model or built-in offline concierge engine
    }
  }

  return jsonResponse({
    reply: generateOfflineConciergeReply(sanitized.message, sanitized.history),
    provider: 'offline',
    model: 'vanguard-concierge-local',
  });
}
