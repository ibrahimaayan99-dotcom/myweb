import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown, Menu, X} from 'lucide-react';
import type {PageId} from '../types/university';
import {EASE_CURVE} from './MotionPrimitives';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const ACADEMICS_SUBPAGES: {id: PageId; label: string; summary: string}[] = [
  {id: 'academics', label: 'Academics Overview', summary: 'Degree levels & sample curricula'},
  {id: 'departments', label: 'Departments', summary: 'Academic faculties & focus areas'},
  {id: 'admissions', label: 'Admissions', summary: 'Eligibility, process & inquiry'},
];

const CAMPUS_SUBPAGES: {id: PageId; label: string; summary: string}[] = [
  {id: 'campus-life', label: 'Campus Life', summary: 'Societies, advising & student culture'},
  {id: 'facilities', label: 'Facilities', summary: 'Library, labs, lecture halls & auditorium'},
  {id: 'gallery', label: 'Gallery', summary: 'Illustrative campus & academic visuals'},
  {id: 'news', label: 'News & Events', summary: 'Campus bulletins & seminars'},
];

const ALL_MOBILE_PAGES: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About Us'},
  {id: 'academics', label: 'Academics'},
  {id: 'departments', label: 'Departments'},
  {id: 'admissions', label: 'Admissions'},
  {id: 'campus-life', label: 'Campus Life'},
  {id: 'facilities', label: 'Facilities'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'news', label: 'News & Events'},
  {id: 'contact', label: 'Contact Us'},
];

export function UniversityCrest({className = 'h-8 w-8'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L34 8.5V19.5C34 28.2 27.9 34.8 20 37.5C12.1 34.8 6 28.2 6 19.5V8.5L20 3Z"
        fill="#0B1F3A"
        stroke="#C59B27"
        strokeWidth="1.75"
      />
      <path
        d="M12.5 14.5C15 13.4 17.6 13.7 20 15.2C22.4 13.7 25 13.4 27.5 14.5V25.2C25 24.2 22.4 24.5 20 26C17.6 24.5 15 24.2 12.5 25.2V14.5Z"
        stroke="#DFBA4C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M20 15.2V26" stroke="#DFBA4C" strokeWidth="1.4" />
      <circle cx="20" cy="10.2" r="1.4" fill="#DFBA4C" />
    </svg>
  );
}

export function Navbar({currentPage, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'academics' | 'campus' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSelect = (page: PageId) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  const isAcademicsActive =
    currentPage === 'academics' || currentPage === 'departments' || currentPage === 'admissions';
  const isCampusActive =
    currentPage === 'campus-life' ||
    currentPage === 'facilities' ||
    currentPage === 'gallery' ||
    currentPage === 'news';

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-200'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27] rounded-md cursor-pointer"
        >
          <UniversityCrest className="h-8 w-8 shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0">
            Isra University
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'text-[#0B1F3A] font-semibold'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            Home
            {currentPage === 'home' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C59B27]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelect('about')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'about'
                ? 'text-[#0B1F3A] font-semibold'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            About Us
            {currentPage === 'about' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C59B27]" />
            )}
          </button>

          {/* Academics Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('academics')}
            onMouseLeave={() => setOpenMenu((m) => (m === 'academics' ? null : m))}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'academics'}
              onClick={() =>
                setOpenMenu((prev) => (prev === 'academics' ? null : 'academics'))
              }
              className={`relative inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isAcademicsActive
                  ? 'text-[#0B1F3A] font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <span>Academics</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'academics' ? 'rotate-180' : ''
                }`}
              />
              {isAcademicsActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C59B27]" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === 'academics' && (
                <motion.div
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: 4}}
                  transition={{duration: 0.16, ease: EASE_CURVE}}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-xl bg-white border border-slate-200 shadow-xl p-2">
                    {ACADEMICS_SUBPAGES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        className={`w-full text-left rounded-lg px-3.5 py-2.5 transition-colors cursor-pointer ${
                          currentPage === item.id
                            ? 'bg-[#0B1F3A] text-white'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            currentPage === item.id ? 'text-slate-200' : 'text-slate-500'
                          }`}
                        >
                          {item.summary}
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Campus Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('campus')}
            onMouseLeave={() => setOpenMenu((m) => (m === 'campus' ? null : m))}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'campus'}
              onClick={() => setOpenMenu((prev) => (prev === 'campus' ? null : 'campus'))}
              className={`relative inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isCampusActive
                  ? 'text-[#0B1F3A] font-semibold'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              <span>Campus</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  openMenu === 'campus' ? 'rotate-180' : ''
                }`}
              />
              {isCampusActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C59B27]" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === 'campus' && (
                <motion.div
                  initial={{opacity: 0, y: 6}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: 4}}
                  transition={{duration: 0.16, ease: EASE_CURVE}}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-xl bg-white border border-slate-200 shadow-xl p-2">
                    {CAMPUS_SUBPAGES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        className={`w-full text-left rounded-lg px-3.5 py-2.5 transition-colors cursor-pointer ${
                          currentPage === item.id
                            ? 'bg-[#0B1F3A] text-white'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <div className="text-sm font-semibold">{item.label}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            currentPage === item.id ? 'text-slate-200' : 'text-slate-500'
                          }`}
                        >
                          {item.summary}
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'contact'
                ? 'text-[#0B1F3A] font-semibold'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            Contact Us
            {currentPage === 'contact' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C59B27]" />
            )}
          </button>
        </nav>

        {/* Zone 3: Single primary action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('admissions')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#132E53] border border-[#C59B27]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: EASE_CURVE}}
            className="lg:hidden border-t border-slate-200 bg-white shadow-xl"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-7xl px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {ALL_MOBILE_PAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between min-h-[44px] rounded-lg px-4 py-2.5 text-sm font-medium transition-colors text-left cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-[#0B1F3A] text-white font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{item.label}</span>
                  {currentPage === item.id && (
                    <span className="text-xs text-[#DFBA4C]">Active</span>
                  )}
                </button>
              ))}
              <div className="sm:col-span-2 pt-2 mt-1 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleSelect('admissions')}
                  className="w-full min-h-[44px] rounded-lg bg-[#C59B27] px-4 py-2.5 text-sm font-semibold text-[#061325] hover:bg-[#DFBA4C] transition-colors cursor-pointer"
                >
                  Apply Now — Admissions Inquiry
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
