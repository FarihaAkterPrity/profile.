import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Mail, MapPin, X } from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { FacebookIcon, GitHubIcon, InstagramIcon } from './SocialIcons';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({ onDownloadResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.typingTitles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reducedMotion) return;

    const currentTitle = PROFILE.typingTitles[roleIndex];
    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charCount === currentTitle.length) {
      delay = 2100;
    } else if (isDeleting && charCount === 0) {
      delay = 360;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentTitle.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((i) => (i + 1) % PROFILE.typingTitles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, reducedMotion]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const typedText = reducedMotion
    ? PROFILE.typingTitles[0]
    : PROFILE.typingTitles[roleIndex].slice(0, charCount);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial typography column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="mb-4 flex items-center gap-2 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
            <MapPin className="h-4 w-4 text-[#1f4e46] dark:text-[#6fb3a6]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.expectedGraduation} Cohort</span>
          </div>

          <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.35rem)] font-medium leading-[1.06] tracking-tight text-[#1e1e1c] dark:text-[#f3efe7]">
            {PROFILE.fullName}
          </h1>

          <div
            className="mt-4 min-h-[2rem] text-lg font-medium text-[#1f4e46] dark:text-[#6fb3a6] md:text-xl"
            aria-live="polite"
          >
            <span>{typedText}</span>
            <span
              className="typing-cursor bg-[#1f4e46] dark:bg-[#6fb3a6]"
              aria-hidden="true"
            />
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4f4b46] dark:text-[#cbc5bb] md:text-[17px]">
            {PROFILE.introParagraphs[0]}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0]">
            {PROFILE.heroSummary}
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#1f4e46] px-6 text-sm font-medium text-[#f7f4ee] transition-colors hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] dark:hover:bg-[#82c1b5] whitespace-nowrap shrink-0"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-[#cfc6b8] bg-white px-6 text-sm font-medium text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#3a3833] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:bg-[#272622] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Real social links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs font-medium text-[#5c5852] dark:text-[#b0aaa0]">
              Connect
            </span>
            <span className="h-px w-6 bg-[#d6cec0] dark:bg-[#3a3833]" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fariha Akter Prity on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2dbd0] bg-white text-[#1e1e1c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={PROFILE.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fariha Akter Prity on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2dbd0] bg-white text-[#1e1e1c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fariha Akter Prity on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2dbd0] bg-white text-[#1e1e1c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={PROFILE.socials.email}
                aria-label="Email Fariha Akter Prity"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e2dbd0] bg-white text-[#1e1e1c] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Right framed portrait column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[390px]">
            {/* Subtle warm offset decorative border frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-[24px] border border-[#d6cec0] dark:border-[#2e2d29]"
            />

            <button
              type="button"
              onClick={() => !photoError && setLightboxOpen(true)}
              aria-label="Open full portrait of Fariha Akter Prity"
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-[#e2dbd0] bg-[#efeae0] shadow-[0_18px_45px_-28px_rgba(30,30,28,0.35)] transition-transform duration-300 dark:border-[#2e2d29] dark:bg-[#23221f] cursor-zoom-in"
            >
              {!photoError ? (
                <img
                  src={PROFILE.photoPath}
                  alt="Portrait of Fariha Akter Prity, CSE undergraduate and aspiring Data Analyst"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="pointer-events-none absolute left-[-63%] top-[-58%] h-auto w-[204%] max-w-none select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl text-[#1f4e46] dark:text-[#6fb3a6]">
                    FP
                  </span>
                  <span className="mt-2 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                    {PROFILE.fullName}
                  </span>
                </div>
              )}

              {/* Subtle bottom vignette for crisp caption legibility */}
              {!photoError && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                />
              )}

              {!photoError && (
                <span className="absolute bottom-4 left-4 text-xs font-medium text-[#f7f4ee]/95">
                  {PROFILE.title}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quiet full-width academic & role summary strip below hero split */}
      <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#e2dbd0] py-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-[#2e2d29]">
        {HERO_HIGHLIGHTS.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#5c5852] dark:text-[#b0aaa0]">
              {item.label}
            </span>
            <span className="text-sm font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Portrait Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full portrait of Fariha Akter Prity"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close portrait preview"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={PROFILE.photoPath}
            alt="Full portrait of Fariha Akter Prity"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
