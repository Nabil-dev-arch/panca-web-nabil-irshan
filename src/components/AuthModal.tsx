import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Database, LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

const XP_FORMATTER = new Intl.NumberFormat('id-ID');

/**
 * Editorial Convex Auth modal backed by fast PBKDF2 authentication actions.
 */
export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    convexConfigured,
    isAuthenticated,
    authModeLabel,
    user,
    reducedMotion,
    signInWithPassword,
    signUpWithPassword,
    signOutAccount,
  } = usePlatform();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!authModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAuthModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [authModalOpen, setAuthModalOpen]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const result =
        mode === 'signin'
          ? await signInWithPassword(username.trim(), password)
          : await signUpWithPassword(username.trim(), password);
      if (!result.ok) {
        setErrorMsg(result.error ?? 'Gagal masuk ke akun.');
      } else {
        setUsername('');
        setPassword('');
      }
    } catch {
      setErrorMsg(
        'Server Convex lokal tidak merespons. Progres tetap tersimpan aman di perangkat.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#161616]/45 backdrop-blur-[2px] p-4 overflow-y-auto overscroll-contain"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            transition={{
              duration: reducedMotion ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[#161616]/12 bg-[#F9F8F5] text-[#161616] p-6 sm:p-7 overscroll-contain"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-medium">
                  Akun &amp; Sinkronisasi
                </p>
                <h2
                  id="auth-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-balance"
                >
                  {isAuthenticated ? 'Profil Terhubung' : 'Simpan Jejak Nilai'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Tutup dialog akun"
                className="w-8 h-8 rounded-lg border border-[#161616]/12 text-[#57534E] hover:bg-[#161616] hover:border-[#161616] hover:text-[#F9F8F5] flex items-center justify-center transition-[color,background-color,border-color] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 rounded-lg border border-[#161616]/10 bg-white p-3.5 flex items-start gap-3 text-xs text-[#57534E]">
              <Database
                size={15}
                aria-hidden="true"
                className="text-[#8F6B24] shrink-0 mt-0.5"
              />
              <div>
                <p className="font-medium text-[#161616]">{authModeLabel}</p>
                <p className="mt-0.5 leading-relaxed">
                  {convexConfigured
                    ? 'Jelajahi gratis tanpa masuk, atau daftar akun untuk menyimpan progres dan skor ke papan peringkat.'
                    : 'Mode penyimpanan lokal perangkat aktif.'}
                </p>
              </div>
            </div>

            {isAuthenticated ? (
              <div className="mt-6 space-y-5">
                <div className="border-y border-[#161616]/10 py-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#166534]">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>Terautentikasi</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-bold text-[#161616]">
                    {user.displayName}
                  </p>
                  <p className="text-xs text-[#57534E] tabular-nums mt-0.5">
                    {user.role} · Level {user.level} ·{' '}
                    {XP_FORMATTER.format(user.xp)} XP
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => signOutAccount()}
                  className="w-full py-2.5 rounded-lg border border-[#B91C1C] text-sm font-medium text-[#B91C1C] hover:bg-[#B91C1C] hover:text-white transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  Keluar dari Akun
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div
                  role="tablist"
                  aria-label="Mode autentikasi"
                  className="grid grid-cols-2 rounded-lg bg-[#F2EFE9] border border-[#161616]/10 p-1 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'signin'}
                    onClick={() => {
                      setMode('signin');
                      setErrorMsg(null);
                    }}
                    className={`py-2 text-xs font-medium rounded-md transition-[color,background-color,border-color] flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                      mode === 'signin'
                        ? 'bg-[#161616] text-[#F9F8F5]'
                        : 'text-[#57534E] hover:text-[#161616]'
                    }`}
                  >
                    <LogIn size={13} aria-hidden="true" />
                    <span>Masuk</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'signup'}
                    onClick={() => {
                      setMode('signup');
                      setErrorMsg(null);
                    }}
                    className={`py-2 text-xs font-medium rounded-md transition-[color,background-color,border-color] flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                      mode === 'signup'
                        ? 'bg-[#161616] text-[#F9F8F5]'
                        : 'text-[#57534E] hover:text-[#161616]'
                    }`}
                  >
                    <UserPlus size={13} aria-hidden="true" />
                    <span>Daftar Baru</span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="auth-username"
                    className="block text-xs font-medium text-[#57534E] mb-1.5 cursor-pointer"
                  >
                    Nama Pengguna (tanpa spasi)
                  </label>
                  <input
                    id="auth-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    minLength={3}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="mahasiswa_nusantara…"
                    className="w-full rounded-lg border border-[#161616]/15 bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#57534E]/60 transition-[color,background-color,border-color] focus:border-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B91C1C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-medium text-[#57534E] mb-1.5 cursor-pointer"
                  >
                    Kata Sandi (min. 8 karakter)
                  </label>
                  <input
                    id="auth-password"
                    name="password"
                    type="password"
                    autoComplete={
                      mode === 'signup' ? 'new-password' : 'current-password'
                    }
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 8 karakter…"
                    className="w-full rounded-lg border border-[#161616]/15 bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#57534E]/60 transition-[color,background-color,border-color] focus:border-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#B91C1C]"
                  />
                </div>

                <div aria-live="polite">
                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#B91C1C]/30 bg-[#B91C1C]/8 px-3.5 py-2.5 text-xs text-[#991B1B]"
                    >
                      {errorMsg}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting || !convexConfigured}
                  className="w-full py-2.5 rounded-lg bg-[#B91C1C] text-white font-medium text-sm hover:bg-[#991B1B] disabled:opacity-45 disabled:cursor-not-allowed transition-[color,background-color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                >
                  {submitting
                    ? 'Memproses…'
                    : mode === 'signin'
                      ? 'Masuk'
                      : 'Buat Akun'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
