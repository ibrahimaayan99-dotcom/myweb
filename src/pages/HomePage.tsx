import React, {useRef} from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  GraduationCap,
  MapPin,
  Phone,
  Quote,
  Users,
} from 'lucide-react';
import {
  CAMPUS_FACILITIES,
  CAMPUS_OVERVIEW_STATS,
  IMAGES,
  INSTITUTION,
  SAMPLE_NEWS_EVENTS,
  SAMPLE_PROGRAMS,
  SAMPLE_TESTIMONIALS,
} from '../data/universityData';
import type {AcademicProgram, PageId} from '../types/university';
import {AnimatedCounter, EASE_CURVE, RevealBlock, SafeImage} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgram: (program: AcademicProgram) => void;
}

const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Structured Academic Mentorship',
    description:
      'Small-group advising and accessible faculty office hours help students build strong analytical foundations across every term.',
    icon: GraduationCap,
  },
  {
    index: '02',
    title: 'Purpose-Built Learning Spaces',
    description:
      'Dedicated study commons, computing workstations, and acoustically balanced seminar theatres support focused study and collaboration.',
    icon: Building2,
  },
  {
    index: '03',
    title: 'Accessible Islamabad Campus',
    description:
      'Conveniently situated on Phase I Road in Farash Town, Islamabad, offering direct regional connectivity and campus inquiry support.',
    icon: Compass,
  },
  {
    index: '04',
    title: 'Guided Admissions & Student Care',
    description:
      'Transparent counseling for prospective students and families, reachable directly through our Islamabad Campus office at 051-8439901.',
    icon: Users,
  },
];

