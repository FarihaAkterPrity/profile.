import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Info, Play, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { InteractiveProjectDemo } from './InteractiveProjectDemos';
import { GitHubIcon } from './SocialIcons';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Machine Learning',
  'Analytics & BI',
  'Database',
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [modalTab, setModalTab] = useState<'demo' | 'overview'>('demo');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const openProjectModal = (project: ProjectItem, tab: 'demo' | 'overview') => {
    setSelectedProject(project);
    setModalTab(project.hasInteractiveDemo ? tab : 'overview');
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-y border-[#e2dbd0] bg-[#efeae0]/55 dark:border-[#2e2d29] dark:bg-[#1a1a18]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
              04 · Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1e1e1c] dark:text-[#f3efe7] md:text-4xl">
              Projects Portfolio
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#e2dbd0] bg-[#f7f4ee] p-1 dark:border-[#2e2d29] dark:bg-[#141413]"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                      : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2dbd0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c9bfb0] hover:shadow-[0_14px_32px_-24px_rgba(30,30,28,0.3)] dark:border-[#2e2d29] dark:bg-[#1c1c1a] dark:hover:border-[#3e3c36]"
            >
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => openProjectModal(project, 'demo')}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#eae4d9] text-left dark:bg-[#242320] cursor-pointer"
                aria-label={`Launch interactive live demo for ${project.title}`}
              >
                {!imgErrors[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-display text-lg text-[#1f4e46] dark:text-[#6fb3a6]">
                      {project.category}
                    </span>
                    <span className="mt-1 text-xs text-[#5c5852] dark:text-[#b0aaa0]">
                      {project.title}
                    </span>
                  </div>
                )}
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-7">
                <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                  {project.category}
                  {project.hasInteractiveDemo ? ' · Interactive Demo' : ''}
                </p>

                <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[#1e1e1c] dark:text-[#f3efe7]">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project, 'demo')}
                    className="text-left hover:text-[#1f4e46] dark:hover:text-[#6fb3a6] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#5c5852] dark:text-[#b0aaa0]">
                  {project.shortDescription}
                </p>

                {/* Unboxed tech stack line */}
                <p className="mt-4 text-xs leading-relaxed text-[#6c675f] dark:text-[#a19b91]">
                  {project.technologies.join(' · ')}
                </p>

                {/* Key features */}
                <ul className="mt-5 space-y-1.5 border-t border-[#e2dbd0]/70 pt-4 text-sm text-[#3a3732] dark:border-[#2e2d29]/80 dark:text-[#d5cfc5]">
                  {project.keyFeatures.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#9c7a4c] dark:bg-[#c7a97e]"
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Card actions */}
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  {project.hasInteractiveDemo && (
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'demo')}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1f4e46] px-4 text-xs font-medium text-[#f7f4ee] transition-colors hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413] dark:hover:bg-[#82c1b5] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </button>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cfc6b8] bg-[#f7f4ee] px-4 text-xs font-medium text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#3a3833] dark:bg-[#23221f] dark:text-[#f3efe7] dark:hover:bg-[#2c2a26] whitespace-nowrap shrink-0"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openProjectModal(project, 'overview')}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#cfc6b8] bg-[#f7f4ee] px-4 text-xs font-medium text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#3a3833] dark:bg-[#23221f] dark:text-[#f3efe7] dark:hover:bg-[#2c2a26] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repo</span>
                    </button>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#cfc6b8] px-3.5 text-xs font-medium text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#3a3833] dark:text-[#f3efe7] dark:hover:bg-[#272622] whitespace-nowrap shrink-0"
                    >
                      <span>External</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => openProjectModal(project, 'overview')}
                    className="ml-auto inline-flex h-10 items-center gap-1 text-xs font-medium text-[#1f4e46] hover:underline dark:text-[#6fb3a6] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Project Modal (Live Demo + Overview Tabs) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#e2dbd0] bg-[#f7f4ee] shadow-2xl dark:border-[#2e2d29] dark:bg-[#1c1c1a]"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-4 border-b border-[#e2dbd0] bg-[#f7f4ee]/95 px-6 py-5 backdrop-blur-md md:px-8 dark:border-[#2e2d29] dark:bg-[#1c1c1a]/95">
              <div className="min-w-0 flex-1 pr-6">
                <p className="font-mono-meta text-xs text-[#1f4e46] dark:text-[#6fb3a6]">
                  {selectedProject.category}
                  {modalTab === 'demo' && selectedProject.hasInteractiveDemo
                    ? ' · Interactive Demo (Illustrative Dataset)'
                    : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-medium leading-snug text-[#1e1e1c] md:text-2xl dark:text-[#f3efe7]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project view"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e2dbd0] bg-white text-[#1e1e1c] transition-colors hover:bg-[#efeae0] dark:border-[#2e2d29] dark:bg-[#141413] dark:text-[#f3efe7] dark:hover:bg-[#262522] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedProject.hasInteractiveDemo && (
                <div className="flex w-full items-center gap-1 pt-1">
                  <div className="flex items-center gap-1 rounded-lg border border-[#e2dbd0] bg-[#efeae0]/70 p-1 dark:border-[#2e2d29] dark:bg-[#141413]">
                    <button
                      type="button"
                      onClick={() => setModalTab('demo')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        modalTab === 'demo'
                          ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                          : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
                      }`}
                    >
                      Live Interactive Demo
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalTab('overview')}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        modalTab === 'overview'
                          ? 'bg-[#1f4e46] text-[#f7f4ee] dark:bg-[#6fb3a6] dark:text-[#141413]'
                          : 'text-[#5c5852] hover:text-[#1e1e1c] dark:text-[#b0aaa0] dark:hover:text-[#f3efe7]'
                      }`}
                    >
                      Project Overview
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              {modalTab === 'demo' && selectedProject.hasInteractiveDemo ? (
                <div className="space-y-6">
                  <InteractiveProjectDemo projectId={selectedProject.id} />

                  <div className="flex items-start gap-2.5 rounded-xl border border-[#dfd6c8] bg-[#efeae0]/70 p-3.5 text-xs leading-relaxed text-[#4f4b46] dark:border-[#34322d] dark:bg-[#242320] dark:text-[#cbc5bb]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7a4c] dark:text-[#c7a97e]"
                      aria-hidden="true"
                    />
                    <span>
                      This live preview runs fully in your browser using an illustrative dataset created to demonstrate interactive filtering, visualization, and analytical logic.
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-6 aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#eae4d9] dark:bg-[#242320]">
                    {!imgErrors[selectedProject.id] && (
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-[#3a3732] dark:text-[#d5cfc5]">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
                      Technologies & Methods
                    </h4>
                    <p className="mt-1.5 text-sm text-[#5c5852] dark:text-[#b0aaa0]">
                      {selectedProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold text-[#1e1e1c] dark:text-[#f3efe7]">
                      Key Features
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm text-[#3a3732] dark:text-[#d5cfc5]">
                      {selectedProject.keyFeatures.map((feature) => (
                        <li key={feature} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1f4e46] dark:bg-[#6fb3a6]"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#dfd6c8] bg-[#efeae0] p-4 text-xs leading-relaxed text-[#4f4b46] dark:border-[#34322d] dark:bg-[#242320] dark:text-[#cbc5bb]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7a4c] dark:text-[#c7a97e]"
                      aria-hidden="true"
                    />
                    <span>{selectedProject.statusNote}</span>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1f4e46] px-5 text-sm font-medium text-[#f7f4ee] hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Open GitHub Repository</span>
                      </a>
                    ) : (
                      <a
                        href="https://github.com/FarihaAkterPrity"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1f4e46] px-5 text-sm font-medium text-[#f7f4ee] hover:bg-[#163a34] dark:bg-[#6fb3a6] dark:text-[#141413]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Browse GitHub Profile</span>
                      </a>
                    )}

                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#cfc6b8] px-5 text-sm font-medium text-[#1e1e1c] hover:bg-[#efeae0] dark:border-[#3a3833] dark:text-[#f3efe7] dark:hover:bg-[#272622]"
                      >
                        <span>Open External Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
