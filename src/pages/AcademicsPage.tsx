import React, {useMemo, useState} from 'react';
import {ArrowRight, BookOpen, Info, Search} from 'lucide-react';
import {INSTITUTION, SAMPLE_PROGRAMS} from '../data/universityData';
import type {AcademicProgram, PageId, ProgramLevel} from '../types/university';
import {RevealBlock} from '../components/MotionPrimitives';

interface AcademicsPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgram: (program: AcademicProgram) => void;
}

const LEVELS: ('All' | ProgramLevel)[] = ['All', 'Undergraduate', 'Graduate', 'Diploma'];

export function AcademicsPage({onNavigate, onSelectProgram}: AcademicsPageProps) {
  const [selectedLevel, setSelectedLevel] = useState<'All' | ProgramLevel>('All');
  const [query, setQuery] = useState('');

  const filteredPrograms = useMemo(() => {
    return SAMPLE_PROGRAMS.filter((prog) => {
      const levelMatch = selectedLevel === 'All' || prog.level === selectedLevel;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        prog.title.toLowerCase().includes(q) ||
        prog.departmentName.toLowerCase().includes(q) ||
        prog.description.toLowerCase().includes(q);
      return levelMatch && textMatch;
    });
  }, [selectedLevel, query]);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Academics · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Academic Programs & Sample Curriculum Outlines
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Browse sample degree structures across Undergraduate, Graduate, and Diploma tracks.
            Click any program to inspect sample modules, duration, and eligibility guidelines.
          </p>
        </div>
      </section>

      {/* Transparent Editable Sample Notice */}
      <section className="bg-[#FBF4DF]/60 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
          <p>
            <strong>Editable Sample Content Notice:</strong> Program titles, durations, and
            eligibility guidelines below are clearly marked sample templates until verified official
            Islamabad Campus prospectus data is published. Please confirm current offerings at{' '}
            <a href={INSTITUTION.phoneHref} className="font-mono font-semibold underline">
              {INSTITUTION.phone}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Filter academic programs by level"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 self-start"
            >
              {LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  role="tab"
                  aria-selected={selectedLevel === level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    selectedLevel === level
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sample programs or departments..."
                aria-label="Search sample programs"
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-none"
              />
            </div>
          </div>

          {/* Programs Grid */}
          {filteredPrograms.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-dashed border-slate-300 mt-8">
              <BookOpen className="h-8 w-8 text-slate-400 mx-auto mb-3" />
              <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                No Matching Sample Programs
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Try clearing your search keyword or switching to &ldquo;All&rdquo; levels.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedLevel('All');
                  setQuery('');
                }}
                className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program, idx) => (
                <RevealBlock key={program.id} delay={idx * 0.05}>
                  <article className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#C59B27]/50">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#9A7414]">{program.level}</span>
                        <span aria-hidden="true">·</span>
                        <span>Sample Template</span>
                      </div>

                      <h2 className="mt-2.5 font-serif text-xl font-bold text-[#0B1F3A] leading-snug">
                        {program.title}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {program.departmentName}
                      </p>

                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {program.description}
                      </p>

                      <dl className="mt-5 space-y-2.5 pt-4 border-t border-slate-100 text-xs">
                        <div>
                          <dt className="text-slate-500 font-medium">Duration</dt>
                          <dd className="text-slate-900 font-semibold mt-0.5">
                            {program.duration}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-500 font-medium">Eligibility</dt>
                          <dd className="text-slate-800 mt-0.5 leading-relaxed">
                            {program.eligibility}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {program.creditHours}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProgram(program)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#DFBA4C]" />
                      </button>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          )}

          {/* Cross-link to Departments & Admissions */}
          <div className="mt-14 rounded-2xl bg-[#FBF9F5] border border-slate-200 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                Explore Academic Departments or Request Guidance
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Review faculty focus areas or submit an admissions inquiry for detailed
                counseling.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('departments')}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                View Departments
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
              >
                Admissions Inquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
