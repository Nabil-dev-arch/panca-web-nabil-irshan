import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface HeroItem {
  id: string;
  name: string;
  role: string;
  dateTag: string;
  initials: string;
  photoUrl: string;
  description: string;
  contribution: string;
}

const HEROES: HeroItem[] = [
  {
    id: 'soekarno',
    name: 'Ir. Soekarno',
    role: 'Penggagas Istilah Pancasila',
    dateTag: '1 Juni 1945',
    initials: 'SO',
    photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Presiden_Sukarno.jpg?width=500',
    description:
      'Proklamator sekaligus Presiden pertama RI yang menyampaikan gagasan lima dasar negara dan menamainya "Pancasila" dalam sidang BPUPKI pada 1 Juni 1945.',
    contribution: 'Pidato Lahirnya Pancasila (1 Juni 1945)',
  },
  {
    id: 'hatta',
    name: 'Drs. Mohammad Hatta',
    role: 'Penjaga Persatuan Bangsa',
    dateTag: '18 Agustus 1945',
    initials: 'MH',
    photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mohammad_Hatta.jpg?width=500',
    description:
      'Wakil Presiden pertama RI yang memimpin musyawarah perubahan tujuh kata pada sila pertama Piagam Jakarta demi menjaga persatuan seluruh rakyat Indonesia.',
    contribution: 'Konsensus Sila Pertama (18 Agustus 1945)',
  },
  {
    id: 'yamin',
    name: 'Mr. Mohammad Yamin',
    role: 'Perumus Awal & Ahli Bahasa',
    dateTag: '29 Mei 1945',
    initials: 'MY',
    photoUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mohammad_Yamin_Nasional_19_Jul_1960_p2.JPG?width=500',
    description:
      'Tokoh hukum dan sastrawan yang menyampaikan lima usulan asas kebangsaan di hari pertama sidang BPUPKI serta ikut menyusun Piagam Jakarta.',
    contribution: 'Usulan Lima Asas & Panitia Sembilan',
  },
  {
    id: 'soepomo',
    name: 'Prof. Dr. Soepomo',
    role: 'Arsitek Konsep Negara Persatuan',
    dateTag: '31 Mei 1945',
    initials: 'SP',
    photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Soepomo.jpg?width=500',
    description:
      'Pakar hukum adat yang menekankan konsep negara persatuan dan kekeluargaan, menjadi fondasi penting dalam perumusan batang tubuh UUD 1945.',
    contribution: 'Konsep Negara Integralistik & UUD 1945',
  },
  {
    id: 'radjiman',
    name: 'Dr. K.R.T. Radjiman Wedyodiningrat',
    role: 'Ketua Sidang BPUPKI',
    dateTag: '29 Mei – 1 Juni 1945',
    initials: 'RW',
    photoUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Radjiman_Wediodiningrat,_Kami_Perkenalkan_(1952),_p77.jpg?width=500',
    description:
      'Pemimpin sidang BPUPKI yang melontarkan pertanyaan kunci kepada para pendiri bangsa: "Apa dasar negara Indonesia merdeka yang akan kita bentuk?"',
    contribution: 'Pengarah Sidang Perumusan Dasar Negara',
  },
  {
    id: 'agus-salim',
    name: 'H. Agus Salim',
    role: 'Diplomat & Anggota Panitia Sembilan',
    dateTag: '22 Juni 1945',
    initials: 'AS',
    photoUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Agus_Salim.jpg?width=500',
    description:
      'Tokoh pergerakan dan diplomat ulung yang menjembatani perbedaan pandangan dalam Panitia Sembilan hingga tercapainya kesepakatan Piagam Jakarta.',
    contribution: 'Perumus Kompromi Piagam Jakarta',
  },
];

function HeroPortrait({ hero }: { hero: HeroItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#F2EFE9] text-[#161616] font-display text-3xl font-extrabold">
        {hero.initials}
      </div>
    );
  }

  return (
    <img
      src={hero.photoUrl}
      alt={`Potret ${hero.name}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-top"
    />
  );
}

export function HeroesGallery() {
  return (
    <section
      id="heroes-pancasila"
      className="border-t border-[#161616]/12 bg-[#F2EFE9]/55 py-16 sm:py-20 px-6 sm:px-10 lg:px-14"
    >
      <div className="max-w-[1280px] mx-auto space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
            <Landmark className="w-4 h-4" aria-hidden="true" />
            <span>Tokoh & Pahlawan Perumus</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#161616]">
            Para Pendiri Bangsa di Balik Lahirnya Pancasila
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Pancasila tidak lahir dari satu orang saja, melainkan hasil musyawarah panjang para tokoh dengan latar belakang berbeda demi Indonesia yang bersatu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEROES.map((hero) => (
            <article
              key={hero.id}
              className="rounded-2xl border border-[#161616]/12 bg-white overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6E2D8] border-b border-[#161616]/10">
                <HeroPortrait hero={hero} />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8F6B24]">
                      {hero.dateTag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#161616] leading-snug">
                    {hero.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#B91C1C]">{hero.role}</p>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {hero.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#161616]/10">
                  <p className="text-[11px] font-semibold text-[#57534E]">
                    Peran utama: <strong className="text-[#161616]">{hero.contribution}</strong>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
