import { useState } from 'react';
import {
  Check,
  Clock,
  Gauge,
  MessageCircle,
  Settings2,
  Sparkles,
} from 'lucide-react';
import {
  PRICING_MANUAL,
  PRICING_MATIC,
  buildWhatsAppUrl,
} from '../data/atmaStirData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function PricingCard({ pkg, isSelected, onSelectPackage }) {
  const directWaUrl = buildWhatsAppUrl(
    `Halo Atma Stir Karawang, saya tertarik daftar paket ${pkg.name} (${pkg.sessions} - ${pkg.price}). Mohon info jadwal yang tersedia.`
  );

  return (
    <article
      className={`tactile-card relative flex h-full flex-col justify-between rounded-3xl border-2 p-6 sm:p-7 ${
        pkg.popular
          ? 'border-[#0F172A] bg-[#FDE047] shadow-[6px_6px_0_#0F172A]'
          : isSelected
            ? 'border-[#0F172A] bg-white shadow-[6px_6px_0_#FACC15]'
            : 'border-[#0F172A]/20 bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)] hover:border-[#0F172A]'
      }`}
    >
      <div>
        {/* Top Badge Row */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
              pkg.popular
                ? 'bg-[#0F172A] text-[#FACC15]'
                : 'bg-[#FFFBEB] text-[#0F172A] ring-1 ring-[#0F172A]/15'
            }`}
          >
            {pkg.popular && <Sparkles className="h-3.5 w-3.5" />}
            <span>{pkg.badge}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A]/75">
            <Clock className="h-3.5 w-3.5" />
            <span>{pkg.sessions}</span>
          </span>
        </div>

        {/* Title & Price */}
        <h4 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
          {pkg.name}
        </h4>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-3xl font-bold text-[#0F172A] sm:text-4xl">
            {pkg.price}
          </span>
          <span className="text-xs font-semibold text-[#0F172A]/70">
            / {pkg.duration}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed font-medium text-[#0F172A]/80">
          {pkg.description}
        </p>

        {/* Feature Checklist */}
        <ul className="mt-5 space-y-2.5 border-t border-[#0F172A]/15 pt-5">
          {pkg.features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  pkg.popular
                    ? 'bg-[#0F172A] text-[#FACC15]'
                    : 'bg-[#FACC15] text-[#0F172A]'
                }`}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onSelectPackage(pkg.id)}
          className={`tactile-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0F172A] px-4 text-sm font-bold ${
            isSelected
              ? 'bg-[#16A34A] text-white shadow-[0_3px_0_#0F172A]'
              : 'bg-[#0F172A] text-[#FACC15] shadow-[0_4px_0_rgba(15,23,42,0.22)] hover:bg-[#1E293B]'
          } active:shadow-none`}
        >
          <span>{isSelected ? 'Paket Dipilih — Lanjut ke Form' : 'Pilih Paket Ini'}</span>
        </button>

        <a
          href={directWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tactile-btn flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-[#0F172A]/20 bg-white/80 px-4 text-xs font-bold text-[#0F172A] hover:border-[#16A34A] hover:bg-[#16A34A] hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Tanya Langsung via WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export default function PricingSection({
  selectedPackageId,
  onSelectPackage,
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'manual' | 'matic'
  const [headerRef, headerVisible] = useScrollReveal();
  const [manualRef, manualVisible] = useScrollReveal();
  const [maticRef, maticVisible] = useScrollReveal();
  const [fleetRef, fleetVisible] = useScrollReveal();

  const handleChoosePackage = (pkgId) => {
    onSelectPackage(pkgId);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showManual = filter === 'all' || filter === 'manual';
  const showMatic = filter === 'all' || filter === 'matic';

  return (
    <section
      id="harga"
      className="bg-[#FFFBEB] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Category Filter */}
        <div
          ref={headerRef}
          data-visible={headerVisible}
          className="reveal-item flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/20 bg-[#FACC15]/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Daftar Harga Transparan
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
              Pilih Paket Mobil Manual atau Matic
            </h2>
            <p className="mt-3 text-base font-medium text-[#0F172A]/75 sm:text-lg">
              Semua paket sudah termasuk BBM, mobil latihan ber-AC dengan dual pedal rem pengaman,
              dan pendampingan instruktur privat 1-on-1.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori transmisi"
            className="inline-flex self-start rounded-2xl border-2 border-[#0F172A] bg-white p-1.5 shadow-[0_4px_0_#0F172A] md:self-auto"
          >
            {[
              { id: 'all', label: 'Semua Paket' },
              { id: 'manual', label: 'Mobil Manual' },
              { id: 'matic', label: 'Mobil Matic' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`tactile-btn min-h-[42px] rounded-xl px-4 text-xs font-bold sm:text-sm ${
                    active
                      ? 'bg-[#0F172A] text-[#FACC15]'
                      : 'text-[#0F172A]/75 hover:bg-[#FACC15]/30 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category 1: Harga Mobil Manual */}
        {showManual && (
          <div
            ref={manualRef}
            data-visible={manualVisible}
            className="reveal-item panel-swap mt-12"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0F172A] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#FACC15] text-[#0F172A]">
                  <Settings2 className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                    Harga Mobil Manual
                  </h3>
                  <p className="text-sm font-medium text-[#0F172A]/70">
                    Kuasai kopling, tanjakan, dan kontrol transmisi manual dengan tenang.
                  </p>
                </div>
              </div>
              <span className="rounded-xl bg-[#0F172A] px-3 py-1.5 text-xs font-bold text-[#FACC15]">
                Transmisi MT
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {PRICING_MANUAL.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  isSelected={selectedPackageId === pkg.id}
                  onSelectPackage={handleChoosePackage}
                />
              ))}
            </div>
          </div>
        )}

        {/* Category 2: Harga Mobil Matic */}
        {showMatic && (
          <div
            ref={maticRef}
            data-visible={maticVisible}
            className="reveal-item panel-swap mt-16"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#0F172A] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] text-[#FACC15]">
                  <Gauge className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                    Harga Mobil Matic
                  </h3>
                  <p className="text-sm font-medium text-[#0F172A]/70">
                    Lebih praktis untuk aktivitas harian dan kemacetan kota Karawang.
                  </p>
                </div>
              </div>
              <span className="rounded-xl border-2 border-[#0F172A] bg-[#FACC15] px-3 py-1.5 text-xs font-bold text-[#0F172A]">
                Transmisi AT
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {PRICING_MATIC.map((pkg) => (
                <PricingCard
                  key={pkg.id}
                  pkg={pkg}
                  isSelected={selectedPackageId === pkg.id}
                  onSelectPackage={handleChoosePackage}
                />
              ))}
            </div>
          </div>
        )}

        {/* Fleet Visual Callout Band (Real Photo, No Caption Under Image) */}
        <div
          ref={fleetRef}
          data-visible={fleetVisible}
          className="reveal-item mt-16 grid items-center gap-8 rounded-3xl border-2 border-[#0F172A] bg-white p-6 shadow-[8px_8px_0_#0F172A] sm:p-8 lg:grid-cols-12"
        >
          <div className="group overflow-hidden rounded-2xl border-2 border-[#0F172A] lg:col-span-5">
            <img
              src="/images/training-car.jpg"
              alt="Armada mobil latihan Atma Stir Karawang terawat dan dilengkapi dual pedal pengaman"
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-7">
            <span className="inline-block rounded-lg bg-[#FACC15] px-3 py-1 text-xs font-bold text-[#0F172A]">
              Standar Keselamatan Atma Stir
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
              Armada Bersih, Terawat, dan Dilengkapi Rem Tambahan di Sisi Instruktur
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-medium text-[#0F172A]/75 sm:text-base">
              Pemula tidak perlu khawatir salah injak pedal. Setiap unit Manual maupun Matic
              kami terpasang sistem dual-pedal agar instruktur dapat langsung mengantisipasi
              situasi di jalan raya Karawang.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
