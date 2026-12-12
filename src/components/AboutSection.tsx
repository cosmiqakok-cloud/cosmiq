import { useEffect, useState } from 'react';
import { BookOpen, Code2, FileText, GraduationCap, Shield, X } from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

const FOCUS_PILLARS = [
  {
    icon: Shield,
    title: 'Digital Security Foundations',
    description:
      'Studying network defense, authentication hygiene, vulnerability awareness, and secure system practices to protect everyday digital infrastructure.',
  },
  {
    icon: Code2,
    title: 'Programming & Web Craft',
    description:
      'Applying Python for automation and security utilities alongside HTML5, CSS3, and JavaScript to deliver fast, accessible web interfaces.',
  },
  {
    icon: GraduationCap,
    title: 'University of Juba Scholar',
    description:
      'Pursuing undergraduate Cybersecurity studies while collaborating with peers on technical coursework, lab exercises, and student knowledge sharing.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'Documenting experiments, analyzing real-world security concepts, and translating complex technical ideas into clear communication.',
  },
];

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    if (!isProfileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isProfileOpen]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">01. About Me</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Cybersecurity student driven by curiosity, clean code, and digital resilience.
          </h2>
        </div>

        {/* Asymmetric Editorial Split */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#071126]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/about_cyber_desk_1797115312602.jpg"
                  alt="Cybersecurity student workstation with dual monitors and electric blue desk lighting"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-[#071126] to-[#0B1936] p-8 text-center">
                  <GraduationCap className="h-12 w-12 text-[#38BDF8]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    University of Juba
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Cybersecurity &amp; Software Studies
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A18]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#38BDF8]">
                  University of Juba · Juba, South Sudan
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Focused on Cybersecurity, Python Programming &amp; Modern Web Standards
                </p>
              </div>
            </div>
          </div>

          {/* Narrative + Pillars Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                I am <strong className="font-semibold text-white">Akok Mayol</strong>, a
                Cybersecurity student at the{' '}
                <strong className="font-semibold text-white">University of Juba</strong> with a
                strong interest in technology, programming, and digital security.
              </p>
              <p>
                My work sits at the intersection of software development and defensive security.
                Whether I am writing Python scripts to analyze authentication logs, structuring
                accessible HTML5 and CSS3 interfaces, or collaborating with classmates on technical
                reports, I focus on clarity, discipline, and practical reliability.
              </p>
            </div>

            {/* 2x2 Editorial Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-slate-800/80 bg-[#071126] p-5 transition-colors hover:border-[#2563EB]/60"
                  >
                    <Icon className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setIsProfileOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#0B1936] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8] hover:bg-[#2563EB]/20 whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>View Academic Profile</span>
              </button>

              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('skills');
                }}
                className="inline-flex min-h-[44px] items-center justify-center px-3 py-2 text-sm font-medium text-[#38BDF8] transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                Explore Core Skills →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Profile Modal */}
      {isProfileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="academic-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setIsProfileOpen(false)}
            className="absolute inset-0 bg-[#020612]/80 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-slate-700 bg-[#071126] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-[#38BDF8]">Academic &amp; Technical Summary</p>
                <h3
                  id="academic-profile-title"
                  className="mt-1 font-display text-2xl font-bold text-white"
                >
                  Akok Mayol
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                aria-label="Close academic profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1936] text-slate-300 transition-colors hover:border-[#38BDF8] hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-300">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">Education</h4>
                <p className="mt-1">
                  Cybersecurity Undergraduate Student · University of Juba, South Sudan
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Technical &amp; Professional Capabilities
                </h4>
                <p className="mt-1 text-slate-300">
                  Cybersecurity · Python · HTML5 · CSS3 · JavaScript · Microsoft Office ·
                  Communication · Teamwork
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Areas of Exploration
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-300">
                  <li>Network service auditing and local lab security assessments</li>
                  <li>Python scripting for log parsing, password entropy, and study tooling</li>
                  <li>Responsive, SEO-structured web architecture with accessible UI patterns</li>
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen(false);
                  onNavigate('contact');
                }}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Reach Out via Contact
              </button>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700 bg-[#0B1936] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
