import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { FacebookIcon, GitHubIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  showBackToTop: boolean;
}

export function Footer({ showBackToTop }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-[#e2dbd0] bg-[#f7f4ee] dark:border-[#2e2d29] dark:bg-[#141413]">
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-xl font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                {PROFILE.fullName}
              </p>
              <p className="mt-1 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                {PROFILE.title}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5c5852] dark:text-[#b0aaa0]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#1f4e46] dark:hover:text-[#6fb3a6] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#resume"
                className="hover:text-[#1f4e46] dark:hover:text-[#6fb3a6] transition-colors"
              >
                Resume
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e2dbd0] text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e2dbd0] text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e2dbd0] text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.socials.email}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e2dbd0] text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#e2dbd0]/80 pt-6 text-xs text-[#6c675f] sm:flex-row sm:items-center dark:border-[#2e2d29] dark:text-[#a19b91]">
            <p>
              © {currentYear} {PROFILE.fullName}. All rights reserved.
            </p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="no-print fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#cfc6b8] bg-white/95 text-[#1e1e1c] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#34322d] dark:bg-[#1c1c1a]/95 dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
