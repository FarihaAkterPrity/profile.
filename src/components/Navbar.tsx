import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, isDark, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#f7f4ee]/92 dark:bg-[#141413]/92 backdrop-blur-md border-b border-[#e2dbd0] dark:border-[#2e2d29]'
          : 'bg-[#f7f4ee]/80 dark:bg-[#141413]/80 border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] whitespace-nowrap shrink-0"
        >
          {PROFILE.fullName}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1f4e46] dark:text-[#6fb3a6]'
                    : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + single primary Resume action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2dbd0] bg-white/70 text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:bg-[#2a2926]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#resume"
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#1f4e46] px-4 text-sm font-medium text-[#f7f4ee] transition-colors hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] dark:hover:bg-[#82c1b5] whitespace-nowrap shrink-0"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#e2dbd0] text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#2e2d29] dark:text-[#f3efe7] dark:hover:bg-[#23221f]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[#e2dbd0] bg-[#f7f4ee] px-6 pb-5 pt-2 dark:border-[#2e2d29] dark:bg-[#141413]"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center border-b border-[#e2dbd0]/60 text-base font-medium transition-colors dark:border-[#2e2d29]/60 ${
                    isActive
                      ? 'text-[#1f4e46] dark:text-[#6fb3a6]'
                      : 'text-[#1e1e1c] dark:text-[#f3efe7]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1f4e46] px-4 text-sm font-medium text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]"
            >
              View Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
