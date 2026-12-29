import { ReactNode, useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { NAV_ITEMS, PROPERTY_INFO, SOCIAL_LINKS, buildWhatsAppUrl } from '../data/siteData';
import { PageRoute } from '../types/site';

interface LayoutProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, roomId?: string) => void;
  quotaExceeded: boolean;
  children: ReactNode;
}

export function Layout({ activeRoute, onNavigate, quotaExceeded, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeRoute]);

  const headerNavItems = NAV_ITEMS.filter((item) => item.showInHeader);
  const whatsAppDefaultUrl = buildWhatsAppUrl(
    'Namaste, I would like to inquire about room availability and tariffs at Sanwaliya Guest House, Madhuban, Shikharji.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#1C1B19]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Strict 3-zone single-row header */}
      <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E7E5E0]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-serif text-lg md:text-xl font-medium tracking-tight text-[#1C1B19] hover:text-[#1F4D3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sanwaliya Guest House
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
            {headerNavItems.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#1C1B19]'
                      : 'text-[#57534E] hover:text-[#1C1B19]'
                  }`}
                >
                  {item.headerLabel ?? item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1F4D3A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA on desktop, menu button on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-wide bg-[#1F4D3A] text-white hover:bg-[#16392A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact & Book
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1B19] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#E7E5E0] bg-[#FFFFFF] px-5 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#F0EDE7]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left py-3 text-base transition-colors flex items-center justify-between cursor-pointer ${
                        isActive ? 'font-semibold text-[#1F4D3A]' : 'font-normal text-[#1C1B19]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="text-xs text-[#57534E]">Current</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Main content area — padded at bottom on mobile for sticky bar */}
      <main className="flex-1 pb-16 lg:pb-0">{children}</main>

      {/* Grounded dark footer */}
      <footer className="bg-[#161917] text-[#F5F4F0] mt-20 pb-20 lg:pb-0">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="font-serif text-2xl font-medium tracking-tight text-white cursor-pointer"
              >
                {PROPERTY_INFO.name}
              </button>
              <p className="text-sm text-[#C7C4BC] leading-relaxed max-w-sm">
                {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}
                <br />
                {PROPERTY_INFO.cityStatePin}
              </p>
              <p className="text-xs text-[#A6A29A] tabular-nums">
                Rated {PROPERTY_INFO.ratingLabel} on {PROPERTY_INFO.ratingSource}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A6A29A]">
                Pages
              </h3>
              <ul className="space-y-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="text-[#E6E4DE] hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-sans text-xs font-semibold tracking-wider text-[#A6A29A]">
                Direct Reservations
              </h3>
              <div className="space-y-1.5 text-sm text-[#E6E4DE] tabular-nums">
                <p>
                  <a
                    href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
                    className="hover:text-white underline-offset-4 hover:underline"
                  >
                    {PROPERTY_INFO.primaryPhoneDisplay}
                  </a>{' '}
                  <span className="text-[#A6A29A]">· Prankul Jain</span>
                </p>
                <p>
                  <a
                    href={`mailto:${PROPERTY_INFO.primaryEmail}`}
                    className="hover:text-white underline-offset-4 hover:underline break-all"
                  >
                    {PROPERTY_INFO.primaryEmail}
                  </a>
                </p>
              </div>
              <div className="pt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#A6A29A]">
                {SOCIAL_LINKS.map((s) => (
                  <button
                    key={s.platform}
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-[#E6E4DE] transition-colors cursor-pointer"
                    title={s.statusNote}
                  >
                    {s.platform} (pending)
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A6A29A]">
            <p>© {new Date().getFullYear()} {PROPERTY_INFO.name}. Madhuban, Shikharji.</p>
            <p>{PROPERTY_INFO.rateDisclaimer}</p>
          </div>
        </div>
      </footer>

      {/* Sticky mobile Call & WhatsApp bar anchored to +91 97163 82080 */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#FFFFFF] border-t border-[#E7E5E0] grid grid-cols-2"
      >
        <a
          href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
          className="flex items-center justify-center gap-2 text-sm font-semibold text-[#1C1B19] border-r border-[#E7E5E0] active:bg-[#EFECE6] transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#1F4D3A]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsAppDefaultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm font-semibold bg-[#1F4D3A] text-white active:bg-[#16392A] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
