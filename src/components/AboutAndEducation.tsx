import { GraduationCap } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export function AboutAndEducation() {
  return (
    <>
      {/* About Me */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24"
      >
        <div className="reveal grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
              01 · Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
              About Me
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0]">
              {PROFILE.university}
              <br />
              Expected Graduation: {PROFILE.expectedGraduation}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-4 text-[16px] leading-[1.75] text-[#3a3732] dark:text-[#d5cfc5]">
              <p>{PROFILE.introParagraphs[1]}</p>
              <p>{PROFILE.aboutStatement}</p>
              <p className="font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                {PROFILE.introParagraphs[2]}
              </p>
            </div>

            <div className="mt-10 border-t border-[#e2dbd0] pt-8 dark:border-[#2e2d29]">
              <h3 className="font-sans text-sm font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
                Areas of Interest
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {PROFILE.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-center justify-between border-b border-[#e2dbd0]/70 pb-2.5 text-sm text-[#3a3732] dark:border-[#2e2d29]/80 dark:text-[#d5cfc5]"
                  >
                    <span>{interest}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#9c7a4c] dark:text-[#c7a97e]"
                    >
                      →
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section
        id="education"
        className="border-y border-[#e2dbd0] bg-[#efeae0]/55 dark:border-[#2e2d29] dark:bg-[#1a1a18]"
      >
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                02 · Academics
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
                Education
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#5c5852] dark:text-[#b0aaa0]">
              Formal computer science and analytical coursework supporting applied data projects.
            </p>
          </div>

          <div className="reveal mt-10 grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="flex flex-col justify-between rounded-2xl border border-[#e2dbd0] bg-white p-7 transition-colors hover:border-[#cfc6b8] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:hover:border-[#3e3c36]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <GraduationCap
                      className="h-5 w-5 text-[#1f4e46] dark:text-[#6fb3a6]"
                      aria-hidden="true"
                    />
                    <span className="font-mono-meta text-xs text-[#5c5852] dark:text-[#b0aaa0]">
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium leading-snug text-[#1e1e1c] dark:text-[#f3efe7]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#1f4e46] dark:text-[#6fb3a6]">
                    {edu.institution}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0]">
                    {edu.details}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
