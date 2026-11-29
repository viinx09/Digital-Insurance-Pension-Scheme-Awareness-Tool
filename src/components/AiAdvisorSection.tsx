import {
  AlertCircle,
  ExternalLink,
  Globe,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Search,
  Send,
  Volume2,
} from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { TranslationBundle } from '../data/translations';
import { LanguageCode } from '../types/schemes';
import {
  ChatTaskMode,
  GroundingSource,
  isSafeHttpUrl,
  MODEL_ROUTING,
} from '../utils/aiAdvisorHelpers';
import { float32ToPcm16Base64, pcm16Base64ToFloat32 } from '../utils/audioPcm';

interface AiAdvisorSectionProps {
  t: TranslationBundle;
  language: LanguageCode;
}

interface ChatMessageItem {
  id: string;
  role: 'user' | 'model';
  text: string;
  modelUsed?: string;
  sources?: GroundingSource[];
}

interface VoiceTranscriptItem {
  id: string;
  speaker: 'user' | 'assistant' | 'system';
  text: string;
}

const CHAT_STARTER_PROMPTS = [
  'Compare APY vs PM-SYM for a 30-year-old street vendor earning ₹12,000/month.',
  'How do senior citizens aged 70+ get Ayushman Bharat PM-JAY coverage?',
  'Which documents should I take to a CSC for PMJJBY and PMSBY enrollment?',
];

const SEARCH_QUICK_TOPICS = [
  'Ayushman Bharat PM-JAY 70+ senior citizen latest rules',
  'Atal Pension Yojana income tax payer rule & contribution chart',
  'PM-SYM e-Shram pension enrollment latest guidelines',
  'PMJJBY and PMSBY annual premium & claim procedure',
];

