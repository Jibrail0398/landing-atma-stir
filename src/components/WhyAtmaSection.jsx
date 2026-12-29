import {
  CalendarClock,
  Car,
  Compass,
  Gauge,
  MessageCircle,
  Route,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { WHY_ATMA_FEATURES, buildWhatsAppUrl } from '../data/atmaStirData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FEATURE_ICONS = {
  car: Car,
  compass: Compass,
  route: Route,
  calendar: CalendarClock,
  shield: ShieldCheck,
  pedals: Gauge,
  instructor: UserCheck,
};

function FeatureBentoCard({ feature, isLast }) {
  const Icon = FEATURE_ICONS[feature.icon] || ShieldCheck;
  const isHighlighted = feature.id === 'dual-pedal';

  return (
    <article
      className={`tactile-card flex h-full flex-col justify-between rounded-3xl border-2 border-[#0F172A] p-6 shadow-[6px_6px_0_#0F172A] sm:p-7 ${
        isHighlighted ? 'bg-[#FDE047]' : 'bg-white'
      } ${
        isLast
          ? 'md:col-span-2 md:flex-row md:items-center md:gap-6 lg:col-span-1 lg:flex-col lg:items-start lg:gap-0'
          : ''
      }`}
    >
      <div
        className={
          isLast ? 'md:flex md:items-center md:gap-5 lg:block' : undefined
        }
      >
        <span
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0F172A] ${
            isHighlighted
              ? 'bg-[#0F172A] text-[#FACC15]'
              : 'bg-[#FACC15] text-[#0F172A]'
          }`}
        >
          <Icon className="h-6 w-6" strokeWidth={2.3} />
        </span>

        <div className={isLast ? 'mt-5 md:mt-0 lg:mt-5' : 'mt-5'}>
          <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#0F172A]">
            {feature.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#0F172A]/80">
            {feature.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function WhyAtmaSection() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [bentoRef, bentoVisible] = useScrollReveal();

  const consultationWaUrl = buildWhatsAppUrl(
    'Halo Atma Stir Karawang, saya ingin konsultasi paket kursus mengemudi dan jadwal latihan yang tersedia.'
  );

  return (
    <section
      id="keunggulan"
      className="bg-[#FFFBEB] pt-20 pb-10 sm:pt-28 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Stacked Section Header */}
        <div
          ref={headerRef}
          data-visible={headerVisible}
          className="reveal-item max-w-2xl"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
            Kenapa Harus Atma Stir?
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-[#0F172A]/75 sm:text-lg">
            Semua paket sudah mencakup standar fasilitas lengkap, armada aman,
            dan pendampingan privat 1-on-1 agar Anda cepat percaya diri di
            jalanan Karawang.
          </p>
        </div>

        {/* Asymmetric 8-Tile Bento Grid (2-col Fleet Showcase + 7 Feature Cards = 9 slots on lg) */}
        <div
          ref={bentoRef}
          data-visible={bentoVisible}
          className="reveal-item mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Featured Fleet Visual Showcase Card */}
          <article className="tactile-card grid items-center gap-6 rounded-3xl border-2 border-[#0F172A] bg-[#0F172A] p-6 text-[#FFFBEB] shadow-[8px_8px_0_#FACC15] sm:p-7 md:col-span-2 lg:grid-cols-12">
            <div className="group overflow-hidden rounded-2xl border-2 border-[#FACC15]/40 lg:col-span-6">
              <img
                src="/images/training-car.jpg"
                alt="Armada mobil latihan Atma Stir Karawang terawat dan dilengkapi dual pedal pengaman"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <span className="inline-block rounded-lg bg-[#FACC15] px-3 py-1 text-xs font-bold text-[#0F172A]">
                  Standar Keselamatan Atma Stir
                </span>
                <h3 className="mt-3.5 font-display text-2xl font-bold leading-snug text-white sm:text-[1.65rem]">
                  Armada Terawat &amp; Rem Pengaman Ganda di Sisi Instruktur
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed font-medium text-slate-300">
                  Pemula tidak perlu tegang saat baru belajar. Setiap unit Manual
                  maupun Matic dilengkapi dual pedal agar instruktur sigap
                  menjaga keamanan di medan jalan nyata.
                </p>
              </div>

              <div className="mt-5">
                <a
                  href={consultationWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border-2 border-[#FACC15] bg-[#16A34A] px-5 text-sm font-bold text-white shadow-[0_4px_0_#FACC15] hover:bg-[#15803D] active:shadow-none"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
                  <span>Konsultasi Gratis via WhatsApp</span>
                </a>
              </div>
            </div>
          </article>

          {/* 7 Persuasive Benefit Cards */}
          {WHY_ATMA_FEATURES.map((feature, index) => (
            <FeatureBentoCard
              key={feature.id}
              feature={feature}
              isLast={index === WHY_ATMA_FEATURES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
