import { useEffect, useState } from 'react';
import { Menu, MessageCircle, SteeringWheel, X } from 'lucide-react';
import {
  NAV_LINKS,
  buildWhatsAppUrl,
} from '../data/atmaStirData';
import { useActiveSection, useScrollProgress } from '../hooks/useScrollReveal';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export default function FloatingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const quickWaUrl = buildWhatsAppUrl(
    'Halo Atma Stir Karawang, saya ingin konsultasi jadwal & paket kursus stir mobil.'
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Navigasi Utama"
          className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
            isScrolled
              ? 'border-[#0F172A]/15 bg-[#FFFBEB]/85 shadow-[0_12px_32px_rgba(15,23,42,0.12)] backdrop-blur-xl'
              : 'border-[#0F172A]/12 bg-[#FFFBEB]/75 shadow-[0_6px_20px_rgba(15,23,42,0.06)] backdrop-blur-md'
          }`}
        >
          <div className="flex items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3">
            {/* Brand Mark */}
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0F172A] bg-[#FACC15] text-[#0F172A] transition-transform duration-200 group-hover:rotate-12 group-active:scale-95">
                <SteeringWheel className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  Atma Stir
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-[#0F172A]/65">
                  KARAWANG
                </span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`tactile-btn inline-flex min-h-[44px] items-center whitespace-nowrap rounded-xl px-3.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] ${
                      isActive
                        ? 'bg-[#0F172A] text-[#FACC15]'
                        : 'text-[#0F172A]/80 hover:bg-[#FACC15]/35 hover:text-[#0F172A]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Desktop WhatsApp CTA + Mobile Trigger */}
            <div className="flex items-center gap-2">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn hidden min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A] bg-[#16A34A] px-4 text-sm font-bold text-white shadow-[0_3px_0_#0F172A] hover:bg-[#15803D] active:shadow-none sm:inline-flex"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="tactile-btn inline-flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0F172A]/20 bg-white/80 text-[#0F172A] hover:border-[#0F172A] hover:bg-[#FACC15] lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" strokeWidth={2.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={2.5} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <div
            id="mobile-nav-drawer"
            className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out lg:hidden ${
              mobileOpen
                ? 'grid-rows-[1fr] opacity-100'
                : 'pointer-events-none grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <div className="flex flex-col gap-1.5 border-t border-[#0F172A]/10 px-4 pb-4 pt-3">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`tactile-btn flex min-h-[44px] items-center justify-between rounded-xl px-4 text-base font-semibold ${
                        isActive
                          ? 'bg-[#0F172A] text-[#FACC15]'
                          : 'text-[#0F172A] hover:bg-[#FACC15]/40'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
                      )}
                    </a>
                  );
                })}
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="tactile-btn mt-1 flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A] bg-[#16A34A] px-4 text-base font-bold text-white shadow-[0_3px_0_#0F172A]"
                >
                  <MessageCircle className="h-5 w-5" strokeWidth={2.4} />
                  <span>Chat WhatsApp Sekarang</span>
                </a>
              </div>
            </div>
          </div>

          {/* Subtle Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-[#0F172A]/5"
          >
            <div
              className="h-full bg-[#0F172A] transition-[width] duration-75 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
