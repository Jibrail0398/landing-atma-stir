import { useState } from 'react';
import {
  ArrowDownRight,
  MapPin,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  BRANCHES,
  HERO_HIGHLIGHTS,
  buildWhatsAppUrl,
} from '../data/atmaStirData';

export default function HeroSection({ selectedBranchId, onSelectBranch }) {
  const [pulseKey, setPulseKey] = useState(0);

  const activeIndex = Math.max(
    0,
    BRANCHES.findIndex((b) => b.id === selectedBranchId)
  );
  const activeBranch = BRANCHES[activeIndex] || BRANCHES[0];

  const handleCycleBranch = () => {
    const nextIndex = (activeIndex + 1) % BRANCHES.length;
    onSelectBranch(BRANCHES[nextIndex].id);
    setPulseKey((k) => k + 1);
  };

  const heroWaUrl = buildWhatsAppUrl(
    `Halo Atma Stir Karawang, saya ingin tanya jadwal kursus stir mobil di ${activeBranch.name}.`
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FACC15] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle architectural road-lane accents (flat geometric, no heavy gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-[#0F172A]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 hidden h-72 w-72 rounded-full border-[18px] border-[#FDE047] lg:block"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            {/* Interactive Micro-interaction Badge: Click/Tap to cycle 3 branches */}
            <div className="hero-enter mb-6">
              <button
                type="button"
                onClick={handleCycleBranch}
                aria-label={`Cabang aktif ${activeBranch.name}. Ketuk untuk mengganti cabang Karawang.`}
                className="tactile-btn group inline-flex min-h-[44px] max-w-full items-center gap-3 rounded-2xl border-2 border-[#0F172A] bg-[#FFFBEB] px-3.5 py-2 text-left shadow-[0_4px_0_#0F172A] hover:bg-white active:shadow-none"
              >
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#16A34A]" />
                </span>

                <span key={pulseKey} className="panel-swap flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm">
                  <span className="font-bold text-[#0F172A]">
                    {activeBranch.name}
                  </span>
                  <span className="text-[#0F172A]/40">•</span>
                  <span className="font-semibold text-[#16A34A]">
                    {activeBranch.status}
                  </span>
                </span>

                <span className="ml-1 flex items-center gap-1 rounded-lg bg-[#FACC15] px-2 py-1 text-[11px] font-bold text-[#0F172A] transition-transform duration-200 group-hover:bg-[#FDE047]">
                  <RefreshCw className="h-3 w-3 transition-transform duration-300 group-active:rotate-180" />
                  <span>Ganti</span>
                </span>
              </button>

              {/* Branch indicator dots (discoverable state) */}
              <div className="mt-2.5 flex items-center gap-2 pl-1">
                {BRANCHES.map((branch) => {
                  const isSelected = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => {
                        onSelectBranch(branch.id);
                        setPulseKey((k) => k + 1);
                      }}
                      className={`tactile-btn inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                        isSelected
                          ? 'bg-[#0F172A] text-[#FACC15]'
                          : 'bg-[#0F172A]/10 text-[#0F172A]/75 hover:bg-[#0F172A]/20'
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      <span>{branch.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Strong Headline */}
            <h1 className="hero-enter-delay-1 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem]">
              Belajar Nyetir Aman &amp; Percaya Diri di Karawang.
            </h1>

            <p className="hero-enter-delay-2 mt-5 max-w-xl text-base leading-relaxed font-medium text-[#0F172A]/85 sm:text-lg">
              Kursus stir mobil <strong>Manual &amp; Matic</strong> privat 1-on-1 bersama
              instruktur sabar dan armada dual-pedal pengaman. Mulai dari nol hingga lancar
              menghadapi jalan raya di <strong>Galuh Mas, Margasari, dan Wirasaba</strong>.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#harga"
                className="tactile-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] px-6 text-base font-bold text-[#FACC15] shadow-[0_5px_0_rgba(15,23,42,0.28)] hover:bg-[#1E293B] active:shadow-none"
              >
                <span>Lihat Paket Harga</span>
                <ArrowDownRight className="h-5 w-5" strokeWidth={2.5} />
              </a>

              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#0F172A] bg-[#16A34A] px-6 text-base font-bold text-white shadow-[0_5px_0_#0F172A] hover:bg-[#15803D] active:shadow-none"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.4} />
                <span>Daftar via WhatsApp</span>
              </a>
            </div>

            {/* Hard-Fact Highlights */}
            <div className="hero-enter-delay-3 mt-9 grid grid-cols-3 gap-3 border-t-2 border-[#0F172A]/15 pt-6">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.value} className="pr-2">
                  <p className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium leading-snug text-[#0F172A]/75 sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="hero-enter-delay-2 lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border-[3px] border-[#0F172A] bg-[#0F172A] shadow-[10px_10px_0_#0F172A]">
              <img
                src="/images/hero-driving.jpg"
                alt="Siswa kursus stir mobil Atma Stir Karawang berlatih mengemudi didampingi instruktur berpengalaman"
                className="aspect-[16/11] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                loading="eager"
              />
            </div>

            {/* Compact Trust Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0F172A] bg-[#FFFBEB] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FACC15] text-[#0F172A]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-[#0F172A]">
                    Buka Setiap Hari 07.00 – 17.00 WIB
                  </p>
                  <p className="font-medium text-[#0F172A]/70">
                    {activeBranch.area}
                  </p>
                </div>
              </div>
              <a
                href="#review"
                className="tactile-btn inline-flex min-h-[40px] items-center rounded-xl bg-[#0F172A] px-3.5 text-xs font-bold text-[#FACC15] hover:bg-[#1E293B]"
              >
                Rating {activeBranch.rating} ★
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
