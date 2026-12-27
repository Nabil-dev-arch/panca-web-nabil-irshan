import { FormEvent, useEffect, useRef, useState } from 'react';
import { Award, Flame, RotateCcw, Users } from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/archiveDocuments';
import { usePlatform } from '../context/PlatformContext';
import { SilaProfile } from '../types/platform';
import { ReadingDrawer } from './ui/ReadingDrawer';

const XP_FORMAT = new Intl.NumberFormat('id-ID');

const SILA_AXES: Array<{ key: keyof SilaProfile; label: string; short: string }> = [
  { key: 's1', label: 'Ketuhanan Etis', short: 'S1' },
  { key: 's2', label: 'Kemanusiaan Adil', short: 'S2' },
  { key: 's3', label: 'Persatuan Inklusif', short: 'S3' },
  { key: 's4', label: 'Hikmat Musyawarah', short: 'S4' },
  { key: 's5', label: 'Keadilan Sosial', short: 'S5' },
];

const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]';

function SilaRadarSvg({ affinity }: { affinity: SilaProfile }) {
  const cx = 160;
  const cy = 156;
  const maxR = 102;

  const pointAt = (index: number, ratio: number) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    return [
      cx + Math.cos(angle) * maxR * ratio,
      cy + Math.sin(angle) * maxR * ratio,
    ];
  };

  const dataCoords = SILA_AXES.map((axis, idx) => {
    const ratio = Math.max(0.15, Math.min(1, affinity[axis.key] / 100));
    return pointAt(idx, ratio);
  });

  const dataPoints = dataCoords
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox="0 0 320 300"
      className="w-full max-w-[300px] select-none"
      role="img"
      aria-label={`Diagram Radar Afinitas Lima Sila: ${SILA_AXES.map(
        (axis) => `${axis.short} ${affinity[axis.key]} persen`
      ).join(', ')}`}
    >
      {[0.25, 0.5, 0.75, 1].map((level) => (
        <polygon
          key={level}
          points={SILA_AXES.map((_, idx) => {
            const [x, y] = pointAt(idx, level);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
          }).join(' ')}
          fill="none"
          stroke="#161616"
          strokeOpacity={level === 1 ? '0.16' : '0.09'}
          strokeWidth="1"
        />
      ))}

      {SILA_AXES.map((axis, idx) => {
        const [x, y] = pointAt(idx, 1);
        const [lx, ly] = pointAt(idx, 1.2);
        return (
          <g key={axis.key}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke="#161616"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              fill="#161616"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {axis.short} · {affinity[axis.key]}%
            </text>
          </g>
        );
      })}

      <polygon
        points={dataPoints}
        fill="#B91C1C"
        fillOpacity="0.12"
        stroke="#B91C1C"
        strokeWidth="1.75"
      />
      {dataCoords.map(([x, y], idx) => (
        <circle
          key={SILA_AXES[idx].key}
          cx={x}
          cy={y}
          r="3"
          fill="#B91C1C"
        />
      ))}
    </svg>
  );
}

/**
 * Minimalist Swiss-Nusantara Cermin Nilai view featuring 5-axis Sila radar and live Convex sync.
 */
