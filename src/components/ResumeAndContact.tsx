import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Info,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { FacebookIcon, GitHubIcon, InstagramIcon } from './SocialIcons';

interface ResumeAndContactProps {
  resumeStatus: 'checking' | 'available' | 'missing';
  resumeNotice: string | null;
  onDismissNotice: () => void;
  onDownloadResume: () => void;
  onViewResume: () => void;
  summaryOpen: boolean;
  onOpenSummary: () => void;
  onCloseSummary: () => void;
}

export function ResumeAndContact({
  resumeStatus,
  resumeNotice,
  onDismissNotice,
  onDownloadResume,
  onViewResume,
  summaryOpen,
  onOpenSummary,
  onCloseSummary,
}: ResumeAndContactProps) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formFeedback, setFormFeedback] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim() || 'Portfolio Inquiry';
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormFeedback('Please complete your name, email address, and message.');
      return;
    }

    const bodyLines = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      '',
      trimmedMessage,
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    setFormFeedback(
      `Your email client has been opened to send your message to ${PROFILE.email}. If nothing opened, you can copy my email address directly.`
    );
  };

  return (
    <>
      {/* Resume / CV Section */}
      <section
        id="resume"
        className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24"
      >
        <div className="reveal rounded-2xl border border-[#e2dbd0] bg-white p-8 md:p-12 dark:border-[#2e2d29] dark:bg-[#1c1c1a]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                07 · Curriculum Vitae
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
                Resume / CV
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0] md:text-[15px]">
                {PROFILE.resume.message}
              </p>
              <p className="mt-3 text-xs text-[#6c675f] dark:text-[#a19b91]">
                PDF Resume ·{' '}
                <span className="font-mono-meta">{PROFILE.resume.downloadFilename}</span>
                {resumeStatus === 'available' ? ' · Available for download' : ''}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={PROFILE.resume.filePath}
                download={PROFILE.resume.downloadFilename}
                onClick={(e) => {
                  e.preventDefault();
                  onDownloadResume();
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#1f4e46] px-5 text-sm font-medium text-[#f7f4ee] transition-colors hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] dark:hover:bg-[#82c1b5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (onViewResume) {
                    e.preventDefault();
                    onViewResume();
                  }
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[#cfc6b8] bg-[#f7f4ee] px-5 text-sm font-medium text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#3a3833] dark:bg-[#23221f] dark:text-[#f3efe7] dark:hover:bg-[#2c2a26] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>

          {/* Inline notice shown only when PDF isn't uploaded yet */}
          {resumeNotice && (
            <div className="mt-7 flex flex-col gap-4 rounded-xl border border-[#dfd6c8] bg-[#efeae0] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#34322d] dark:bg-[#242320]">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3a3732] dark:text-[#d5cfc5]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7a4c] dark:text-[#c7a97e]"
                  aria-hidden="true"
                />
                <span>{resumeNotice}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onOpenSummary}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1f4e46] px-3.5 text-xs font-medium text-[#f7f4ee] hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] whitespace-nowrap cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview CV Summary</span>
                </button>
                <button
                  type="button"
                  onClick={onDismissNotice}
                  aria-label="Dismiss resume notice"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#5c5852] hover:bg-black/5 dark:text-[#b0aaa0] dark:hover:bg-white/5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {resumeStatus === 'missing' && !resumeNotice && (
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#e2dbd0]/70 pt-5 text-xs text-[#6c675f] dark:border-[#2e2d29]/80 dark:text-[#a19b91]">
              <span>
                Upload your final PDF to{' '}
                <span className="font-mono-meta">assets/Fariha-Prity-Resume.pdf</span>{' '}
                to enable direct PDF downloads.
              </span>
              <button
                type="button"
                onClick={onOpenSummary}
                className="font-medium text-[#1f4e46] hover:underline dark:text-[#6fb3a6] cursor-pointer"
              >
                Open printable CV summary →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Contact & Social Media */}
      <section
        id="contact"
        className="border-t border-[#e2dbd0] bg-[#efeae0]/55 dark:border-[#2e2d29] dark:bg-[#1a1a18]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="reveal grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left contact details & socials */}
            <div className="lg:col-span-5">
              <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                08 · Get in Touch
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
                Let's Connect
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0] md:text-[15px]">
                I am open to internships, entry-level opportunities, research collaborations, and conversations around Data Analytics, Business Intelligence, and Machine Learning.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-[#e2dbd0] pb-4 dark:border-[#2e2d29]">
                  <a
                    href={PROFILE.socials.email}
                    className="flex min-w-0 items-center gap-3 text-sm text-[#1e1e1c] hover:text-[#1f4e46] dark:text-[#f3efe7] dark:hover:text-[#6fb3a6]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#1f4e46] dark:text-[#6fb3a6]" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5c5852] hover:bg-black/5 dark:text-[#b0aaa0] dark:hover:bg-white/5 cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-4 w-4 text-[#1f4e46] dark:text-[#6fb3a6]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-[#e2dbd0] pb-4 dark:border-[#2e2d29]">
                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 font-mono-meta text-sm text-[#1e1e1c] hover:text-[#1f4e46] dark:text-[#f3efe7] dark:hover:text-[#6fb3a6]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#1f4e46] dark:text-[#6fb3a6]" aria-hidden="true" />
                    <span>{PROFILE.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5c5852] hover:bg-black/5 dark:text-[#b0aaa0] dark:hover:bg-white/5 cursor-pointer"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-4 w-4 text-[#1f4e46] dark:text-[#6fb3a6]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 pb-2 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#1f4e46] dark:text-[#6fb3a6]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs font-medium text-[#5c5852] dark:text-[#b0aaa0]">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6cec0] bg-white px-4 text-xs font-medium text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6cec0] bg-white px-4 text-xs font-medium text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d6cec0] bg-white px-4 text-xs font-medium text-[#1e1e1c] transition-colors hover:border-[#1f4e46] hover:text-[#1f4e46] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:text-[#f3efe7] dark:hover:border-[#6fb3a6] dark:hover:text-[#6fb3a6]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right static mailto contact form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-[#e2dbd0] bg-white p-7 md:p-9 dark:border-[#2e2d29] dark:bg-[#1c1c1a]"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#3a3732] dark:text-[#d5cfc5]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#d6cec0] bg-[#f7f4ee]/60 px-3.5 text-sm text-[#1e1e1c] placeholder:text-[#8a8378] focus:border-[#1f4e46] focus:outline-none dark:border-[#34322d] dark:bg-[#141413] dark:text-[#f3efe7] dark:placeholder:text-[#6f6a62] dark:focus:border-[#6fb3a6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#3a3732] dark:text-[#d5cfc5]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#d6cec0] bg-[#f7f4ee]/60 px-3.5 text-sm text-[#1e1e1c] placeholder:text-[#8a8378] focus:border-[#1f4e46] focus:outline-none dark:border-[#34322d] dark:bg-[#141413] dark:text-[#f3efe7] dark:placeholder:text-[#6f6a62] dark:focus:border-[#6fb3a6]"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#3a3732] dark:text-[#d5cfc5]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    placeholder="Internship opportunity, collaboration, or question"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#d6cec0] bg-[#f7f4ee]/60 px-3.5 text-sm text-[#1e1e1c] placeholder:text-[#8a8378] focus:border-[#1f4e46] focus:outline-none dark:border-[#34322d] dark:bg-[#141413] dark:text-[#f3efe7] dark:placeholder:text-[#6f6a62] dark:focus:border-[#6fb3a6]"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3a3732] dark:text-[#d5cfc5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-[#d6cec0] bg-[#f7f4ee]/60 px-3.5 py-3 text-sm text-[#1e1e1c] placeholder:text-[#8a8378] focus:border-[#1f4e46] focus:outline-none dark:border-[#34322d] dark:bg-[#141413] dark:text-[#f3efe7] dark:placeholder:text-[#6f6a62] dark:focus:border-[#6fb3a6]"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#6c675f] dark:text-[#a19b91]">
                    Static site: opens your default email app with this message pre-filled.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1f4e46] px-6 text-sm font-medium text-[#f7f4ee] transition-colors hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] dark:hover:bg-[#82c1b5] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>

                {formFeedback && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg bg-[#efeae0] px-4 py-3 text-xs leading-relaxed text-[#3a3732] dark:bg-[#242320] dark:text-[#d5cfc5]"
                  >
                    {formFeedback}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Printable CV Summary Modal (strictly verified user info, not a fake PDF) */}
      {summaryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Printable CV summary for Fariha Akter Prity"
          onClick={onCloseSummary}
          className="print-only-sheet fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 py-10 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="print-sheet-card relative w-full max-w-3xl rounded-2xl border border-[#e2dbd0] bg-white p-8 text-[#1e1e1c] shadow-2xl md:p-12"
          >
            <div className="no-print mb-6 flex items-center justify-between gap-4 border-b border-[#e2dbd0] pb-4">
              <span className="text-xs font-medium text-[#5c5852]">
                CV Summary Preview (verified portfolio details)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1f4e46] px-3.5 text-xs font-medium text-white hover:bg-[#163a34] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onCloseSummary}
                  aria-label="Close CV summary"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2dbd0] text-[#1e1e1c] hover:bg-[#efeae0] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="border-b border-[#1e1e1c] pb-5">
              <h2 className="font-display text-3xl font-medium">
                {PROFILE.fullName}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#1f4e46]">
                {PROFILE.title}
              </p>
              <p className="mt-2 text-xs text-[#5c5852]">
                {PROFILE.location} · {PROFILE.email} · {PROFILE.phoneDisplay} ·{' '}
                github.com/FarihaAkterPrity
              </p>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1f4e46]">
                  EDUCATION
                </h3>
                <div className="mt-2 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id}>
                      <div className="flex justify-between gap-4 font-semibold">
                        <span>{edu.degree}</span>
                        <span className="font-mono-meta text-xs font-normal text-[#5c5852]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#5c5852]">{edu.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1f4e46]">
                  EXPERIENCE
                </h3>
                <div className="mt-2 space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between gap-4 font-semibold">
                        <span>
                          {exp.role} — {exp.organization}
                        </span>
                        <span className="font-mono-meta text-xs font-normal text-[#5c5852]">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-[#3a3732]">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1f4e46]">
                  TECHNICAL SKILLS
                </h3>
                <div className="mt-2 space-y-1 text-xs text-[#3a3732]">
                  {SKILL_GROUPS.map((g) => (
                    <p key={g.id}>
                      <span className="font-semibold text-[#1e1e1c]">
                        {g.title}:
                      </span>{' '}
                      {g.skills.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1f4e46]">
                  PROJECTS
                </h3>
                <div className="mt-2 space-y-2 text-xs text-[#3a3732]">
                  {PROJECTS.map((proj) => (
                    <p key={proj.id}>
                      <span className="font-semibold text-[#1e1e1c]">
                        {proj.title}:
                      </span>{' '}
                      {proj.shortDescription}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1f4e46]">
                  CERTIFICATIONS
                </h3>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-xs text-[#3a3732]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>
                      {c.title} — {c.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
