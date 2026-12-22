import { Award, ExternalLink, Info } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';

export function ExperienceAndCerts() {
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);

  return (
    <>
      {/* Professional Experience */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24"
      >
        <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
              05 · Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
              Professional Experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5c5852] dark:text-[#b0aaa0]">
            Hands-on analytics internship, academic research work, and student leadership.
          </p>
        </div>

        <ol className="reveal mt-10 divide-y divide-[#e2dbd0] border-y border-[#e2dbd0] dark:divide-[#2e2d29] dark:border-[#2e2d29]">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="grid gap-6 py-9 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                  {item.period}
                </p>
                <p className="mt-1.5 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                  {item.type} · {item.location}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-2xl font-medium leading-snug text-[#1e1e1c] dark:text-[#f3efe7]">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#5c5852] dark:text-[#b0aaa0]">
                  {item.organization}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3a3732] dark:text-[#d5cfc5]">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9c7a4c] dark:bg-[#c7a97e]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="border-y border-[#e2dbd0] bg-[#efeae0]/55 dark:border-[#2e2d29] dark:bg-[#1a1a18]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="reveal">
            <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
              06 · Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
              Certifications
            </h2>
          </div>

          <div className="reveal mt-10 grid gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const showNote = expandedCertId === cert.id;
              return (
                <article
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e2dbd0] bg-white p-7 transition-colors hover:border-[#cfc6b8] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:hover:border-[#3e3c36]"
                >
                  <div>
                    <Award
                      className="h-5 w-5 text-[#1f4e46] dark:text-[#6fb3a6]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 font-display text-lg font-medium leading-snug text-[#1e1e1c] dark:text-[#f3efe7]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#e2dbd0]/70 pt-4 dark:border-[#2e2d29]/80">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1f4e46] hover:underline dark:text-[#6fb3a6]"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCertId(showNote ? null : cert.id)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c5852] hover:text-[#1f4e46] dark:text-[#b0aaa0] dark:hover:text-[#6fb3a6] cursor-pointer"
                        >
                          <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Credential link placeholder</span>
                        </button>
                        {showNote && (
                          <p className="mt-2 text-xs leading-relaxed text-[#6c675f] dark:text-[#a19b91]">
                            {cert.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
