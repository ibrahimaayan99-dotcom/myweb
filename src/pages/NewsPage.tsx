import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Calendar, Info, MapPin, X} from 'lucide-react';
import {IMAGES, INSTITUTION, SAMPLE_NEWS_EVENTS} from '../data/universityData';
import type {NewsEventItem} from '../types/university';
import {EASE_CURVE, RevealBlock, SafeImage} from '../components/MotionPrimitives';

type NewsCategory = 'All' | NewsEventItem['category'];

const CATEGORIES: NewsCategory[] = [
  'All',
  'Admissions Notices',
  'Campus Events',
  'Seminars',
  'Announcements',
];

export function NewsPage() {
  const [category, setCategory] = useState<NewsCategory>('All');
  const [selectedNews, setSelectedNews] = useState<NewsEventItem | null>(null);

  const items = useMemo(() => {
    if (category === 'All') return SAMPLE_NEWS_EVENTS;
    return SAMPLE_NEWS_EVENTS.filter((n) => n.category === category);
  }, [category]);

  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Bulletins & Calendar · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            News, Notices & Campus Events
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Stay updated with campus announcements, seminar highlights, and admissions guidance
            notices.
          </p>
        </div>
      </section>

      <section className="bg-[#FBF4DF]/60 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
          <p>
            <strong>Sample Campus Bulletins:</strong> Notices below are clearly marked editable
            sample items. For verified upcoming event dates or admissions schedules, contact{' '}
            <a href={INSTITUTION.phoneHref} className="font-mono font-semibold underline">
              {INSTITUTION.phone}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter news and events"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat
                    ? 'bg-[#0B1F3A] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Auditorium Showcase */}
          <RevealBlock className="mt-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-slate-200 bg-[#FBF9F5] items-stretch">
              <div className="lg:col-span-5 min-h-[240px]">
                <SafeImage
                  src={IMAGES.auditorium}
                  alt="Illustrative university auditorium and conference venue"
                  className="h-full w-full object-cover"
                  fallbackTitle="Campus Auditorium"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs text-[#9A7414] font-semibold">
                  <span>{SAMPLE_NEWS_EVENTS[0].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{SAMPLE_NEWS_EVENTS[0].dateLabel}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  {SAMPLE_NEWS_EVENTS[0].title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {SAMPLE_NEWS_EVENTS[0].summary}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-slate-600">
                  <MapPin className="h-4 w-4 text-[#9A7414]" />
                  <span>{SAMPLE_NEWS_EVENTS[0].venue}</span>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(SAMPLE_NEWS_EVENTS[0])}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                  >
                    <span>Read Full Bulletin</span>
                    <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
                  </button>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Archive Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.05}>
                <article className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-[#9A7414]" />
                      <span className="font-semibold text-[#9A7414]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dateLabel}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-bold text-[#0B1F3A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 truncate max-w-[180px]">
                      {item.venue}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedNews(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#9A7414] transition-colors shrink-0 cursor-pointer"
                    >
                      <span>Read Notice</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Detail Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061325]/70 backdrop-blur-xs p-4"
            onClick={() => setSelectedNews(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-modal-title"
          >
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 10}}
              transition={{duration: 0.22, ease: EASE_CURVE}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              <div className="bg-[#0B1F3A] text-white px-6 py-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#DFBA4C]">
                    {selectedNews.category} · {selectedNews.dateLabel}
                  </p>
                  <h3 id="news-modal-title" className="font-serif text-xl font-bold mt-1">
                    {selectedNews.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  aria-label="Close bulletin"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <MapPin className="h-4 w-4 text-[#9A7414] shrink-0" />
                  <span>{selectedNews.venue}</span>
                </div>
                {selectedNews.body.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {para}
                  </p>
                ))}
                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] cursor-pointer"
                  >
                    Close Bulletin
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
