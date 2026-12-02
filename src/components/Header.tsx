import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenConcierge: () => void;
}

const NAV_LINKS = [
  { id: 'work', label: 'Selected Work' },
  { id: 'disciplines', label: 'Disciplines' },
  { id: 'retainers', label: 'Retainers' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Header({
  theme,
  onToggleTheme,
  onNavigate,
  onOpenConcierge,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[#f7f6f2]/85 backdrop-blur-xl transition-colors dark:border-[#fafaf9]/[0.09] dark:bg-[#070709]/80">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1: Single-line editorial wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-display text-base font-extrabold tracking-[0.14em] text-[#0b0b0e] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] sm:text-lg sm:tracking-[0.16em] dark:text-[#fafaf9]"
        >
          VANGUARD
        </a>

        {/* Zone 2: Clean single-line anchor links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="relative py-1 text-sm font-medium text-[#44403c] transition-colors hover:text-[#0b0b0e] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#9e7425] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5c07b] dark:text-[#b8b4ad] dark:hover:text-[#fafaf9] dark:after:bg-[#e5c07b]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + Primary Concierge CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.12] text-[#292524] transition-colors hover:border-[#9e7425] hover:text-[#9e7425] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] dark:border-[#fafaf9]/[0.14] dark:text-[#e7e5e4] dark:hover:border-[#e5c07b] dark:hover:text-[#e5c07b]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:block">
            <MagneticButton
              onClick={onOpenConcierge}
              strength={0.22}
              className="h-10 rounded-full bg-[#0b0b0e] px-5 text-xs font-semibold tracking-wide text-[#fafaf9] transition-colors hover:bg-[#222028] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5c07b] dark:bg-[#e5c07b] dark:text-[#070709] dark:hover:bg-[#efd092]"
            >
              Talk to Concierge
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.12] text-[#0b0b0e] md:hidden dark:border-[#fafaf9]/[0.14] dark:text-[#fafaf9]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.08] bg-[#f7f6f2] px-5 py-5 md:hidden dark:border-[#fafaf9]/[0.09] dark:bg-[#0b0b0f]">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="py-2 text-base font-medium text-[#1c1917] transition-colors hover:text-[#9e7425] dark:text-[#fafaf9] dark:hover:text-[#e5c07b]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConcierge();
              }}
              className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0b0b0e] px-5 text-sm font-semibold text-[#fafaf9] dark:bg-[#e5c07b] dark:text-[#070709]"
            >
              Talk to Concierge
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
