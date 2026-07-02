import { NextResponse } from 'next/server';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL_NAME = 'openai/gpt-oss-120b:free';

const careerContext = `Anastasiia Shershun is a Project Manager with 3 years of experience. She delivered 30+ projects and led cross-functional teams, using Agile and Waterfall methodologies. She has managed international stakeholders, multilingual projects, educational app delivery, translation and multimedia work, sales handoff processes, and freight operations. She is skilled in stakeholder management, change management, risk mitigation, workflow optimization, team coordination, task tracking, and execution quality. Her most recent role is IT Project Manager at GroupBWT since March 2026.`;

async function callOpenRouter(apiKey: string, body: any) {
  return await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
}

export async function POST(request: Request) {
  try {
    const { question } = await request.json();
    if (!question || typeof question !== 'string') {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenRouter API key is not configured.' }, { status: 500 });
    }

    const fallbackModel = process.env.OPENROUTER_FALLBACK_MODEL || '';

    const basePayload = {
      messages: [
        {
          role: 'system',
          content: 'You are a helpful digital twin assistant for Anastasiia Shershun. Answer only based on her experience and career details.',
        },
        {
          role: 'system',
          content: careerContext,
        },
        {
          role: 'user',
          content: `User asks: ${question}`,
        },
      ],
      temperature: 0.2,
      max_tokens: 800,
    } as any;

    // First try with the preferred model
    let payload = { ...basePayload, model: MODEL_NAME };
    let response = await callOpenRouter(apiKey, payload);

    // If rate-limited, attempt fallback models in order (fallbackModel, then default fallback)
    if (response.status === 429) {
      const raw = await response.text();
      console.warn('OpenRouter rate limit with primary model:', raw.slice(0, 300));

      const defaultFallback = 'openai/gpt-4o';
      const candidates: string[] = [];
      if (fallbackModel && fallbackModel !== MODEL_NAME) candidates.push(fallbackModel);
      if (!candidates.includes(defaultFallback)) candidates.push(defaultFallback);

      for (const m of candidates) {
        payload = { ...basePayload, model: m };
        response = await callOpenRouter(apiKey, payload);
        // stop retrying if not rate-limited anymore
        if (response.status !== 429) break;
      }
    }

    if (!response.ok) {
      const text = await response.text();
      // try to extract JSON error message
      try {
        const parsed = JSON.parse(text);
        const msg = parsed?.error?.message || parsed?.message || text;
        return NextResponse.json({ error: `OpenRouter error: ${msg}` }, { status: response.status });
      } catch (e) {
        return NextResponse.json({ error: `OpenRouter error: ${text}` }, { status: response.status });
      }
    }

    const data = await response.json();
    const answer = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || '';
    return NextResponse.json({ answer: answer.trim() });
  } catch (error) {
    console.error('API chat error:', error);
    return NextResponse.json({ error: 'Failed to generate an answer.' }, { status: 500 });
  }
}