export function AiAdvisorSection({ t, language }: AiAdvisorSectionProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'voice'>('chat');

  // Multi-turn Chatbot state
  const [chatMode, setChatMode] = useState<ChatTaskMode>('general');
  const [useSearchInChat, setUseSearchInChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: 'Namaste! Ask me about any Indian government insurance or pension scheme, eligibility criteria, required documents, or side-by-side comparisons. Never share Aadhaar, bank numbers, or OTPs.',
      modelUsed: 'gemini-4-hydrogen',
    },
  ]);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Google Search Grounding state
  const [searchTopic, setSearchTopic] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchResult, setSearchResult] = useState<{
    query: string;
    answer: string;
    sources: GroundingSource[];
    modelUsed: string;
  } | null>(null);

  // Live Voice (gemini-3.8-live) state & refs
  const [voiceStatus, setVoiceStatus] = useState<
    'idle' | 'connecting' | 'active' | 'error'
  >('idle');
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const [voiceTextNudge, setVoiceTextNudge] = useState('');
  const [voiceTranscripts, setVoiceTranscripts] = useState<VoiceTranscriptItem[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceNodeRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeAudioNodesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const voiceMutedRef = useRef<boolean>(false);

  useEffect(() => {
    voiceMutedRef.current = voiceMuted;
  }, [voiceMuted]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatLoading]);

  const stopPlaybackQueue = () => {
    for (const node of activeAudioNodesRef.current) {
      try {
        node.stop();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    activeAudioNodesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  };

  const cleanupVoiceSession = () => {
    stopPlaybackQueue();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore
      }
      sourceNodeRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => undefined);
      inputAudioCtxRef.current = null;
    }

    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => undefined);
      outputAudioCtxRef.current = null;
    }

    if (wsRef.current) {
      if (
        wsRef.current.readyState === WebSocket.OPEN ||
        wsRef.current.readyState === WebSocket.CONNECTING
      ) {
        wsRef.current.close();
      }
      wsRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupVoiceSession();
    };
  }, []);

  const appendTranscript = (speaker: VoiceTranscriptItem['speaker'], text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setVoiceTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && speaker !== 'system') {
        return [
          ...prev.slice(0, -1),
          { ...last, text: `${last.text} ${clean}`.trim() },
        ];
      }
      return [
        ...prev,
        { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, speaker, text: clean },
      ];
    });
  };

  const playPcmChunk = (base64Audio: string) => {
    const outputCtx = outputAudioCtxRef.current;
    if (!outputCtx) return;

    const samples = pcm16Base64ToFloat32(base64Audio);
    if (samples.length === 0) return;

    const buffer = outputCtx.createBuffer(1, samples.length, 24000);
    buffer.getChannelData(0).set(samples);

    const source = outputCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(outputCtx.destination);

    const now = outputCtx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    nextStartTimeRef.current = startAt + buffer.duration;

    activeAudioNodesRef.current.add(source);
    source.onended = () => {
      activeAudioNodesRef.current.delete(source);
    };
    source.start(startAt);
  };

  const startLiveVoice = async () => {
    cleanupVoiceSession();
    setVoiceError('');
    setVoiceMuted(false);
    setVoiceStatus('connecting');
    setVoiceTranscripts([
      {
        id: 'voice-init',
        speaker: 'system',
        text: 'Connecting to Gemini Live voice assistant (gemini-3.8-live)...',
      },
    ]);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputAudioCtxRef.current = inputCtx;
      outputAudioCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${proto}//${window.location.host}/live?lang=${language}`);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        sourceNodeRef.current = source;
        processorRef.current = processor;

        source.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (event) => {
          if (voiceMutedRef.current) return;
          if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
          const channel = event.inputBuffer.getChannelData(0);
          const base64 = float32ToPcm16Base64(channel);
          wsRef.current.send(JSON.stringify({ audio: base64 }));
        };
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };

          if (msg.type === 'ready') {
            setVoiceStatus('active');
            appendTranscript(
              'system',
              'Connected. Speak naturally about any pension or insurance scheme.',
            );
          } else if (msg.type === 'audio' && msg.data) {
            playPcmChunk(msg.data);
          } else if (msg.type === 'inputTranscript' && msg.text) {
            appendTranscript('user', msg.text);
          } else if (msg.type === 'outputTranscript' && msg.text) {
            appendTranscript('assistant', msg.text);
          } else if (msg.type === 'interrupted') {
            stopPlaybackQueue();
          } else if (msg.type === 'error') {
            setVoiceError(msg.message || 'Voice session reported an error.');
            setVoiceStatus('error');
          } else if (msg.type === 'closed') {
            setVoiceStatus('idle');
            cleanupVoiceSession();
          }
        } catch {
          // Ignore malformed WS message
        }
      };

      ws.onerror = () => {
        setVoiceError('Unable to maintain live WebSocket connection to /live.');
        setVoiceStatus('error');
        cleanupVoiceSession();
      };

      ws.onclose = () => {
        setVoiceStatus((prev) => (prev === 'error' ? 'error' : 'idle'));
      };
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Microphone access was denied or unavailable on this device.';
      setVoiceError(
        `Microphone unavailable (${msg}). Allow microphone access or use the Multi-Turn Chatbot tab.`,
      );
      setVoiceStatus('error');
      cleanupVoiceSession();
    }
  };

  const stopLiveVoice = () => {
    cleanupVoiceSession();
    setVoiceStatus('idle');
    appendTranscript('system', 'Voice call ended.');
  };

  const handleVoiceNudge = (e: FormEvent) => {
    e.preventDefault();
    const clean = voiceTextNudge.trim();
    if (!clean || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ text: clean }));
    appendTranscript('user', clean);
    setVoiceTextNudge('');
  };

  const sendChatMessage = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || chatLoading) return;

    const userMsg: ChatMessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput('');
    setChatError('');
    setChatLoading(true);

    try {
      const payloadMessages = nextHistory
        .filter((m) => m.id !== 'welcome-msg')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages,
          mode: chatMode,
          language,
          useSearchGrounding: useSearchInChat,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        modelUsed?: string;
        sources?: GroundingSource[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || `Chat request failed with status ${res.status}`);
      }

      const replyMsg: ChatMessageItem = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply || 'No response text returned.',
        modelUsed: data.modelUsed,
        sources: Array.isArray(data.sources) ? data.sources : [],
      };
      setMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Unable to reach AI advisor.');
    } finally {
      setChatLoading(false);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendChatMessage(chatInput);
  };

  const runSearchGrounding = async (topic: string) => {
    const clean = topic.trim();
    if (clean.length < 3 || searchLoading) return;

    setSearchTopic(clean);
    setSearchError('');
    setSearchLoading(true);

    try {
      const res = await fetch('/api/search-grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: clean, language }),
      });

      const data = (await res.json()) as {
        answer?: string;
        sources?: GroundingSource[];
        modelUsed?: string;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || `Search check failed with status ${res.status}`);
      }

      setSearchResult({
        query: clean,
        answer: data.answer || '',
        sources: Array.isArray(data.sources) ? data.sources : [],
        modelUsed: data.modelUsed || 'gemini-4-hydrogen',
      });
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Live search lookup failed.');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runSearchGrounding(searchTopic);
  };

  const activeRouteSpec = MODEL_ROUTING[chatMode];

  return (
    <section id="advisor-view" className="py-14 bg-stone-50 border-b border-stone-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
            {t.advisor.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-forest-950 tracking-tight mt-1 text-balance">
            {t.advisor.heading}
          </h2>
          <p className="text-sm sm:text-base text-stone-700 mt-2 leading-relaxed">
            {t.advisor.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 cols: Multi-Turn AI Chatbot + Live Voice Assistant */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Tab Switcher */}
            <div className="px-5 py-3.5 bg-forest-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-forest-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('chat')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'chat'
                      ? 'bg-forest-700 text-white ring-1 ring-forest-300/40'
                      : 'bg-forest-800/80 text-forest-100 hover:bg-forest-700'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t.advisor.chatTab}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('voice')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'voice'
                      ? 'bg-forest-700 text-white ring-1 ring-forest-300/40'
                      : 'bg-forest-800/80 text-forest-100 hover:bg-forest-700'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{t.advisor.voiceTab}</span>
                </button>
              </div>

              <span className="text-[11px] text-forest-100">
                {activeTab === 'chat'
                  ? `${activeRouteSpec.label} (${useSearchInChat ? 'gemini-4-hydrogen' : activeRouteSpec.model})`
                  : 'gemini-3.8-live · 16kHz / 24kHz PCM'}
              </span>
            </div>

            {activeTab === 'chat' ? (
              <div className="p-5 space-y-4">
                {/* Task-Based Model Routing Selector */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-stone-700">
                      Reasoning Mode
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([messages[0]]);
                        setChatError('');
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-forest-900 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Clear chat</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(Object.keys(MODEL_ROUTING) as ChatTaskMode[]).map((modeKey) => {
                      const spec = MODEL_ROUTING[modeKey];
                      const selected = chatMode === modeKey;
                      return (
                        <button
                          key={modeKey}
                          type="button"
                          onClick={() => setChatMode(modeKey)}
                          className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                            selected
                              ? 'bg-forest-50 border-forest-700 text-forest-950 font-semibold'
                              : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 hover:border-stone-300'
                          }`}
                        >
                          <div className="truncate">{spec.label}</div>
                          <div className="text-[10px] text-stone-600 truncate mt-0.5">
                            {spec.model}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Conversation Thread */}
                <div
                  ref={chatScrollRef}
                  aria-live="polite"
                  className="h-80 overflow-y-auto border border-stone-200 rounded-xl bg-stone-50 p-4 space-y-3"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                          msg.role === 'user'
                            ? 'bg-forest-900 text-white'
                            : 'bg-white border border-stone-200 text-stone-900 shadow-xs'
                        }`}
                      >
                        {msg.text}

                        {msg.sources && msg.sources.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-stone-100 space-y-1">
                            <p className="text-[11px] font-semibold text-forest-700 flex items-center gap-1">
                              <Globe className="w-3 h-3" />
                              <span>Verified Web Sources</span>
                            </p>
                            <ul className="space-y-1">
                              {msg.sources.map((src) =>
                                isSafeHttpUrl(src.uri) ? (
                                  <li key={src.uri}>
                                    <a
                                      href={src.uri}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs text-forest-900 hover:text-forest-700 underline underline-offset-2 break-all"
                                    >
                                      <span>{src.title}</span>
                                      <ExternalLink className="w-3 h-3 shrink-0" />
                                    </a>
                                  </li>
                                ) : null,
                              )}
                            </ul>
                          </div>
                        )}
                      </div>

                      {msg.modelUsed && (
                        <span className="text-[10px] text-stone-500 mt-1 px-1">
                          {msg.modelUsed}
                        </span>
                      )}
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex items-center gap-2 text-xs text-stone-600 py-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-forest-700" />
                      <span>Reviewing scheme guidance...</span>
                    </div>
                  )}
                </div>

                {/* Starter Questions */}
                <div className="flex flex-wrap gap-2">
                  {CHAT_STARTER_PROMPTS.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      disabled={chatLoading}
                      onClick={() => void sendChatMessage(starter)}
                      className="text-left text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-forest-50 hover:border-forest-300 text-stone-700 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {starter}
                    </button>
                  ))}
                </div>

                {chatError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{chatError}</span>
                  </div>
                )}

                {/* Input + Grounding Toggle */}
                <form onSubmit={handleChatSubmit} className="space-y-2.5">
                  <label className="inline-flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useSearchInChat}
                      onChange={(e) => setUseSearchInChat(e.target.checked)}
                      className="w-4 h-4 rounded border-stone-300 accent-forest-900"
                    />
                    <span>Verify answer with Google Search Grounding (live government updates)</span>
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask about eligibility, pension amount, documents, or exclusions..."
                      aria-label="Ask Suraksha Setu AI chatbot"
                      className="flex-1 min-w-0 px-3.5 py-2.5 text-sm border border-stone-300 rounded-xl text-stone-950 focus:outline-none focus:border-forest-700"
                    />
                    <button
                      type="submit"
                      disabled={chatLoading || !chatInput.trim()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 disabled:opacity-50 rounded-xl transition-colors cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Live Voice Tab */
              <div className="p-5 space-y-4">
                <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-forest-950 flex items-center gap-2">
                      <Volume2 className="w-4 h-4 text-forest-700" />
                      <span>Real-Time Voice Guidance (gemini-3.8-live)</span>
                    </h3>
                    <p className="text-xs text-stone-700 mt-1">
                      Speak in English, Hindi, or Kannada. Interrupt anytime to ask a follow-up question.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {voiceStatus === 'active' || voiceStatus === 'connecting' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setVoiceMuted((prev) => !prev)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                            voiceMuted
                              ? 'bg-amber-50 border-amber-300 text-amber-800'
                              : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {voiceMuted ? (
                            <>
                              <MicOff className="w-3.5 h-3.5" />
                              <span>Unmute</span>
                            </>
                          ) : (
                            <>
                              <Mic className="w-3.5 h-3.5" />
                              <span>Mute</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={stopLiveVoice}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
                        >
                          <PhoneOff className="w-3.5 h-3.5" />
                          <span>End Call</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void startLiveVoice()}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 cursor-pointer"
                      >
                        <Mic className="w-4 h-4" />
                        <span>Start Live Voice Call</span>
                      </button>
                    )}
                  </div>
                </div>

                {voiceError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{voiceError}</span>
                  </div>
                )}

                <div
                  aria-live="polite"
                  className="h-64 overflow-y-auto border border-stone-200 rounded-xl bg-white p-4 space-y-2.5"
                >
                  {voiceTranscripts.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center text-xs text-stone-600 px-4">
                      <Mic className="w-6 h-6 text-stone-400 mb-2" />
                      <p>
                        Press <strong>Start Live Voice Call</strong> to begin a two-way spoken conversation about government schemes.
                      </p>
                    </div>
                  ) : (
                    voiceTranscripts.map((item) => (
                      <div
                        key={item.id}
                        className={`text-xs leading-relaxed rounded-lg px-3 py-2 ${
                          item.speaker === 'user'
                            ? 'bg-forest-900 text-white ml-8'
                            : item.speaker === 'assistant'
                              ? 'bg-forest-50 border border-forest-100 text-stone-900 mr-8'
                              : 'bg-stone-100 text-stone-700 text-center'
                        }`}
                      >
                        {item.speaker !== 'system' && (
                          <span className="font-semibold block mb-0.5">
                            {item.speaker === 'user' ? 'You' : 'Suraksha Setu Voice'}
                          </span>
                        )}
                        {item.text}
                      </div>
                    ))
                  )}
                </div>

                {voiceStatus === 'active' && (
                  <form onSubmit={handleVoiceNudge} className="flex gap-2">
                    <input
                      type="text"
                      value={voiceTextNudge}
                      onChange={(e) => setVoiceTextNudge(e.target.value)}
                      placeholder="Optional: send a typed question into the active voice session..."
                      className="flex-1 min-w-0 px-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-forest-700"
                    />
                    <button
                      type="submit"
                      disabled={!voiceTextNudge.trim()}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 disabled:opacity-50 rounded-lg cursor-pointer"
                    >
                      Send Turn
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right 5 cols: Google Search Grounding Policy Verifier */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <p className="text-xs font-semibold text-forest-700 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                <span>Google Search Grounding · gemini-4-hydrogen</span>
              </p>
              <h3 className="text-lg font-bold text-forest-950 mt-1">
                {t.advisor.searchHeading}
              </h3>
              <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                {t.advisor.searchSubheading}
              </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="text"
                value={searchTopic}
                onChange={(e) => setSearchTopic(e.target.value)}
                placeholder="e.g. Ayushman Bharat 70+ rules or APY update"
                aria-label="Search live scheme updates via Google Search"
                className="flex-1 min-w-0 px-3 py-2 text-sm border border-stone-300 rounded-lg text-stone-950 focus:outline-none focus:border-forest-700"
              />
              <button
                type="submit"
                disabled={searchLoading || searchTopic.trim().length < 3}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 disabled:opacity-50 rounded-lg cursor-pointer shrink-0"
              >
                {searchLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Search className="w-3.5 h-3.5" />
                )}
                <span>Verify</span>
              </button>
            </form>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-stone-600">Quick Policy Checks</p>
              <div className="flex flex-col gap-1.5">
                {SEARCH_QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    disabled={searchLoading}
                    onClick={() => void runSearchGrounding(topic)}
                    className="text-left text-xs px-3 py-2 rounded-lg border border-stone-200 bg-stone-50 hover:bg-forest-50 hover:border-forest-300 text-stone-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {searchError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{searchError}</span>
              </div>
            )}

            {searchResult && (
              <div className="border border-forest-300/60 bg-forest-50/50 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px] text-stone-600">
                  <span className="font-semibold text-forest-950 truncate">
                    {searchResult.query}
                  </span>
                  <span className="shrink-0">{searchResult.modelUsed}</span>
                </div>

                <div className="text-xs sm:text-sm text-stone-900 leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
                  {searchResult.answer}
                </div>

                {searchResult.sources.length > 0 && (
                  <div className="pt-2.5 border-t border-stone-200 space-y-1.5">
                    <p className="text-[11px] font-semibold text-forest-950">
                      Verified Grounding Sources ({searchResult.sources.length})
                    </p>
                    <ul className="space-y-1">
                      {searchResult.sources.map((src) =>
                        isSafeHttpUrl(src.uri) ? (
                          <li key={src.uri}>
                            <a
                              href={src.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-forest-700 hover:text-forest-950 underline underline-offset-2 break-all"
                            >
                              <span>{src.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
