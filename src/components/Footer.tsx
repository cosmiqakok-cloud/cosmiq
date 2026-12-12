import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#040A18] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-display text-base font-bold tracking-tight text-white hover:text-[#38BDF8] transition-colors"
          >
            AKOK MAYOL
          </a>
          <p className="mt-1 text-xs text-slate-400">
            © {currentYear} Akok Mayol · Cybersecurity Student, University of Juba.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="text-xs font-medium text-slate-300 transition-colors hover:text-[#38BDF8] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Scroll back to top"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#071126] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white whitespace-nowrap shrink-0"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Top</span>
          </button>
        </nav>
      </div>
    </footer>
  );
}
