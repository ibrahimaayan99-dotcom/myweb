import React, {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Expand, Info, X} from 'lucide-react';
import {GALLERY_ITEMS, INSTITUTION} from '../data/universityData';
import type {GalleryItem} from '../types/university';
import {EASE_CURVE, RevealBlock, SafeImage} from '../components/MotionPrimitives';

type GalleryFilter = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Campus Grounds',
  'Classrooms',
  'Library',
  'Laboratories',
  'Student Activities',
  'Facilities',
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeIndex, visibleItems.length]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Campus Visuals · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Campus & Academic Gallery
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Browse visual previews across campus grounds, lecture halls, library commons,
            laboratories, and student spaces.
          </p>
        </div>
      </section>

      <section className="bg-[#FBF4DF]/60 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
          <p>
            <strong>Illustrative Gallery Notice:</strong> The images presented below are
            high-resolution illustrative academic visuals and are <strong>not</strong> represented as
            actual photographs of {INSTITUTION.name}. Official campus photographs can replace these
            slots directly.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
          >
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.05}>
                <figure className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-lg transition-all">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
                    aria-label={`Open ${item.title} in gallery viewer`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                    <div className="absolute inset-0 bg-[#061325]/0 group-hover:bg-[#061325]/35 transition-colors flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                        <Expand className="h-3.5 w-3.5 text-[#9A7414]" />
                        <span>View Visual</span>
                      </span>
                    </div>
                  </button>
                  <figcaption className="p-5">
                    <div className="text-xs font-medium text-[#9A7414]">
                      {item.category} · Illustrative Visual
                    </div>
                    <h2 className="mt-1 font-serif text-lg font-bold text-[#0B1F3A]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                  </figcaption>
                </figure>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Viewer Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061325]/90 backdrop-blur-sm p-4"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.96}}
              transition={{duration: 0.22, ease: EASE_CURVE}}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl bg-[#0B1F3A] border border-white/15 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
                <div>
                  <div className="text-xs text-[#DFBA4C]">
                    {activeItem.category} · Illustrative Preview ({activeIndex + 1} /{' '}
                    {visibleItems.length})
                  </div>
                  <h3 className="font-serif text-lg font-bold">{activeItem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close gallery viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative bg-[#061325] aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-contain"
                  fallbackTitle={activeItem.title}
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#061325]/80 text-white border border-white/20 hover:bg-[#0B1F3A] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visibleItems.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#061325]/80 text-white border border-white/20 hover:bg-[#0B1F3A] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 text-xs sm:text-sm text-slate-300 bg-[#0B1F3A]">
                {activeItem.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
