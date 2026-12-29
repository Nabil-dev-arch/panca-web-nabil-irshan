import { FormEvent, useState } from 'react';
import { MessageSquarePlus, Send, Star } from 'lucide-react';
import { playClick, playSuccess } from '../utils/soundFx';

interface FeedbackItem {
  id: string;
  name: string;
  category: string;
  rating: number;
  message: string;
  createdAt: string;
}

const FEEDBACK_KEY = 'panca_feedback_items_v1';
const CATEGORIES = ['Materi', 'Tampilan & UI', 'Kuis & Room', 'Lainnya'];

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
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanMsg = message.trim();
    if (!cleanMsg) return;

    const newItem: FeedbackItem = {
      id: `fb-${Date.now()}`,
      name: name.trim() || 'Anonim',
      category,
      rating,
      message: cleanMsg,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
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
    setSubmitted(true);
    playSuccess();
    window.setTimeout(() => setSubmitted(false), 3500);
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
            Bantu kami membuat platform ini lebih baik
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Punya masukan soal materi Pancasila, kenyamanan tampilan, suara, atau ide fitur baru untuk kelas TRPL 1B Polmed? Tuliskan langsung di sini.
          </p>

          {items.length > 0 && (
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F6B24]">
                Masukan Tersimpan ({items.length})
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
                    <p className="text-[11px] text-[#57534E]/75">{item.createdAt}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#161616]/12 bg-[#F9F8F5] p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="fb-name"
                className="text-xs font-bold text-[#161616]"
              >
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
              <label
                htmlFor="fb-category"
                className="text-xs font-bold text-[#161616]"
              >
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
            <label
              htmlFor="fb-message"
              className="text-xs font-bold text-[#161616]"
            >
              Kritik & Saran
            </label>
            <textarea
              id="fb-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan kritik, saran, atau bagian yang menurutmu paling membantu..."
              className="w-full rounded-xl border border-[#161616]/15 bg-white px-3.5 py-3 text-sm text-[#161616] focus:outline-none focus:border-[#B91C1C]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B91C1C] text-white text-sm font-bold hover:bg-[#991B1B] transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Kirim Masukan</span>
            </button>
            {submitted && (
              <span className="text-xs font-bold text-emerald-700">
                Terima kasih! Masukanmu sudah tersimpan.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
