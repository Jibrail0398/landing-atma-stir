import { ExternalLink, MessageCircle, SteeringWheel } from 'lucide-react';
import {
  BRANCHES,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/atmaStirData';

export default function Footer() {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    'Halo Atma Stir Karawang, saya ingin bertanya tentang kursus stir mobil.'
  );

  return (
    <footer className="border-t-4 border-[#FACC15] bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FACC15] text-[#0F172A]">
                <SteeringWheel className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Atma Stir Karawang
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Kursus stir mobil Manual &amp; Matic privat 1-on-1 di Karawang dengan
              instruktur sabar dan armada dual-pedal pengaman.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-bold text-white hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FACC15]">
              Navigasi
            </h3>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm font-medium text-slate-300 transition-colors hover:text-[#FACC15]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FACC15]">
              Cabang Karawang
            </h3>
            <ul className="mt-3 space-y-2.5">
              {BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-[#FACC15]"
                  >
                    <span>{branch.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {year} Atma Stir Karawang. Hak cipta dilindungi.</p>
          <p>Buka Setiap Hari 07.00 – 17.00 WIB • Galuh Mas • Margasari • Wirasaba</p>
        </div>
      </div>
    </footer>
  );
}
