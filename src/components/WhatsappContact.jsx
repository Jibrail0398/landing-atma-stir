import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BRANCHES,
  FALLBACK_PACKETS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatCarTypeLabel,
  formatRupiah,
  formatTrainingQuota,
} from '../data/atmaStirData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SCHEDULE_OPTIONS = [
  'Pagi (07.00 – 11.00)',
  'Siang (11.00 – 14.00)',
  'Sore (14.00 – 17.00)',
  'Fleksibel / Akhir Pekan',
];

export default function WhatsappContact({
  packets = FALLBACK_PACKETS,
  selectedBranchId,
  onSelectBranch,
  selectedPackageId,
  onSelectPackage,
}) {
  const [studentName, setStudentName] = useState('');
  const [schedule, setSchedule] = useState(SCHEDULE_OPTIONS[0]);
  const [copied, setCopied] = useState(false);

  const [sectionRef, sectionVisible] = useScrollReveal();

  const safePackets =
    Array.isArray(packets) && packets.length > 0 ? packets : FALLBACK_PACKETS;

  const activeBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  const activePackage =
    safePackets.find((p) => Number(p.id) === Number(selectedPackageId)) ||
    safePackets.find((p) => p.best_seller) ||
    safePackets[0];

  const manualOptions = useMemo(
    () =>
      safePackets
        .filter((p) => p.car_type === 'manual')
        .sort((a, b) => a.price - b.price),
    [safePackets]
  );

  const maticOptions = useMemo(
    () =>
      safePackets
        .filter((p) => p.car_type === 'matic')
        .sort((a, b) => a.price - b.price),
    [safePackets]
  );

  const generatedMessage = useMemo(() => {
    const greeting = studentName.trim()
      ? `Halo Atma Stir Karawang, saya ${studentName.trim()}.`
      : 'Halo Atma Stir Karawang, saya ingin mendaftar kursus stir mobil.';

    return [
      greeting,
      '',
      `• Cabang Pilihan: ${activeBranch.name}`,
      `• Paket Pilihan: ${activePackage.name} (${formatCarTypeLabel(activePackage.car_type)} - ${formatTrainingQuota(activePackage.training_quota)} / ${formatRupiah(activePackage.price)})`,
      `• Preferensi Jadwal: ${schedule}`,
      '',
      'Mohon informasi ketersediaan slot jadwal terdekat ya. Terima kasih!',
    ].join('\n');
  }, [studentName, activeBranch, activePackage, schedule]);

  const whatsappUrl = buildWhatsAppUrl(generatedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kontak" className="bg-[#FFFBEB] py-20 sm:py-28">
      <div
        ref={sectionRef}
        data-visible={sectionVisible}
        className="reveal-item mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Info & Branch Quick Cards */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/20 bg-[#FACC15] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Pendaftaran Cepat via WhatsApp
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Siap Pegang Stir Minggu Ini?
            </h2>

            <p className="mt-3 text-base font-medium leading-relaxed text-[#0F172A]/75">
              Pilih cabang dan paket di samping, pesan WhatsApp otomatis tersusun rapi
              dan langsung terhubung ke admin Atma Stir Karawang.
            </p>

            {/* Direct WhatsApp Number Card */}
            <div className="mt-6 rounded-3xl border-2 border-[#0F172A] bg-[#FACC15] p-5 shadow-[6px_6px_0_#0F172A]">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#0F172A] bg-[#16A34A] text-white">
                  <Phone className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#0F172A]/75">
                    Admin WhatsApp Resmi
                  </p>
                  <p className="font-display text-xl font-bold text-[#0F172A]">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#0F172A] bg-[#16A34A] px-4 text-sm font-bold text-white shadow-[0_4px_0_#0F172A] hover:bg-[#15803D] active:shadow-none"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.4} />
                <span>Chat WhatsApp Langsung</span>
              </a>
            </div>

            {/* 3 Branches Google Maps List */}
            <div className="mt-6 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]/65">
                Lokasi 3 Cabang Atma Stir Karawang
              </p>
              {BRANCHES.map((branch) => {
                const isSelected = branch.id === activeBranch.id;
                return (
                  <div
                    key={branch.id}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 transition-colors ${
                      isSelected
                        ? 'border-[#0F172A] bg-white'
                        : 'border-[#0F172A]/12 bg-white/60 hover:border-[#0F172A]/35'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectBranch(branch.id)}
                      className="flex min-h-[40px] flex-1 items-center gap-2.5 text-left"
                    >
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#16A34A]' : 'text-[#0F172A]/60'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-bold text-[#0F172A]">
                          {branch.name}
                        </p>
                        <p className="text-xs font-medium text-[#0F172A]/65">
                          {branch.area}
                        </p>
                      </div>
                    </button>

                    <a
                      href={branch.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka Google Maps ${branch.name}`}
                      className="tactile-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0F172A]/20 bg-[#FFFBEB] text-[#0F172A] hover:border-[#0F172A] hover:bg-[#FACC15]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border-2 border-[#0F172A] bg-white p-6 shadow-[8px_8px_0_#0F172A] sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                Susun Pesan Pendaftaran Otomatis
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0F172A]/70">
                Sesuaikan cabang &amp; paket yang Anda inginkan sebelum membuka WhatsApp.
              </p>

              <div className="mt-6 space-y-5">
                {/* Nama */}
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-bold text-[#0F172A]"
                  >
                    Nama Anda <span className="font-medium text-[#0F172A]/55">(Opsional)</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="mt-1.5 min-h-[48px] w-full rounded-2xl border-2 border-[#0F172A]/20 bg-[#FFFBEB]/60 px-4 text-sm font-medium text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#0F172A] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Branch Pills */}
                <div>
                  <span className="block text-sm font-bold text-[#0F172A]">
                    Pilih Cabang Karawang
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {BRANCHES.map((branch) => {
                      const active = branch.id === activeBranch.id;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          onClick={() => onSelectBranch(branch.id)}
                          className={`tactile-btn min-h-[46px] rounded-2xl border-2 px-3 text-sm font-bold ${
                            active
                              ? 'border-[#0F172A] bg-[#FACC15] text-[#0F172A] shadow-[0_3px_0_#0F172A]'
                              : 'border-[#0F172A]/15 bg-[#FFFBEB]/60 text-[#0F172A]/80 hover:border-[#0F172A]/40'
                          }`}
                        >
                          {branch.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Package Select */}
                <div>
                  <label
                    htmlFor="package-select"
                    className="block text-sm font-bold text-[#0F172A]"
                  >
                    Pilih Paket Kursus (Manual / Matic)
                  </label>
                  <select
                    id="package-select"
                    value={activePackage.id}
                    onChange={(e) => onSelectPackage(Number(e.target.value))}
                    className="mt-1.5 min-h-[48px] w-full rounded-2xl border-2 border-[#0F172A]/20 bg-[#FFFBEB]/60 px-4 text-sm font-semibold text-[#0F172A] focus:border-[#0F172A] focus:bg-white focus:outline-none"
                  >
                    {manualOptions.length > 0 && (
                      <optgroup label="Mobil Manual">
                        {manualOptions.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} — {formatTrainingQuota(pkg.training_quota)} ({formatRupiah(pkg.price)})
                          </option>
                        ))}
                      </optgroup>
                    )}
                    {maticOptions.length > 0 && (
                      <optgroup label="Mobil Matic">
                        {maticOptions.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} — {formatTrainingQuota(pkg.training_quota)} ({formatRupiah(pkg.price)})
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                </div>

                {/* Schedule Pills */}
                <div>
                  <span className="block text-sm font-bold text-[#0F172A]">
                    Preferensi Waktu Latihan
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SCHEDULE_OPTIONS.map((slot) => {
                      const active = schedule === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSchedule(slot)}
                          className={`tactile-btn min-h-[44px] rounded-xl border-2 px-3 text-left text-xs font-bold sm:text-sm ${
                            active
                              ? 'border-[#0F172A] bg-[#0F172A] text-[#FACC15]'
                              : 'border-[#0F172A]/15 bg-[#FFFBEB]/60 text-[#0F172A]/80 hover:border-[#0F172A]/40'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live WhatsApp Message Preview */}
                <div className="rounded-2xl border border-[#0F172A]/15 bg-[#FFFBEB] p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-[#0F172A]/65">
                      Pratinjau Pesan WhatsApp
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="tactile-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#0F172A]/20 bg-white px-2.5 text-xs font-bold text-[#0F172A] hover:border-[#0F172A]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                          <span className="text-[#16A34A]">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed font-medium text-[#0F172A]/85 sm:text-sm">
                    {generatedMessage}
                  </pre>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="tactile-btn flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-[#0F172A] bg-[#16A34A] px-6 text-base font-bold text-white shadow-[0_5px_0_#0F172A] hover:bg-[#15803D] active:shadow-none"
                >
                  <Send className="h-5 w-5" strokeWidth={2.4} />
                  <span>Kirim &amp; Daftar via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
