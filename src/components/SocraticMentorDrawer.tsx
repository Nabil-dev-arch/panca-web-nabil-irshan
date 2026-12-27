import { FormEvent, useId, useState } from 'react';
import { BookOpen, MessageSquareText, Send } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface SocraticMentorDrawerProps {
  contextType: 'knowledge' | 'dilemma' | 'court';
  contextId: string;
  contextSummary: string;
  suggestedPrompts: string[];
}

interface DialogueMessage {
  id: string;
  role: 'user' | 'mentor';
  content: string;
  mode?: string;
  sources?: string[];
}

/**
 * Interactive Socratic dialogue widget inside ReadingDrawer.
 * Calls the secure server endpoint /api/socratic (Vercel Serverless Function)
 * which reads GEMINI_API_KEY from environment variables without exposing it to the browser.
 * Falls back cleanly to structured analysis when the endpoint is unavailable.
 */
export function SocraticMentorDrawer({
  contextType,
  contextId,
  contextSummary,
  suggestedPrompts,
}: SocraticMentorDrawerProps) {
  const { askSocraticMentor } = usePlatform();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<DialogueMessage[]>([]);

  const inputId = useId();
  const panelId = useId();

  const submitPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content: clean },
    ]);
    setInput('');
    setLoading(true);

    let errorReason = '';
    try {
      const response = await fetch('/api/socratic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contextType,
          contextId,
          contextSummary,
          userPrompt: clean,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = (await response.json()) as { reply?: string };
        const replyText = data?.reply;
        if (typeof replyText === 'string' && replyText.trim()) {
          setMessages((prev) => [
            ...prev,
            {
              id: `m-${Date.now()}`,
              role: 'mentor',
              content: replyText,
              mode: 'Gemini AI Live',
            },
          ]);
          return;
        }
      }

      if (contentType.includes('application/json')) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        errorReason = errData.error || `HTTP ${response.status}`;
      } else {
        errorReason =
          'Endpoint /api/socratic tidak aktif (biasanya karena dijalankan lewat npm run dev biasa, bukan Vercel / npx vercel dev).';
      }
      throw new Error(errorReason);
    } catch {
      const res = await askSocraticMentor({
        contextType,
        contextId,
        contextSummary,
        userPrompt: clean,
      });
      const note = errorReason ? `[Catatan koneksi AI: ${errorReason}]\n\n` : '';
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'mentor',
          content: `${note}${res.reply}`,
          mode: 'Mode Analisis Terstruktur',
          sources: res.sources,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitPrompt(input);
  };

  return (
    <div className="border-t border-[#161616]/12 pt-6">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center justify-between gap-4 text-left group rounded-lg py-1 transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="w-9 h-9 rounded-lg border border-[#161616]/12 bg-white flex items-center justify-center text-[#B91C1C] group-hover:bg-[#B91C1C] group-hover:border-[#B91C1C] group-hover:text-white transition-[color,background-color,border-color] shrink-0">
            <MessageSquareText size={16} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h4 className="font-serif text-xl font-medium tracking-tight text-[#161616]">
              Dialog Sokratik
            </h4>
            <p className="text-xs text-[#57534E]">
              Uji argumenmu bersama asisten AI berbasis nilai Pancasila dan UUD 1945.
            </p>
          </div>
        </div>
        <span className="text-xs font-medium text-[#B91C1C] shrink-0">
          {open ? 'Tutup' : 'Buka'}
        </span>
      </button>

      {open && (
        <div id={panelId} className="mt-5 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => void submitPrompt(p)}
                  className="text-left text-xs px-3.5 py-2 rounded-lg border border-[#161616]/12 bg-white hover:border-[#B91C1C] hover:text-[#B91C1C] text-[#161616] transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  “{p}”
                </button>
              ))}
            </div>
          )}

          <div
            role="log"
            aria-live="polite"
            aria-label="Riwayat dialog Sokratik"
            className={
              messages.length > 0
                ? 'space-y-3 max-h-72 overflow-y-auto overscroll-contain pr-1'
                : 'sr-only'
            }
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-lg p-4 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-[#F2EFE9] text-[#161616] ml-8 border border-[#161616]/8'
                    : 'bg-white border border-[#161616]/12 text-[#161616] mr-6'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-medium text-[#57534E] mb-1.5">
                  <span className="flex items-center gap-1.5">
                    {msg.role === 'mentor' && (
                      <BookOpen
                        size={12}
                        aria-hidden="true"
                        className="text-[#B91C1C]"
                      />
                    )}
                    {msg.role === 'user' ? 'Argumen Kamu' : 'Mitra Sokratik'}
                  </span>
                  {msg.mode && <span>{msg.mode}</span>}
                </div>
                <p>{msg.content}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <label htmlFor={inputId} className="sr-only">
              Tuliskan pendapatmu beserta alasannya
            </label>
            <input
              id={inputId}
              type="text"
              autoComplete="off"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Tuliskan pendapatmu beserta alasannya..."
              className="flex-1 min-w-0 rounded-lg border border-[#161616]/15 bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#57534E]/60 transition-[color,background-color,border-color] focus:border-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B91C1C]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 py-2.5 rounded-lg bg-[#B91C1C] text-white text-xs font-medium hover:bg-[#991B1B] disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 shrink-0 transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              <Send size={13} aria-hidden="true" />
              <span>{loading ? 'Mengirim...' : 'Kirim'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
