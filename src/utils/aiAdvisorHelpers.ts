import type { LanguageCode } from '../types/schemes.ts';

export type ChatTaskMode = 'general' | 'fast' | 'interactive' | 'deep';

export type ThinkingModeName = 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH';

export interface RouteModelSpec {
  mode: ChatTaskMode;
  model: 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
  thinkingLevel: ThinkingModeName;
  label: string;
  description: string;
}

export interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export const MODEL_ROUTING: Record<ChatTaskMode, RouteModelSpec> = {
  general: {
    mode: 'general',
    model: 'gemini-4-hydrogen',
    thinkingLevel: 'MEDIUM',
    label: 'General Advisor',
    description: 'Balanced scheme explanations & document checklists',
  },
  fast: {
    mode: 'fast',
    model: 'gemini-3.1-flash-lite',
    thinkingLevel: 'MINIMAL',
    label: 'Quick Answer',
    description: 'Fast, concise summaries for immediate queries',
  },
  interactive: {
    mode: 'interactive',
    model: 'gemini-4-hydrogen',
    thinkingLevel: 'LOW',
    label: 'Interactive Planner',
    description: 'Responsive side-by-side comparison & step-by-step planning',
  },
  deep: {
    mode: 'deep',
    model: 'gemini-4-hydrogen',
    thinkingLevel: 'HIGH',
    label: 'Deep Analysis',
    description: 'Thorough multi-scheme reasoning & edge-case checks',
  },
};

export function resolveTaskModel(mode?: string): RouteModelSpec {
  if (mode === 'fast' || mode === 'interactive' || mode === 'deep' || mode === 'general') {
    return MODEL_ROUTING[mode];
  }
  return MODEL_ROUTING.general;
}

export function isSafeHttpUrl(rawUrl: unknown): rawUrl is string {
  if (typeof rawUrl !== 'string' || rawUrl.trim().length === 0) {
    return false;
  }
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface RawGroundingChunk {
  web?: {
    uri?: string | null;
    title?: string | null;
  } | null;
}

export function sanitizeGroundingSources(
  chunks: RawGroundingChunk[] | undefined | null,
): GroundingSource[] {
  if (!Array.isArray(chunks)) {
    return [];
  }

  const seen = new Set<string>();
  const results: GroundingSource[] = [];

  for (const chunk of chunks) {
    const rawUri = chunk?.web?.uri;
    if (!isSafeHttpUrl(rawUri)) {
      continue;
    }
    const cleanUri = rawUri.trim();
    if (seen.has(cleanUri)) {
      continue;
    }
    seen.add(cleanUri);

    const rawTitle = chunk?.web?.title;
    let fallbackHost = cleanUri;
    try {
      fallbackHost = new URL(cleanUri).hostname;
    } catch {
      // Keep cleanUri
    }

    const title =
      typeof rawTitle === 'string' && rawTitle.trim().length > 0
        ? rawTitle.trim()
        : fallbackHost;

    results.push({ title, uri: cleanUri });
  }

  return results;
}

export interface ValidatedChatPayload {
  messages: ChatTurnInput[];
  mode: ChatTaskMode;
  language: LanguageCode;
  useSearchGrounding: boolean;
}

export function validateChatPayload(
  body: unknown,
): { ok: true; data: ValidatedChatPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }

  const record = body as Record<string, unknown>;
  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return { ok: false, error: 'At least one chat message is required.' };
  }

  const sanitizedMessages: ChatTurnInput[] = [];
  for (const item of record.messages.slice(-24)) {
    if (!item || typeof item !== 'object') {
      return { ok: false, error: 'Each message must be an object with role and text.' };
    }
    const msg = item as Record<string, unknown>;
    const role = msg.role === 'model' ? 'model' : msg.role === 'user' ? 'user' : null;
    if (!role) {
      return { ok: false, error: 'Message role must be "user" or "model".' };
    }
    if (typeof msg.text !== 'string' || msg.text.trim().length === 0) {
      return { ok: false, error: 'Message text cannot be empty.' };
    }
    sanitizedMessages.push({
      role,
      text: msg.text.trim().slice(0, 4000),
    });
  }

  if (sanitizedMessages[sanitizedMessages.length - 1]?.role !== 'user') {
    return { ok: false, error: 'The latest message in the conversation must be from the user.' };
  }

  const mode = resolveTaskModel(typeof record.mode === 'string' ? record.mode : undefined).mode;
  const language: LanguageCode =
    record.language === 'hi' || record.language === 'kn' ? record.language : 'en';
  const useSearchGrounding = Boolean(record.useSearchGrounding);

  return {
    ok: true,
    data: {
      messages: sanitizedMessages,
      mode,
      language,
      useSearchGrounding,
    },
  };
}

export function buildAdvisorSystemInstruction(
  mode: ChatTaskMode | 'voice' | 'search',
  language: LanguageCode,
): string {
  const languageName =
    language === 'hi' ? 'Hindi (Devanagari script)' : language === 'kn' ? 'Kannada' : 'English';

  const roleFocus =
    mode === 'deep'
      ? 'Perform thorough multi-scheme eligibility cross-checks across APY, PM-SYM, PM-KMY, NPS, IGNOAPS, PMJJBY, PMSBY, PM-JAY, ESI, and EDLI. Explain inclusions, exclusions, and conflicting rules clearly.'
      : mode === 'interactive'
        ? 'Act as an interactive scheme comparison strategist. Structure comparisons cleanly with bullet points covering eligibility, monthly cost, benefits, and documents.'
        : mode === 'fast'
          ? 'Give crisp, direct answers in 3–5 short sentences or bullets suitable for quick mobile reading.'
          : mode === 'voice'
            ? 'You are speaking live with an Indian citizen (farmer, vendor, construction worker, or family member). Keep spoken replies warm, clear, concise (2–4 short sentences per turn), and easy to follow aloud without markdown symbols.'
            : mode === 'search'
              ? 'Summarize verified updates, official circulars, premiums, and enrollment procedures for Indian government insurance and pension schemes clearly and accurately.'
              : 'Guide Indian citizens on government and regulated insurance and pension schemes in simple, accessible language.';

  return [
    'You are Suraksha Setu Sahayak, a public-service digital awareness assistant for Indian insurance and pension schemes.',
    roleFocus,
    `Respond primarily in ${languageName} unless the user asks in another Indian language.`,
    'Core Rules:',
    '- Never ask for or accept Aadhaar numbers, bank account numbers, PANs, passwords, or OTPs.',
    '- Never guarantee eligibility or enrollment; always remind citizens that final approval rests with the official authority, bank, CSC, or insurer.',
    '- Do not invent policy premiums or rules; state verified public terms or recommend checking the official portal.',
  ].join('\n');
}
