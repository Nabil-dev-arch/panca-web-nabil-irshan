import { FormEvent, useState } from 'react';
import { MessageSquarePlus, Send, Star } from 'lucide-react';
import { containsProfanity } from '../utils/profanityFilter';
import { playClick, playSuccess, playWrong } from '../utils/soundFx';

interface FeedbackItem {
  id: string;
  name: string;
  category: string;
  rating: number;
  message: string;
  createdAt: string;
  emailed: boolean;
}

const TARGET_EMAIL = 'nabil20161717@gmail.com';
const FEEDBACK_KEY = 'panca_feedback_items_v2';
const CATEGORIES = ['Materi', 'Tampilan & UI', 'Kuis & Room', 'Suara & Tema', 'Lainnya'];

function loadFeedback(): FeedbackItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FEEDBACK_KEY);
    const parsed = raw ? (JSON.parse(raw) as FeedbackItem[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function FeedbackSection() {
  const [items, setItems] = useState<FeedbackItem[]>(() => loadFeedback());
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const cleanName = name.trim() || 'Anonim';
    const cleanMsg = message.trim();
    if (!cleanMsg) return;

    // Filter kata kasar sebelum dikirim
    if (containsProfanity(cleanName) || containsProfanity(cleanMsg)) {
      playWrong();
      setStatusMsg({
        type: 'err',
        text: 'Mohon gunakan bahasa yang sopan tanpa kata kasar sebelum mengirim masukan.',
      });
      return;
    }

    setSending(true);
    setStatusMsg(null);
    let emailed = false;

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Pancasila Web] ${category} (${rating}/5) dari ${cleanName}`,
          nama: cleanName,
          kategori: category,
          rating: `${rating} / 5 bintang`,
          pesan: cleanMsg,
        }),
      });
      if (res.ok) emailed = true;
    } catch {
      emailed = false;
    }

    const newItem: FeedbackItem = {
      id: `fb-${Date.now()}`,
      name: cleanName,
      category,
      rating,
      message: cleanMsg,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      emailed,
    };

    const next = [newItem, ...items].slice(0, 12);
    setItems(next);
    try {
      window.localStorage.setItem(FEEDBACK_KEY, JSON.stringify(next));
    } catch {
      // abaikan
    }

    setName('');
    setMessage('');
    setRating(5);
    setSending(false);
    playSuccess();
    setStatusMsg({
      type: 'ok',
      text: emailed
        ? `Terima kasih! Masukanmu sudah terkirim otomatis ke ${TARGET_EMAIL}.`
        : 'Terima kasih! Masukanmu tersimpan (pengiriman email otomatis sedang offline).',
    });
  };

  return (
    <section
      id="world-feedback"
      className="border-t border-[#161616]/12 bg-white py-16 sm:py-20 px-6 sm:px-10 lg:px-14"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            <span>Kritik & Saran</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#161616]">
            Kirim masukan langsung ke tim pengembang
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Pesanmu otomatis dikirim ke email pengembang ({TARGET_EMAIL}) dengan filter kesopanan otomatis agar diskusi tetap nyaman dan membangun.
          </p>

          {items.length > 0 && (
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F6B24]">
                Riwayat Masukan ({items.length})
              </p>
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-[#161616]/10 bg-[#F9F8F5] p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#161616] truncate">
                        {item.name} · {item.category}
                      </span>
                      <span className="text-[#8F6B24] font-semibold shrink-0 tabular-nums">
                        {item.rating}/5 ★
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {item.message}
                    </p>
                    <p className="text-[11px] text-[#57534E]/75">
                      {item.createdAt} {item.emailed ? '· Terkirim ke email' : '· Tersimpan lokal'}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="lg:col-span-7 rounded-2xl border border-[#161616]/12 bg-[#F9F8F5] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="fb-name" className="text-xs font-bold text-[#161616]">
                Nama (opsional)
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Boleh dikosongkan (Anonim)"
                className="w-full rounded-xl border border-[#161616]/15 bg-white px-3.5 py-2.5 text-sm text-[#161616] focus:outline-none focus:border-[#B91C1C]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fb-category" className="text-xs font-bold text-[#161616]">
                Kategori
              </label>
              <select
                id="fb-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  playClick();
                }}
                className="w-full rounded-xl border border-[#161616]/15 bg-white px-3.5 py-2.5 text-sm text-[#161616] focus:outline-none focus:border-[#B91C1C]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#161616] block">
              Penilaian Pengalaman Belajar
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    setRating(num);
                    playClick();
                  }}
                  aria-label={`Beri nilai ${num} dari 5`}
                  className="p-1.5 rounded-lg hover:bg-white transition-colors"
                >
                  <Star
                    className={`w-5 h-5 ${
                      num <= rating
                        ? 'text-[#8F6B24] fill-[#8F6B24]'
                        : 'text-[#57534E]/40'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-semibold text-[#57534E] ml-1 tabular-nums">
                {rating} / 5
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="fb-message" className="text-xs font-bold text-[#161616]">
              Kritik & Saran
            </label>
            <textarea
              id="fb-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan kritik, saran, atau ide perbaikan dengan bahasa yang sopan..."
              className="w-full rounded-xl border border-[#161616]/15 bg-white px-3.5 py-3 text-sm text-[#161616] focus:outline-none focus:border-[#B91C1C]"
            />
          </div>

          <div className="space-y-2">
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{sending ? 'Mengirim ke Email...' : 'Kirim Kritik & Saran'}</span>
            </button>
            {statusMsg && (
              <p
                className={`text-xs font-bold ${
                  statusMsg.type === 'ok' ? 'text-emerald-700' : 'text-[#B91C1C]'
                }`}
              >
                {statusMsg.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
