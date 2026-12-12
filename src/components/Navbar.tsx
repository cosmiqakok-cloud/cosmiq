import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}: NavbarProps) {
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Close on Escape key and return focus to toggle button
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseMenu();
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, onCloseMenu]);

  // Close when clicking/tapping outside the menu panel and toggle button
  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const clickedInsidePanel = menuPanelRef.current?.contains(target);
      const clickedToggle = toggleButtonRef.current?.contains(target);

      if (!clickedInsidePanel && !clickedToggle) {
        onCloseMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isMenuOpen, onCloseMenu]);

  // Lock body scroll while mobile drawer is open and move focus to close button
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 60);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    onCloseMenu();
    onNavigate(sectionId);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-slate-800/80 bg-[#040A18]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-[#38BDF8] whitespace-nowrap shrink-0"
          >
            AKOK MAYOL
          </a>

          {/* Zone 2: Desktop Single-line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#38BDF8] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action (Desktop) + Hamburger Button (Mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] electric-glow whitespace-nowrap shrink-0"
            >
              Contact Me
            </a>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={onToggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 bg-[#071126] text-white transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Backdrop + Slide-In Drawer */}
      <div
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          isMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Outside-click backdrop */}
        <div
          onClick={onCloseMenu}
          className="absolute inset-0 bg-[#020612]/80 backdrop-blur-sm"
        />

        {/* Slide-in Drawer Panel */}
        <div
          ref={menuPanelRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute right-0 top-0 flex h-full w-[min(84vw,340px)] flex-col border-l border-slate-800 bg-[#071126] shadow-2xl transition-transform duration-200 ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
            <span className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap">
              AKOK MAYOL
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                onCloseMenu();
                toggleButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0B1936] text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile Primary Navigation"
            className="flex flex-1 flex-col gap-1.5 px-4 py-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[46px] items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#2563EB]/20 text-white border border-[#38BDF8]/40'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-xs font-mono ${
                      isActive ? 'text-[#38BDF8]' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="border-t border-slate-800/80 p-5">
            <button
              type="button"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Get in Touch
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">
              Press Esc or tap outside to close
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
