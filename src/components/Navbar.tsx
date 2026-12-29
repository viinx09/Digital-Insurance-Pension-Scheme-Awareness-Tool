import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { TranslationBundle } from '../data/translations';
import { InstallAppButton } from './InstallAppButton';
import { PageId } from '../utils/pageNavigation';

interface NavbarProps {
  t: TranslationBundle;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ t, activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'eligibility', label: t.nav.eligibility },
    { id: 'schemes', label: t.nav.schemes },
    { id: 'compare', label: t.nav.compare },
    { id: 'process', label: t.nav.process },
    { id: 'advisor', label: t.nav.advisor },
    { id: 'initiatives', label: t.nav.initiatives },
  ];

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCFA]/95 backdrop-blur-sm border-b border-stone-300 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Editorial Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-display text-[17px] sm:text-xl font-bold tracking-tight text-forest-950 whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-800 rounded"
        >
          <img
            src="/icons/suraksha-setu-logo.svg"
            alt="SURAKSHA SETU INDIA - Insurance & Pension for Every Indian"
            className="h-9 w-auto max-w-[180px] sm:h-10 sm:max-w-[220px]"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-800 rounded ${
                  isActive
                    ? 'text-forest-950 font-semibold underline decoration-ochre-700 decoration-2 underline-offset-8'
                    : 'hover:text-forest-900 hover:underline underline-offset-8'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <InstallAppButton t={t.install} />

          <button
            type="button"
            onClick={() => handleLinkClick('eligibility')}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800"
          >
            {t.nav.checkEligibilityCta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md border border-stone-300 text-forest-950 hover:bg-stone-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-stone-200 bg-[#FDFCFA] px-4 py-3 space-y-1"
        >
          <a
            href="#home"
            aria-current={activePage === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
              activePage === 'home'
                ? 'bg-forest-50 text-forest-950 font-semibold'
                : 'text-stone-700 hover:bg-forest-50 hover:text-forest-950'
            }`}
          >
            Home
          </a>
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                  isActive
                    ? 'bg-forest-50 text-forest-950 font-semibold'
                    : 'text-stone-700 hover:bg-forest-50 hover:text-forest-950'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
