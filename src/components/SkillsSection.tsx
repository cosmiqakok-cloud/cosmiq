import { useState } from 'react';
import {
  Code2,
  Cpu,
  FileSpreadsheet,
  MessageSquare,
  Palette,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react';
import { SKILLS_LIST, type SkillCategory, type SkillItem } from '../data/portfolioData';

const SKILL_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'security-code', label: 'Security & Code' },
  { id: 'tools-soft', label: 'Productivity & Soft Skills' },
];

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const iconClass = 'h-5 w-5 text-[#38BDF8]';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'file-spreadsheet':
      return <FileSpreadsheet className={iconClass} aria-hidden="true" />;
    case 'message-square':
      return <MessageSquare className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/80 bg-[#050D1F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">02. Capabilities</p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Core technical skills and collaborative strengths.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              A balanced foundation across digital security, programming, frontend web engineering,
              productivity tools, and team communication.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#071126] p-1 self-start md:self-auto"
          >
            {SKILL_TABS.map((tab) => {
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

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#071126] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-[#0B1936] transition-colors group-hover:border-[#38BDF8]/50">
                    {renderSkillIcon(skill.iconKey)}
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {skill.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <p className="text-xs text-slate-400 leading-relaxed">
                  {skill.focusAreas.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