export function HomePage({onNavigate, onSelectProgram}: HomePageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const featuredPrograms = SAMPLE_PROGRAMS.slice(0, 4);
  const featuredFacilities = CAMPUS_FACILITIES.slice(0, 4);
  const latestNews = SAMPLE_NEWS_EVENTS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. Hero Section with Parallax & Measured Scrim */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#061325] text-white min-h-[600px] lg:min-h-[680px] flex items-center"
      >
        <motion.div
          style={{y: heroImageY}}
          className="absolute inset-0 scale-105 pointer-events-none"
        >
          <SafeImage
            src={IMAGES.heroCampus}
            alt="Illustrative architectural view of a modern university campus at golden hour"
            className="h-full w-full object-cover object-center"
            fallbackTitle={INSTITUTION.name}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061325]/95 via-[#0B1F3A]/82 to-[#0B1F3A]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/85 via-transparent to-[#061325]/35" />
        </motion.div>

        {/* Subtle Floating Geometric Architectural Accents */}
        <motion.div
          aria-hidden="true"
          animate={{y: [0, -10, 0]}}
          transition={{duration: 8, repeat: Infinity, ease: 'easeInOut'}}
          className="hidden lg:block absolute right-12 top-16 h-64 w-64 rounded-full border border-[#DFBA4C]/20 pointer-events-none"
        />
        <motion.div
          aria-hidden="true"
          animate={{y: [0, 12, 0]}}
          transition={{duration: 10, repeat: Infinity, ease: 'easeInOut'}}
          className="hidden lg:block absolute right-24 bottom-12 h-40 w-40 rounded-full border border-white/10 pointer-events-none"
        />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: EASE_CURVE}}
              className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#DFBA4C]"
            >
              Farash Town Phase I · Islamabad, Pakistan
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.08, ease: EASE_CURVE}}
              className="mt-3 font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.12] tracking-tight text-white"
            >
              Welcome to Isra University, Islamabad Campus
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.16, ease: EASE_CURVE}}
              className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl"
            >
              Advancing disciplined scholarship, applied technical learning, and ethical
              leadership in the capital city. Discover academic pathways, campus facilities, and
              admissions guidance tailored for aspiring scholars.
            </motion.p>

            {/* Primary & Secondary CTA Buttons */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, delay: 0.24, ease: EASE_CURVE}}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onNavigate('academics')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C59B27] px-6 py-3 text-sm font-semibold text-[#061325] hover:bg-[#DFBA4C] transition-all hover:-translate-y-0.5 shadow-lg cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-100 transition-all hover:-translate-y-0.5 shadow-md cursor-pointer"
              >
                Apply Now
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center rounded-lg border border-white/35 bg-white/10 backdrop-blur-xs px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                Contact Us
              </button>
            </motion.div>

            {/* Verified Operational Strip */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.6, delay: 0.34}}
              className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-200"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#DFBA4C] shrink-0" />
                <span>{INSTITUTION.shortAddress}</span>
              </div>
              <a
                href={INSTITUTION.phoneHref}
                className="flex items-center gap-2 hover:text-[#DFBA4C] transition-colors font-mono tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#DFBA4C] shrink-0" />
                <span>{INSTITUTION.phone}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. University Introduction & Animated Statistics Band */}
      <section className="py-16 lg:py-24 bg-[#FBF9F5] border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <RevealBlock className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                University Introduction
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A] leading-tight">
                A Calm, Focused Academic Environment in Islamabad
              </h2>
              <p className="mt-4 text-base text-slate-700 leading-relaxed max-w-2xl">
                Isra University, Islamabad Campus serves students from Islamabad and surrounding
                regions from its campus at Phase I Road, Farash Town. Designed around clarity of
                instruction, direct faculty mentorship, and structured student support, the campus
                brings together lecture halls, laboratories, and quiet study spaces.
              </p>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                Whether you are exploring undergraduate foundations, graduate inquiry, or a campus
                tour with family, our admissions and academic advising desk provides clear,
                personal guidance.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                >
                  <span>About Our Campus</span>
                  <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('departments')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#9A7414] transition-colors cursor-pointer"
                >
                  <span>Browse Departments</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="h-64 sm:h-72 lg:h-full min-h-[280px] relative">
                  <SafeImage
                    src={IMAGES.courtyard}
                    alt="Illustrative university courtyard scene showing students walking together"
                    className="h-full w-full object-cover"
                    fallbackTitle="Campus Community Preview"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061325]/90 via-[#061325]/50 to-transparent p-5">
                    <p className="text-xs text-[#DFBA4C]">Illustrative Campus Visual</p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      Collaborative study spaces & academic advising
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Full-Width 4-Column Animated Counters Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAMPUS_OVERVIEW_STATS.map((stat, idx) => (
              <RevealBlock key={stat.label} delay={idx * 0.06}>
                <div className="h-full rounded-xl bg-white border border-slate-200 p-6 transition-shadow hover:shadow-md">
                  <div className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F3A] tabular-nums">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-[#0B1F3A]">{stat.label}</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{stat.detail}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Academic Programs (Editable Sample Content) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Featured Programs · Editable Sample Catalog
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
                Academic Pathways & Curriculum Templates
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Sample academic outlines displayed below are structured for quick review and can be
                updated with verified Islamabad Campus prospectus details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All Programs</span>
              <ArrowRight className="h-4 w-4 text-[#9A7414]" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPrograms.map((program, idx) => (
              <RevealBlock key={program.id} delay={idx * 0.06}>
                <article className="group h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#C59B27]/50">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#9A7414]">{program.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{program.departmentName}</span>
                      <span aria-hidden="true">·</span>
                      <span>Editable Sample</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-bold text-[#0B1F3A] group-hover:text-[#1D4170] transition-colors">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {program.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs">
                      <div>
                        <dt className="text-slate-500 font-medium">Duration</dt>
                        <dd className="text-slate-900 font-semibold mt-0.5">{program.duration}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500 font-medium">Eligibility</dt>
                        <dd className="text-slate-900 font-semibold mt-0.5 line-clamp-2">
                          {program.eligibility}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {program.creditHours}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProgram(program)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#DFBA4C]" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Isra University Section */}
      <section className="py-16 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
              Institutional Pillars
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-white">
              Why Choose Isra University, Islamabad Campus
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Every aspect of campus planning centers on attentive academic instruction, reliable
              student services, and accessible campus infrastructure.
            </p>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealBlock key={pillar.index} delay={idx * 0.07}>
                  <div className="h-full rounded-2xl bg-[#132E53]/80 border border-white/10 p-6 transition-all duration-200 hover:border-[#DFBA4C]/50 hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#DFBA4C] tabular-nums">
                        {pillar.index}
                      </span>
                      <Icon className="h-5 w-5 text-[#DFBA4C]" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Campus Facilities Preview */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Campus Environment
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
                Learning Spaces & Campus Facilities
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Illustrative architectural previews representing study commons, computing labs,
                lecture halls, and seminar venues.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFacilities.map((facility, idx) => (
              <RevealBlock key={facility.id} delay={idx * 0.06}>
                <div className="group h-full flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={facility.image}
                      alt={facility.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackTitle={facility.name}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#9A7414] font-medium">{facility.captionNote}</p>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[#0B1F3A]">
                        {facility.name}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Latest News & Announcements */}
      <section className="py-16 lg:py-24 bg-[#FBF9F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Campus Bulletins · Sample Notices
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
                Latest News & Announcements
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-2 self-start md:self-auto text-sm font-semibold text-[#0B1F3A] hover:text-[#9A7414] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All News & Events</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {latestNews.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.07}>
                <article className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5 text-[#9A7414]" />
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dateLabel}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-bold text-[#0B1F3A] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#9A7414] transition-colors cursor-pointer"
                    >
                      <span>Read Bulletin</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Student Testimonials (Clearly Labeled Sample Perspectives) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              Student Voices · Editable Sample Profiles
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Student Perspectives on Campus Study
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Sample testimonial placeholders ready to be replaced with verified student reflections
              from the Islamabad Campus.
            </p>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((item, idx) => (
              <RevealBlock key={item.id} delay={idx * 0.08}>
                <figure className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FBF9F5] p-6">
                  <div>
                    <Quote className="h-6 w-6 text-[#C59B27]" />
                    <blockquote className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 pt-4 border-t border-slate-200/80">
                    <div className="text-sm font-bold text-[#0B1F3A]">{item.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{item.profileLabel}</div>
                    <div className="text-xs font-medium text-[#9A7414] mt-1">{item.focus}</div>
                  </figcaption>
                </figure>
              </RevealBlock>
            ))}
          </div>

          {/* Bottom Campus CTA Strip */}
          <RevealBlock className="mt-14">
            <div className="rounded-2xl bg-[#0B1F3A] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  Plan Your Visit to Isra University, Islamabad Campus
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300">
                  Speak with our Admissions & Campus Inquiry Desk at{' '}
                  <span className="font-mono text-[#DFBA4C]">{INSTITUTION.phone}</span> or visit us
                  at {INSTITUTION.address}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('admissions')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C59B27] px-5 py-3 text-sm font-semibold text-[#061325] hover:bg-[#DFBA4C] transition-colors cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Admissions Inquiry</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>Location & Contact</span>
                </button>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
