import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Quote,
  Star,
} from 'lucide-react';
import { BRANCHES } from '../data/atmaStirData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function StarRow({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating ${rating} dari 5 bintang`}
    >
      {Array.from({ length: 5 }).map((_, idx) => {
        const filled = idx < fullStars || (idx === fullStars && hasHalf);
        return (
          <Star
            key={idx}
            className={`h-4 w-4 ${
              filled
                ? 'fill-[#FACC15] text-[#FACC15]'
                : 'text-[#0F172A]/20'
            }`}
          />
        );
      })}
    </div>
  );
}

export default function ReviewSection({
  selectedBranchId,
  onSelectBranch,
  onAskBranch,
}) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal();

  const activeBranch =
    BRANCHES.find((branch) => branch.id === selectedBranchId) || BRANCHES[0];

  const handleAskThisBranch = () => {
    onAskBranch(activeBranch.id);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="review"
      className="relative bg-[#0F172A] py-20 text-[#FFFBEB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div
          ref={headerRef}
          data-visible={headerVisible}
          className="reveal-item flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
              Ulasan Siswa &amp; 3 Lokasi Cabang
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Dipercaya Siswa di 3 Cabang Karawang
            </h2>
            <p className="mt-3 text-base font-medium text-slate-300 sm:text-lg">
              Pilih cabang terdekat dari rumah atau kantor Anda untuk melihat rating,
              rute Google Maps, dan pengalaman lulusan kami.
            </p>
          </div>

          {/* Interactive 3-Branch Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter ulasan per cabang Atma Stir"
            className="grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-slate-900/90 p-1.5 sm:inline-flex"
          >
            {BRANCHES.map((branch) => {
              const isActive = branch.id === activeBranch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectBranch(branch.id)}
                  className={`tactile-btn flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold sm:px-5 sm:text-sm ${
                    isActive
                      ? 'bg-[#FACC15] text-[#0F172A] shadow-[0_3px_0_rgba(255,255,255,0.2)]'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <MapPin className="hidden h-4 w-4 sm:inline-block" />
                  <span>{branch.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Branch Overview Card */}
        <div
          ref={contentRef}
          data-visible={contentVisible}
          className="reveal-item mt-10"
        >
          <div
            key={activeBranch.id}
            className="panel-swap space-y-8"
          >
            <div className="grid gap-6 rounded-3xl border-2 border-[#FACC15] bg-[#1E293B] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {activeBranch.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#0F172A]">
                    <Star className="h-3.5 w-3.5 fill-[#0F172A] text-[#0F172A]" />
                    <span>{activeBranch.rating}</span>
                    <span className="font-semibold opacity-75">
                      ({activeBranch.reviewCount} ulasan)
                    </span>
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
                  {activeBranch.highlight}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#FACC15]" />
                    <span>{activeBranch.area}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#FACC15]" />
                    <span>{activeBranch.hours}</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <a
                  href={activeBranch.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-[#FACC15] bg-[#FACC15] px-5 text-sm font-bold text-[#0F172A] hover:bg-[#FDE047]"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="h-4 w-4" strokeWidth={2.4} />
                </a>

                <button
                  type="button"
                  onClick={handleAskThisBranch}
                  className="tactile-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-white/25 bg-white/10 px-5 text-sm font-bold text-white hover:border-[#16A34A] hover:bg-[#16A34A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pilih Cabang Ini</span>
                </button>
              </div>
            </div>

            {/* Filtered Reviews Grid */}
            <div className="grid gap-6 md:grid-cols-3">
              {activeBranch.reviews.map((review) => (
                <article
                  key={review.id}
                  className="tactile-card flex h-full flex-col justify-between rounded-3xl border border-[#0F172A]/10 bg-[#FFFBEB] p-6 text-[#0F172A] shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={review.rating} />
                      <Quote className="h-5 w-5 text-[#FACC15]" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed font-medium text-[#0F172A]/85 sm:text-[15px]">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#0F172A]/10 pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">
                        {review.author}
                      </p>
                      <p className="text-xs font-semibold text-[#0F172A]/65">
                        {review.role}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#FACC15]/45 px-2.5 py-1 text-[11px] font-bold text-[#0F172A]">
                      {review.date}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
