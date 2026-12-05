import React, {useMemo, useState} from 'react';
import {CheckCircle2, Info} from 'lucide-react';
import {CAMPUS_FACILITIES, INSTITUTION} from '../data/universityData';
import type {FacilityItem} from '../types/university';
import {RevealBlock, SafeImage} from '../components/MotionPrimitives';

type FacilityFilter = 'All' | FacilityItem['category'];

const FILTERS: FacilityFilter[] = ['All', 'Academic', 'Research & Labs', 'Student Amenities'];

export function FacilitiesPage() {
  const [filter, setFilter] = useState<FacilityFilter>('All');

  const items = useMemo(() => {
    if (filter === 'All') return CAMPUS_FACILITIES;
    return CAMPUS_FACILITIES.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Campus Infrastructure · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Academic Facilities & Learning Spaces
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Explore the learning environments designed to support lectures, laboratory study,
            library research, and academic gatherings.
          </p>
        </div>
      </section>

      <section className="bg-[#FBF4DF]/60 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
          <p>
            <strong>Visual Notice:</strong> Photographs shown across facility cards are
            illustrative architectural previews representing academic spaces. Contact{' '}
            <a href={INSTITUTION.phoneHref} className="font-mono font-semibold underline">
              {INSTITUTION.phone}
            </a>{' '}
            to arrange an in-person campus tour at Farash Town Phase I.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter campus facilities"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
          >
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {items.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.06}>
                <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-shadow">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={item.name}
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-[#9A7414]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.captionNote}</span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B1F3A]">
                        {item.name}
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <ul className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#9A7414] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
