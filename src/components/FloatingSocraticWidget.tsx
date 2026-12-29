import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareText, Send, Sparkles, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'mentor';
  content: string;
  mode?: string;
}

const STARTER_PROMPTS = [
  'Kenapa suara mayoritas nggak selalu benar?',
  'Apa bedanya ideologi terbuka dan tertutup?',
  'Adu argumen: sahabat pakai uang kas vs kejujuran',
  'Jelaskan Pasal 28E dan 28J dengan bahasa santai',
];

const MAX_RETRIES = 2; // 1 percobaan awal + 2 kali retry otomatis
const BUSY_MESSAGE = 'Server Gemini sedang sibuk, silahkan coba sesaat lagi.';

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

/**
 * Global floating Socratic AI chatbot accessible from every page.
 * Calls /api/socratic (Vercel Serverless Function) with 2 automatic retries
 * before showing a clean busy message.
 */
export function FloatingSocraticWidget() {
  const { activeSection } = usePlatform();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const contextType =
    activeSection === 'simulator'
      ? 'dilemma'
      : activeSection === 'court'
        ? 'court'
        : 'knowledge';

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content: clean },
    ]);
    setInput('');
    setLoading(true);

    try {
      for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
        try {
          const response = await fetch('/api/socratic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contextType,
              contextId: `floating-${activeSection}`,
              contextSummary: `Pengguna sedang berada di halaman ${activeSection} platform Pancasila — The Humanity Test dan ingin berdiskusi, bertanya, atau mengadu argumen.`,
              userPrompt: clean,
            }),
          });

          const contentType = response.headers.get('content-type') || '';
          if (response.ok && contentType.includes('application/json')) {
            const data = (await response.json()) as { reply?: string };
            if (typeof data?.reply === 'string' && data.reply.trim()) {
              setMessages((prev) => [
                ...prev,
                {
                  id: `m-${Date.now()}`,
                  role: 'mentor',
                  content: data.reply!.trim(),
                  mode: 'Gemini AI Live',
                },
              ]);
              return;
            }
          }
        } catch {
          // Lanjut ke percobaan berikutnya
        }

        if (attempt < MAX_RETRIES) {
          await delay(600 * (attempt + 1));
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'mentor',
          content: BUSY_MESSAGE,
          mode: 'Koneksi Sibuk',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-16 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Chatbot Mitra Sokratik"
            className="w-[calc(100vw-2.5rem)] max-w-[390px] h-[520px] max-h-[75vh] rounded-2xl border border-[#161616]/15 bg-[#F9F8F5] shadow-[0_24px_60px_rgba(22,22,22,0.2)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <header className="px-5 py-4 bg-[#161616] text-[#F9F8F5] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-[#B91C1C] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-bold leading-tight truncate">
                    Mitra Sokratik
                  </h2>
                  <p className="text-[11px] text-[#F9F8F5]/70 truncate">
                    Tanya, diskusi & uji argumen Pancasila
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup chat Mitra Sokratik"
                className="p-1.5 rounded-lg text-[#F9F8F5]/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white border border-[#161616]/10 p-4 text-sm text-[#161616] leading-relaxed">
                    Halo! Ada hal yang bikin bingung atau mau adu argumen soal kasus Pancasila? Tulis pertanyaanmu atau pilih topik di bawah.
                  </div>

                  <div className="flex flex-col gap-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left text-xs font-medium px-3.5 py-2.5 rounded-xl bg-white border border-[#161616]/12 text-[#161616] hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-[#161616] text-[#F9F8F5] rounded-br-sm'
                          : 'bg-white border border-[#161616]/12 text-[#161616] rounded-bl-sm'
                      }`}
                    >
                      {msg.content}
                      {msg.mode && (
                        <span className="block mt-2 text-[10px] font-semibold text-[#8F6B24]">
                          {msg.mode}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-white border border-[#161616]/12 px-4 py-3 text-xs text-[#57534E]">
                    Sedang memikirkan tanggapan…
                  </div>
                </div>
              )}
              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-[#161616]/12 bg-white flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tulis pertanyaan atau argumenmu…"
                className="flex-1 min-w-0 rounded-xl border border-[#161616]/15 bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#57534E]/70 focus:outline-none focus:border-[#B91C1C]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Kirim pesan"
                className="w-10 h-10 rounded-xl bg-[#B91C1C] text-white flex items-center justify-center hover:bg-[#991B1B] disabled:opacity-40 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Tutup Mitra Sokratik' : 'Buka chatbot Mitra Sokratik'}
        className="group inline-flex items-center gap-2.5 px-4 sm:px-5 py-3.5 rounded-full bg-[#161616] text-[#F9F8F5] shadow-[0_12px_32px_rgba(22,22,22,0.28)] hover:bg-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
      >
        <MessageSquareText className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
          {open ? 'Tutup Chat' : 'Tanya Sokratik'}
        </span>
      </button>
    </div>
  );
}
