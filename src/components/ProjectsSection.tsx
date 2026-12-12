import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, FolderCode, X } from 'lucide-react';
import {
  PROJECTS_LIST,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'cybersecurity', label: 'Cybersecurity Learning' },
  { id: 'programming', label: 'Programming' },
  { id: 'websites', label: 'Personal Websites' },
];

function ProjectSchematic({ type }: { type?: ProjectItem['schematicType'] }) {
  if (type === 'scanner') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071126] via-[#0A1836] to-[#040A18] p-6">
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full max-w-[280px]"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="24"
            width="288"
            height="132"
            rx="10"
            fill="#040A18"
            stroke="#1E3A8A"
            strokeWidth="1.5"
          />
          <line x1="36" y1="54" x2="284" y2="54" stroke="#1E293B" strokeWidth="1" />
          <rect x="36" y="70" width="94" height="10" rx="4" fill="#2563EB" opacity="0.85" />
          <rect x="142" y="70" width="120" height="10" rx="4" fill="#1E293B" />
          <rect x="36" y="92" width="142" height="10" rx="4" fill="#38BDF8" opacity="0.85" />
          <rect x="190" y="92" width="72" height="10" rx="4" fill="#1E293B" />
          <rect x="36" y="114" width="68" height="10" rx="4" fill="#2563EB" opacity="0.7" />
          <rect x="116" y="114" width="146" height="10" rx="4" fill="#1E293B" />
          <circle cx="42" cy="39" r="3.5" fill="#38BDF8" />
          <circle cx="56" cy="39" r="3.5" fill="#2563EB" />
          <circle cx="70" cy="39" r="3.5" fill="#334155" />
        </svg>
      </div>
    );
  }

  if (type === 'cipher') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071126] via-[#0A1836] to-[#040A18] p-6">
        <svg
          viewBox="0 0 320 180"
          className="h-full w-full max-w-[280px]"
          aria-hidden="true"
        >
          <circle cx="80" cy="90" r="24" fill="#040A18" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="160" cy="52" r="22" fill="#040A18" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="160" cy="128" r="22" fill="#040A18" stroke="#2563EB" strokeWidth="1.5" />
          <circle cx="242" cy="90" r="26" fill="#040A18" stroke="#38BDF8" strokeWidth="1.5" />
          <line x1="102" y1="80" x2="139" y2="60" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="102" y1="100" x2="139" y2="120" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="181" y1="60" x2="217" y2="80" stroke="#2563EB" strokeWidth="1.5" />
          <line x1="181" y1="120" x2="217" y2="100" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="70" y="85" width="20" height="10" rx="3" fill="#38BDF8" opacity="0.8" />
          <rect x="230" y="85" width="24" height="10" rx="3" fill="#2563EB" opacity="0.9" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071126] via-[#0A1836] to-[#040A18] p-6">
      <svg
        viewBox="0 0 320 180"
        className="h-full w-full max-w-[280px]"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="22"
          width="276"
          height="136"
          rx="10"
          fill="#040A18"
          stroke="#1E3A8A"
          strokeWidth="1.5"
        />
        <rect x="38" y="38" width="110" height="14" rx="4" fill="#38BDF8" opacity="0.85" />
        <rect x="38" y="62" width="160" height="8" rx="3" fill="#334155" />
        <rect x="38" y="76" width="128" height="8" rx="3" fill="#334155" />
        <rect x="38" y="98" width="76" height="42" rx="6" fill="#0B1936" stroke="#2563EB" strokeWidth="1.2" />
        <rect x="122" y="98" width="76" height="42" rx="6" fill="#0B1936" stroke="#1E3A8A" strokeWidth="1.2" />
        <rect x="206" y="98" width="76" height="42" rx="6" fill="#0B1936" stroke="#1E3A8A" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    setCopiedCode(false);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleCopySnippet = async (snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">03. Selected Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Programming, cybersecurity labs, and personal web projects.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Select any project to inspect its architecture, learning outcomes, and core code
              implementation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#071126] p-1 self-start lg:self-auto"
          >
            {PROJECT_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => {
            const hasImage = Boolean(project.imagePath) && !failedImages[project.id];

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#071126] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/70"
              >
                {/* Media Frame (4:3) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#040A18]">
                  {hasImage ? (
                    <img
                      src={project.imagePath}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectSchematic type={project.schematicType} />
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#38BDF8]">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <p className="text-xs text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-4 inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-slate-700/80 bg-[#0B1936] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]/20"
                    >
                      <span>Inspect Project</span>
                      <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Inspection Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setSelectedProject(null)}
            className="absolute inset-0 bg-[#020612]/80 backdrop-blur-sm"
          />

          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#071126] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-[#38BDF8]">
                  {selectedProject.categoryLabel} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1936] text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Key Engineering &amp; Learning Highlights
                </h4>
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm text-slate-300">
                  {selectedProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <FolderCode className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span className="font-mono">{selectedProject.codePreviewTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopySnippet(selectedProject.codePreviewSnippet)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B1936] px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Copy Snippet</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="mt-2.5 overflow-x-auto rounded-xl border border-slate-800 bg-[#040A18] p-4 font-mono text-xs leading-relaxed text-slate-200">
                  <code>{selectedProject.codePreviewSnippet}</code>
                </pre>
              </div>

              <div className="border-t border-slate-800 pt-4 text-xs text-slate-400">
                Stack: {selectedProject.technologies.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
