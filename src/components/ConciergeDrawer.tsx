import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, Trash2, X } from 'lucide-react';
import { CONCIERGE_QUICK_PROMPTS } from '../data/studioData';

export interface ConciergeMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface ConciergeDrawerProps {
  open: boolean;
  seededPrompt: string | null;
  onConsumeSeededPrompt: () => void;
  onOpen: () => void;
  onClose: () => void;
  onOpenInquiry: () => void;
}

const STORAGE_KEY = 'vanguard_concierge_history_v1';

const WELCOME_MESSAGE: ConciergeMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Welcome to Vanguard Studio. I am your Client Director concierge for London and Tokyo. Ask me to recommend a retainer tier, walk through our case studies, or estimate your Q1 flagship timeline.',
  timestamp: 'Now',
};

function loadSavedMessages(): ConciergeMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [WELCOME_MESSAGE];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter(
        (item): item is ConciergeMessage =>
          item &&
          typeof item.id === 'string' &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.content === 'string',
      );
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return [WELCOME_MESSAGE];
}

export function ConciergeDrawer({
  open,
  seededPrompt,
  onConsumeSeededPrompt,
  onOpen,
  onClose,
  onOpenInquiry,
}: ConciergeDrawerProps) {
  const [messages, setMessages] = useState<ConciergeMessage[]>(() => loadSavedMessages());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Persist multi-turn conversation history in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  // Auto-scroll to latest message
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading, open]);

  // Focus input when opened & support Escape key
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      setErrorMessage(null);
      const timeLabel = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      const userTurn: ConciergeMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: timeLabel,
      };

      const historySnapshot = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userTurn]);
      setInput('');
      setLoading(true);

      try {
        const response = await fetch('/api/gemini/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: historySnapshot,
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || 'Unable to reach Vanguard Concierge right now.');
        }

        const assistantTurn: ConciergeMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        setMessages((prev) => [...prev, assistantTurn]);
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Connection interrupted. Please try sending your question again.',
        );
      } finally {
        setLoading(false);
      }
    },
    [loading, messages],
  );

  // Trigger seeded prompt automatically when drawer opens from a section CTA
  useEffect(() => {
    if (open && seededPrompt && !loading) {
      const promptToSend = seededPrompt;
      onConsumeSeededPrompt();
      void sendMessage(promptToSend);
    }
  }, [open, seededPrompt, loading, onConsumeSeededPrompt, sendMessage]);

  const handleClearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMessage(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      {/* Elevated floating AI Concierge trigger */}
      {!open && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open Vanguard AI Concierge"
          className="fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2.5 rounded-full border border-[#9e7425]/40 bg-[#0b0b0e]/95 px-4 text-xs font-semibold tracking-wide text-[#fafaf9] shadow-xl backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#e5c07b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] dark:border-[#e5c07b]/45 dark:bg-[#121218]/95 dark:text-[#fafaf9]"
        >
          <MessageSquare className="h-4 w-4 text-[#e5c07b]" aria-hidden="true" />
          <span className="whitespace-nowrap">AI Concierge</span>
        </button>
      )}

      {/* Slide-over Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Vanguard AI Concierge"
          onClick={onClose}
        >
          <aside
            data-lenis-prevent
            className="flex h-full w-full max-w-md flex-col border-l border-black/[0.1] bg-[#f7f6f2] text-[#0b0b0e] shadow-2xl dark:border-[#fafaf9]/[0.11] dark:bg-[#0b0b10] dark:text-[#fafaf9]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-black/[0.08] px-5 py-4 dark:border-[#fafaf9]/[0.09]">
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight">
                  Vanguard AI Concierge
                </h2>
                <p className="font-mono text-[11px] text-[#57534e] dark:text-[#a8a29e]">
                  Client Director · Booking & Scope Advisor
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleClearChat}
                  aria-label="Clear chat"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/[0.12] px-3 text-xs font-medium text-[#44403c] whitespace-nowrap shrink-0 transition-colors hover:border-[#9e7425] hover:text-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:text-[#b8b4ad] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Clear chat</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Vanguard AI Concierge"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.12] text-[#0b0b0e] transition-colors hover:border-[#9e7425] hover:text-[#9e7425] dark:border-[#fafaf9]/[0.14] dark:text-[#fafaf9] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick-Prompt Chips */}
            <div className="border-b border-black/[0.08] px-5 py-3.5 dark:border-[#fafaf9]/[0.08]">
              <p className="mb-2 font-mono text-[11px] text-[#57534e] dark:text-[#8c8882]">
                Quick Advisory Prompts
              </p>
              <div className="flex flex-wrap gap-2">
                {CONCIERGE_QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-lg border border-black/[0.12] bg-white px-3 py-1.5 text-left text-xs font-medium text-[#1c1917] transition-colors hover:border-[#9e7425] hover:text-[#9e7425] disabled:opacity-50 dark:border-[#fafaf9]/[0.12] dark:bg-[#14141b] dark:text-[#e7e5e4] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Stream */}
            <div
              ref={scrollContainerRef}
              className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
              data-testid="concierge-message-list"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] space-y-2 px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#0b0b0e] text-[#fafaf9] dark:bg-[#e5c07b] dark:text-[#070709]'
                          : 'border border-black/[0.09] bg-white text-[#1c1917] dark:border-[#fafaf9]/[0.1] dark:bg-[#13131a] dark:text-[#ebe9e4]'
                      }`}
                    >
                      {msg.content
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line, lineIdx) => {
                          const isBullet = /^([*•-]|\d+\.)\s+/.test(line);
                          const cleaned = isBullet
                            ? line.replace(/^([*•-]|\d+\.)\s+/, '')
                            : line;
                          const segments = cleaned.split(/(\*\*[^*]+\*\*)/g);
                          return (
                            <p
                              key={`${msg.id}-line-${lineIdx}`}
                              className={isBullet ? 'flex items-start gap-2' : ''}
                            >
                              {isBullet && (
                                <span
                                  className="mt-0.5 font-mono text-xs text-[#9e7425] dark:text-[#e5c07b]"
                                  aria-hidden="true"
                                >
                                  —
                                </span>
                              )}
                              <span>
                                {segments.map((seg, segIdx) => {
                                  if (seg.startsWith('**') && seg.endsWith('**')) {
                                    return (
                                      <strong
                                        key={segIdx}
                                        className="font-semibold text-[#0b0b0e] dark:text-[#fafaf9]"
                                      >
                                        {seg.slice(2, -2).replace(/\*/g, '')}
                                      </strong>
                                    );
                                  }
                                  return (
                                    <span key={segIdx}>
                                      {seg.replace(/\*/g, '')}
                                    </span>
                                  );
                                })}
                              </span>
                            </p>
                          );
                        })}
                    </div>
                    <span className="mt-1 font-mono text-[10px] text-[#78716c]">
                      {isUser ? 'You' : 'Vanguard Director'} · {msg.timestamp}
                    </span>
                  </div>
                );
              })}

              {loading && (
                <div className="flex flex-col items-start">
                  <div className="border border-black/[0.09] bg-white px-4 py-3 font-mono text-xs text-[#57534e] dark:border-[#fafaf9]/[0.1] dark:bg-[#13131a] dark:text-[#a8a29e]">
                    Composing response...
                  </div>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300"
                >
                  {errorMessage}
                </div>
              )}
            </div>

            {/* Footer Input + Direct Brief Shortcut */}
            <div className="border-t border-black/[0.08] bg-[#f7f6f2] p-4 dark:border-[#fafaf9]/[0.09] dark:bg-[#0b0b10]">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <label htmlFor="concierge-input" className="sr-only">
                  Ask Vanguard Studio Concierge
                </label>
                <input
                  id="concierge-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about scope, retainers, or Q1 dates..."
                  disabled={loading}
                  className="h-11 flex-1 border border-black/[0.15] bg-white px-3.5 text-sm text-[#0b0b0e] outline-none transition-colors placeholder:text-[#78716c] focus:border-[#9e7425] disabled:opacity-60 dark:border-[#fafaf9]/[0.15] dark:bg-[#14141b] dark:text-[#fafaf9] dark:focus:border-[#e5c07b]"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[#0b0b0e] text-[#fafaf9] transition-colors hover:bg-[#222028] disabled:opacity-40 dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[#57534e] dark:text-[#8c8882]">
                <span>Ready to lock a Q1 slot?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenInquiry();
                  }}
                  className="font-semibold text-[#9e7425] transition-colors hover:underline dark:text-[#e5c07b]"
                >
                  Open Project Brief
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
