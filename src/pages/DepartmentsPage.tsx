import React, {useState} from 'react';
import {ArrowRight, Building2, CheckCircle2, Info} from 'lucide-react';
import {INSTITUTION, SAMPLE_DEPARTMENTS, SAMPLE_PROGRAMS} from '../data/universityData';
import type {AcademicProgram, PageId} from '../types/university';
import {RevealBlock} from '../components/MotionPrimitives';

interface DepartmentsPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgram: (program: AcademicProgram) => void;
}

export function DepartmentsPage({onNavigate, onSelectProgram}: DepartmentsPageProps) {
  const [activeDeptId, setActiveDeptId] = useState<string>(SAMPLE_DEPARTMENTS[0].id);

  const activeDept =
    SAMPLE_DEPARTMENTS.find((d) => d.id === activeDeptId) || SAMPLE_DEPARTMENTS[0];
  const deptPrograms = SAMPLE_PROGRAMS.filter((p) => p.departmentId === activeDept.id);

  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Academic Structure · Editable Sample Directory
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            University Departments & Academic Faculties
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore sample departmental focus areas, laboratory pairings, and linked curriculum
            outlines.
          </p>
        </div>
      </section>

      <section className="bg-[#FBF4DF]/60 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
          <p>
            <strong>Editable Department Templates:</strong> The faculty divisions listed below are
            clearly marked sample structures for demonstration until official department rosters
            are published by {INSTITUTION.name}.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Department Selector Rail */}
            <div className="lg:col-span-4 space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                Select Sample Department
              </h2>
              {SAMPLE_DEPARTMENTS.map((dept) => {
                const active = dept.id === activeDept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setActiveDeptId(dept.id)}
                    className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-md'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-[#C59B27]/60 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`text-xs font-mono tabular-nums ${
                        active ? 'text-[#DFBA4C]' : 'text-[#9A7414]'
                      }`}
                    >
                      {dept.code} · Sample
                    </div>
                    <div className="font-serif text-lg font-bold mt-0.5">{dept.name}</div>
                    <div
                      className={`text-xs mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}
                    >
                      {dept.faculty}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Department Detail Panel */}
            <div className="lg:col-span-8">
              <RevealBlock key={activeDept.id}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#9A7414]">
                      {activeDept.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeDept.faculty}</span>
                    <span aria-hidden="true">·</span>
                    <span>Editable Sample Structure</span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                    {activeDept.name}
                  </h2>

                  <p className="mt-4 text-base text-slate-700 leading-relaxed">
                    {activeDept.overview}
                  </p>

                  <div className="mt-6 rounded-xl bg-[#FBF9F5] border border-slate-200 p-5 flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-[#9A7414] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Associated Facility Focus
                      </div>
                      <div className="text-sm font-semibold text-[#0B1F3A] mt-0.5">
                        {activeDept.facilityHighlight}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7">
                    <h3 className="text-sm font-semibold text-[#0B1F3A] mb-3">
                      Sample Academic Focus Areas
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeDept.focusAreas.map((area) => (
                        <div
                          key={area}
                          className="flex items-start gap-2.5 rounded-lg border border-slate-200 p-3.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Linked Sample Programs */}
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <h3 className="text-sm font-semibold text-[#0B1F3A] mb-4">
                      Linked Sample Program Outlines
                    </h3>
                    {deptPrograms.length === 0 ? (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <span>
                          Curriculum templates for this department can be added directly in the
                          university catalog configuration.
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('admissions')}
                          className="text-xs font-semibold text-[#0B1F3A] underline shrink-0 cursor-pointer"
                        >
                          Contact Admissions Desk
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {deptPrograms.map((prog) => (
                          <div
                            key={prog.id}
                            className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#C59B27]/50 transition-colors"
                          >
                            <div>
                              <div className="text-xs text-[#9A7414] font-semibold">
                                {prog.level} · {prog.duration}
                              </div>
                              <div className="font-serif text-lg font-bold text-[#0B1F3A] mt-0.5">
                                {prog.title}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onSelectProgram(prog)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
                            >
                              <span>Learn More</span>
                              <ArrowRight className="h-3.5 w-3.5 text-[#DFBA4C]" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
