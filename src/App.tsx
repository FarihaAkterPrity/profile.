import { useCallback, useEffect, useState } from 'react';
import { AboutAndEducation } from './components/AboutAndEducation';
import { ExperienceAndCerts } from './components/ExperienceAndCerts';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeAndContact } from './components/ResumeAndContact';
import { SkillsSection } from './components/SkillsSection';
import { PROFILE } from './data/portfolioData';

const OBSERVED_SECTIONS = [
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [activeSection, setActiveSection] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [resumeStatus, setResumeStatus] = useState<
    'checking' | 'available' | 'missing'
  >('checking');
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  // Sync dark mode class and persist preference
  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('fariha_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);

  // Verify whether the real PDF file is present (never fake a PDF download)
  useEffect(() => {
    let active = true;
    const checkResumeFile = async () => {
      try {
        const res = await fetch(PROFILE.resume.filePath, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        const isPdf =
          res.ok &&
          (contentType.toLowerCase().includes('pdf') ||
            contentType.toLowerCase().includes('octet-stream'));
        if (active) {
          setResumeStatus(isPdf ? 'available' : 'missing');
        }
      } catch {
        if (active) setResumeStatus('missing');
      }
    };
    checkResumeFile();
    return () => {
      active = false;
    };
  }, []);

  // Back-to-top button visibility
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active nav link observer
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll-triggered entrance reveals
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'));
    if (!nodes.length) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const handleDownloadResume = useCallback(async () => {
    try {
      const res = await fetch(PROFILE.resume.filePath);
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (
        res.ok &&
        (contentType.includes('pdf') ||
          contentType.includes('octet-stream') ||
          !contentType.includes('text/html'))
      ) {
        const blob = await res.blob();
        const pdfBlob =
          blob.type === 'application/pdf'
            ? blob
            : new Blob([blob], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = PROFILE.resume.downloadFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => window.URL.revokeObjectURL(url), 1500);
        setResumeNotice(null);
        return;
      }
    } catch {
      // Fall back to direct anchor download below
    }

    const fallbackLink = document.createElement('a');
    fallbackLink.href = PROFILE.resume.filePath;
    fallbackLink.download = PROFILE.resume.downloadFilename;
    fallbackLink.rel = 'noopener noreferrer';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  }, []);

  const handleViewResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.resume.filePath;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  // Close CV summary on Escape
  useEffect(() => {
    if (!summaryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSummaryOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [summaryOpen]);

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#1e1e1c] dark:bg-[#141413] dark:text-[#f3efe7]">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="no-print">
        <Hero onDownloadResume={handleDownloadResume} />
        <AboutAndEducation />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceAndCerts />
        <ResumeAndContact
          resumeStatus={resumeStatus}
          resumeNotice={resumeNotice}
          onDismissNotice={() => setResumeNotice(null)}
          onDownloadResume={handleDownloadResume}
          onViewResume={handleViewResume}
          summaryOpen={summaryOpen}
          onOpenSummary={() => setSummaryOpen(true)}
          onCloseSummary={() => setSummaryOpen(false)}
        />
      </main>

      <Footer showBackToTop={showBackToTop} />
    </div>
  );
}