export function JourneyView() {
  const {
    user,
    moduleProgress,
    dilemmaRuns,
    courtVerdicts,
    quizAttempts,
    achievements,
    leaderboard,
    updateProfile,
    resetGuestProgress,
    isAuthenticated,
    navigateTo,
  } = usePlatform();

  const [drawerTab, setDrawerTab] = useState<'badges' | 'community' | null>(null);
  const [nameInput, setNameInput] = useState(user.displayName);
  const [roleInput, setRoleInput] = useState(user.role);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const unlockedSet = new Set(achievements.map((a) => a.badgeId));
  const completedModulesCount = new Set(
    moduleProgress.filter((m) => m.completedAt).map((m) => m.moduleId)
  ).size;
  const completedDilemmasCount = new Set(
    dilemmaRuns.map((d) => d.scenarioId)
  ).size;
  const completedCourtsCount = new Set(courtVerdicts.map((v) => v.caseId)).size;
  const completedArenaCount = new Set(
    quizAttempts.map((q) => q.assessmentId)
  ).size;
  const formattedXp = XP_FORMAT.format(user.xp);

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    await updateProfile({
      displayName: nameInput.trim() || user.displayName,
      role: roleInput.trim() || user.role,
    });
    setSavedNotice(true);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => setSavedNotice(false), 2200);
  }

  function handleConfirmReset() {
    resetGuestProgress();
    setConfirmingReset(false);
  }

  return (
    <section
      aria-label="Cermin Nilai dan Perjalanan"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] pt-20 pb-10 px-6 flex flex-col justify-between font-sans"
    >
      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#161616]/[0.12] pb-3.5 print:hidden">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
          Cermin Nilai Pribadi
        </span>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerTab('badges')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] hover:border-[#B91C1C] text-[11px] uppercase tracking-[0.14em] font-medium text-[#161616] transition-colors ${FOCUS_RING}`}
          >
            <Award className="w-3.5 h-3.5 text-[#B91C1C]" aria-hidden="true" />
            <span className="tabular-nums">
              Koleksi Lencana ({achievements.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setNameInput(user.displayName);
              setRoleInput(user.role);
              setDrawerTab('community');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] hover:border-[#161616] text-[11px] uppercase tracking-[0.14em] font-medium text-[#161616] transition-colors ${FOCUS_RING}`}
          >
            <Users className="w-3.5 h-3.5 text-[#57534E]" aria-hidden="true" />
            <span>Profil & Peringkat</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl w-full mx-auto my-auto py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="md:col-span-6 space-y-5">
          <div className="flex justify-center bg-[#FFFFFF] rounded-xl border border-[#161616]/[0.12] p-6 sm:p-8">
            <SilaRadarSvg affinity={user.silaAffinity} />
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-[#161616]/[0.12] pt-3.5 text-xs">
            {SILA_AXES.map((axis) => (
              <div
                key={axis.key}
                className="flex items-center justify-between gap-3 py-0.5"
              >
                <dt className="text-[#57534E] truncate">
                  <span className="font-medium text-[#161616] mr-1.5">
                    {axis.short}
                  </span>
                  {axis.label}
                </dt>
                <dd className="font-medium text-[#161616] tabular-nums shrink-0">
                  {user.silaAffinity[axis.key]}%
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="md:col-span-6 space-y-8 min-w-0">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] font-medium tabular-nums">
              <span className="text-[#B91C1C] font-semibold">Lv. {user.level}</span>
              <span className="text-[#57534E]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#161616]">{formattedXp} XP</span>
              <span className="text-[#57534E]" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-[#57534E]">
                <Flame
                  className="w-3.5 h-3.5 text-[#B91C1C]"
                  aria-hidden="true"
                />
                {user.streakDays} Hari
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#161616] text-balance">
              {user.displayName}
            </h1>
            <p className="text-sm text-[#57534E]">{user.role}</p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-[#161616]/[0.12] py-5">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium">
                Dilema
              </dt>
              <dd className="font-display text-3xl font-bold text-[#161616] tabular-nums mt-1">
                {completedDilemmasCount}
                <span className="text-sm font-normal text-[#57534E]">/8</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium">
                Vonis
              </dt>
              <dd className="font-display text-3xl font-bold text-[#161616] tabular-nums mt-1">
                {completedCourtsCount}
                <span className="text-sm font-normal text-[#57534E]">/5</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium">
                Arena
              </dt>
              <dd className="font-display text-3xl font-bold text-[#161616] tabular-nums mt-1">
                {completedArenaCount}
                <span className="text-sm font-normal text-[#57534E]">/3</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium">
                Modul
              </dt>
              <dd className="font-display text-3xl font-bold text-[#161616] tabular-nums mt-1">
                {completedModulesCount}
                <span className="text-sm font-normal text-[#57534E]">/7</span>
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-4 print:hidden">
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className={`px-5 py-2.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] font-medium transition-colors ${FOCUS_RING}`}
            >
              Lanjut Uji Nilai
            </button>

            {!isAuthenticated &&
              (confirmingReset ? (
                <div
                  role="group"
                  aria-label="Konfirmasi reset data tamu"
                  className="inline-flex items-center gap-2 border border-[#B91C1C]/30 bg-[#B91C1C]/[0.05] px-3 py-1.5 rounded-lg text-xs"
                >
                  <span className="text-[#161616] font-medium">Yakin reset?</span>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className={`px-2.5 py-1 rounded-md bg-[#B91C1C] hover:bg-[#991B1B] text-[#FFFFFF] font-medium transition-colors ${FOCUS_RING}`}
                  >
                    Ya
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className={`px-2.5 py-1 rounded-md border border-[#161616]/15 bg-[#FFFFFF] text-[#57534E] hover:text-[#161616] transition-colors ${FOCUS_RING}`}
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className={`inline-flex items-center gap-1.5 px-2 py-2 rounded-md text-xs uppercase tracking-[0.14em] text-[#57534E] hover:text-[#B91C1C] font-medium transition-colors ${FOCUS_RING}`}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Tamu</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] pt-4 border-t border-[#161616]/[0.12] print:hidden">
        <span>Afinitas terhitung otomatis dari keputusanmu</span>
        <span className="tabular-nums">
          {achievements.length} / {BADGE_DEFINITIONS.length} lencana terbuka
        </span>
      </div>

      <ReadingDrawer
        open={drawerTab === 'badges'}
        onClose={() => setDrawerTab(null)}
        eyebrow="Rekam Pencapaian"
        title="Koleksi Lencana Uji Nilai"
        subtitle="Penghargaan berbasis kedalaman penalaran, bukan hafalan mekanis."
      >
        <div className="space-y-8 font-sans">
          <div className="divide-y divide-[#161616]/[0.12] border-y border-[#161616]/[0.12]">
            {BADGE_DEFINITIONS.map((badge) => {
              const unlocked = unlockedSet.has(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`py-4 ${unlocked ? 'opacity-100' : 'opacity-60'}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-base font-semibold text-[#161616]">
                      {badge.title}
                    </p>
                    <span
                      className={`text-[10px] uppercase tracking-[0.16em] font-semibold shrink-0 tabular-nums ${
                        unlocked ? 'text-[#166534]' : 'text-[#8F6B24]'
                      }`}
                    >
                      {unlocked
                        ? 'Terbuka'
                        : `+${XP_FORMAT.format(badge.xpReward)} XP`}
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] mt-1 leading-relaxed text-pretty">
                    {badge.criteria}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </ReadingDrawer>

      <ReadingDrawer
        open={drawerTab === 'community'}
        onClose={() => setDrawerTab(null)}
        eyebrow="Komunitas & Identitas"
        title="Profil & Papan Kehormatan"
        subtitle="Sesuaikan identitas belajarmu atau lihat posisi bersama warga pembelajar lain."
      >
        <div className="space-y-8 font-sans">
          <form onSubmit={saveProfile} className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#B91C1C] font-semibold">
              Ubah Nama & Peran
            </p>

            <div className="space-y-1.5">
              <label
                htmlFor="journey-display-name"
                className="block text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium"
              >
                Nama Tampilan
              </label>
              <input
                id="journey-display-name"
                type="text"
                autoComplete="off"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Nama lengkap atau panggilan…"
                className={`w-full px-3.5 py-2.5 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] text-sm text-[#161616] placeholder:text-[#57534E]/60 transition-colors ${FOCUS_RING}`}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="journey-role"
                className="block text-[11px] uppercase tracking-[0.14em] text-[#57534E] font-medium"
              >
                Peran
              </label>
              <input
                id="journey-role"
                type="text"
                autoComplete="off"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                placeholder="Mahasiswa / Masyarakat Umum…"
                className={`w-full px-3.5 py-2.5 rounded-lg border border-[#161616]/15 bg-[#FFFFFF] text-sm text-[#161616] placeholder:text-[#57534E]/60 transition-colors ${FOCUS_RING}`}
              />
            </div>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="submit"
                className={`px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#B91C1C] text-[#FFFFFF] text-xs uppercase tracking-[0.16em] font-medium transition-colors ${FOCUS_RING}`}
              >
                Simpan Profil
              </button>
              <span
                aria-live="polite"
                className="text-xs font-medium text-[#166534]"
              >
                {savedNotice ? 'Profil tersimpan.' : ''}
              </span>
            </div>
          </form>

          <section className="space-y-3 border-t border-[#161616]/[0.12] pt-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#8F6B24] font-semibold">
              Peringkat Pembelajar
            </p>
            <ol className="divide-y divide-[#161616]/[0.12] border-y border-[#161616]/[0.12]">
              {leaderboard.map((entry) => (
                <li
                  key={`${entry.rank}-${entry.displayName}`}
                  className="flex items-center justify-between gap-4 py-3 text-xs"
                >
                  <div className="min-w-0 flex items-baseline gap-2.5">
                    <span className="font-medium text-[#57534E] tabular-nums shrink-0 w-6">
                      #{entry.rank}
                    </span>
                    <div className="min-w-0">
                      <span className="font-medium text-[#161616] truncate block">
                        {entry.displayName}
                      </span>
                      <span className="text-[#57534E] text-[11px] truncate block">
                        {entry.role}
                      </span>
                    </div>
                  </div>
                  <span className="font-semibold text-[#B91C1C] tabular-nums shrink-0">
                    {XP_FORMAT.format(entry.xp)} XP
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </ReadingDrawer>
    </section>
  );
}
