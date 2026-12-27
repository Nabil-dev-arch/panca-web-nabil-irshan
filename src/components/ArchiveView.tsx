import { KeyboardEvent, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ARCHIVE_DOCUMENTS } from '../data/archiveDocuments';
import { ArchiveDocument } from '../types/platform';
import { renderEditorialText } from '../utils/formatText';
import { ReadingDrawer } from './ui/ReadingDrawer';

const CATEGORIES = [
  'Semua',
  'Konstitusi & Regulasi',
  'Naskah Sejarah',
  'Publikasi BPIP & Negara',
  'Kajian Akademik',
  'Studi Kasus Nyata',
] as const;

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

/**
 * Minimalist Swiss-Nusantara single-column folio index ("Arsip 1945").
 */
export function ArchiveView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Semua');
  const [selectedDoc, setSelectedDoc] = useState<ArchiveDocument | null>(null);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_DOCUMENTS.filter((doc) => {
      const catMatch = category === 'Semua' || doc.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.citation.toLowerCase().includes(q) ||
        doc.authorOrInstitution.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  function handleFilterKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = CATEGORIES.findIndex((c) => c === category);
    let nextIdx = idx;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CATEGORIES.length - 1;
    else return;

    e.preventDefault();
    const nextCat = CATEGORIES[nextIdx];
    setCategory(nextCat);
    tabRefs.current[nextCat]?.focus();
  }

  return (
    <section
      aria-label="Arsip Primer dan Referensi Konstitusi"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-24 pb-20 px-6 font-sans"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="space-y-6">
          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
              Repositori Primer Terverifikasi
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.12] text-[#161616] text-balance">
              Arsip Konstitusi & Sejarah
            </h1>
          </div>

          <div className="relative">
            <label htmlFor="archive-search" className="sr-only">
              Cari arsip
            </label>
            <Search
              className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="archive-search"
              type="search"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari UUD 1945, Risalah BPUPKI, Putusan MK…"
              className={`w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] text-sm text-[#161616] placeholder:text-[#57534E]/70 transition-colors ${FOCUS_RING}`}
            />
          </div>

          <div className="border-b border-[#161616]/[0.12] pb-2">
            <div
              role="tablist"
              aria-label="Filter kategori arsip"
              onKeyDown={handleFilterKeyDown}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    ref={(el) => {
                      tabRefs.current[cat] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap py-1 text-[11px] uppercase tracking-[0.12em] border-b-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C] ${
                      active
                        ? 'border-[#161616] text-[#161616] font-semibold'
                        : 'border-transparent text-[#57534E] hover:text-[#161616] font-medium'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <div
          aria-live="polite"
          className="flex items-center justify-between gap-4 text-[11px] text-[#57534E]"
        >
          <span className="tabular-nums">
            Menampilkan {filteredDocs.length} dari {ARCHIVE_DOCUMENTS.length} naskah
          </span>
          {(query.trim() !== '' || category !== 'Semua') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('Semua');
              }}
              className={`text-[#B91C1C] hover:underline font-medium rounded ${FOCUS_RING}`}
            >
              Reset filter
            </button>
          )}
        </div>

        <div className="divide-y divide-[#161616]/[0.12] border-y border-[#161616]/[0.12]">
          {filteredDocs.length === 0 ? (
            <div className="py-14 text-center space-y-3" aria-live="polite">
              <p className="text-sm text-[#57534E]">
                Tidak ada arsip yang cocok dengan pencarianmu.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('Semua');
                }}
                className={`px-4 py-2 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] hover:border-[#B91C1C] text-xs font-medium text-[#161616] transition-colors ${FOCUS_RING}`}
              >
                Tampilkan semua naskah
              </button>
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDoc(doc)}
                className="w-full text-left py-5 px-2 sm:px-3 group flex items-center justify-between gap-6 hover:bg-[#F2EFE9]/60 rounded-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C]"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                    <span className="text-[#B91C1C] font-medium">
                      {doc.epistemicLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{doc.year}</span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#161616] group-hover:text-[#B91C1C] transition-colors text-pretty">
                    {doc.title}
                  </h2>
                  <p className="text-xs text-[#57534E] truncate">
                    {doc.authorOrInstitution}
                  </p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#57534E] group-hover:text-[#B91C1C] group-hover:translate-x-0.5 transition-[color,transform] duration-200 shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>
      </div>

      <ReadingDrawer
        open={Boolean(selectedDoc)}
        onClose={() => setSelectedDoc(null)}
        eyebrow={
          selectedDoc ? `${selectedDoc.code} · ${selectedDoc.epistemicLabel}` : ''
        }
        title={selectedDoc?.title ?? ''}
        subtitle={
          selectedDoc
            ? `${selectedDoc.authorOrInstitution} (${selectedDoc.year})`
            : ''
        }
      >
        {selectedDoc && (
          <div className="space-y-7 font-sans">
            <section className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
                Ringkasan Naskah
              </p>
              <p className="text-sm text-[#161616] leading-relaxed text-pretty">
                {renderEditorialText(selectedDoc.summary)}
              </p>
            </section>

            <section className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8F6B24] font-semibold">
                Kutipan Kunci Sumber Primer
              </p>
              {selectedDoc.keyExcerpts.map((excerpt, i) => (
                <blockquote
                  key={i}
                  className="font-serif italic text-lg leading-relaxed text-[#161616] border-l-2 border-[#B91C1C] pl-4 pr-3 py-2.5 bg-[#F2EFE9]/60 rounded-r-lg text-pretty"
                >
                  {excerpt}
                </blockquote>
              ))}
            </section>

            <section className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#57534E] font-semibold">
                Konteks Kritis
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed text-pretty">
                {renderEditorialText(selectedDoc.criticalContext)}
              </p>
            </section>

            <section className="border-t border-[#161616]/[0.12] pt-4 text-xs text-[#57534E] leading-relaxed">
              <strong className="text-[#161616] font-medium">
                Sitasi Terverifikasi:
              </strong>{' '}
              {selectedDoc.citation}
            </section>
          </div>
        )}
      </ReadingDrawer>
    </section>
  );
}
