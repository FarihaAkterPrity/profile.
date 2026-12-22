import { BarChart3, Code2, Compass, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, typeof BarChart3> = {
  'data-analytics': BarChart3,
  programming: Code2,
  'tools-tech': Wrench,
  'other-skills': Compass,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24"
    >
      <div className="reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
            03 · Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
            Technical Skills
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#5c5852] dark:text-[#b0aaa0]">
          Organized honestly by domain rather than arbitrary percentage scores.
        </p>
      </div>

      <div className="reveal mt-10 grid gap-6 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => {
          const Icon = GROUP_ICONS[group.id] || BarChart3;
          return (
            <div
              key={group.id}
              className="rounded-2xl border border-[#e2dbd0] bg-white p-7 transition-colors hover:border-[#cfc6b8] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:hover:border-[#3e3c36]"
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#efeae0] text-[#1f4e46] dark:bg-[#262522] dark:text-[#6fb3a6]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-[#1e1e1c] dark:text-[#f3efe7]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                    {group.summary}
                  </p>
                </div>
              </div>

              <ul className="mt-6 divide-y divide-[#e2dbd0]/70 border-t border-[#e2dbd0]/70 dark:divide-[#2e2d29]/80 dark:border-[#2e2d29]/80">
                {group.skills.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-[#2c2a27] dark:text-[#e5dfd5]"
                  >
                    <span>{skill}</span>
                    <span className="font-mono-meta text-xs text-[#8a8378] dark:text-[#8f897f]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
