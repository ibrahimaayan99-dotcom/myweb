import React from 'react';
import {ArrowRight, Compass, Eye, MapPin, Phone, Target} from 'lucide-react';
import {IMAGES, INSTITUTION} from '../data/universityData';
import type {PageId} from '../types/university';
import {RevealBlock, SafeImage} from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PHILOSOPHY_PRINCIPLES = [
  {
    number: '01',
    title: 'Intellectual Inquiry',
    body: 'Encouraging students to ask disciplined questions, verify evidence carefully, and engage thoughtfully with foundational texts and modern research methods.',
  },
  {
    number: '02',
    title: 'Ethical Leadership',
    body: 'Grounding academic and technical competence in integrity, civic responsibility, and mutual respect within the university community.',
  },
  {
    number: '03',
    title: 'Practical Scholarship',
    body: 'Bridging classroom theory with structured laboratory practice, seminar presentations, and real-world problem solving.',
  },
  {
    number: '04',
    title: 'Community Engagement',
    body: 'Serving students and families across Islamabad and surrounding areas with approachable advising and constructive regional engagement.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            About Us · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            University Introduction & Institutional Vision
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Learn about the educational philosophy, mission, and campus setting of Isra University,
            Islamabad Campus in Farash Town Phase I, Islamabad.
          </p>
        </div>
      </section>

      {/* University & Campus Introduction */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <RevealBlock className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Institutional Overview
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
                Serving Higher Education in Islamabad
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {INSTITUTION.name} provides an organized, student-centered academic setting located
                at <span className="font-medium text-slate-900">{INSTITUTION.address}</span>. Our
                campus brings together dedicated classrooms, laboratory instruction spaces, and a
                supportive administrative desk focused on clear academic communication.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                This portal presents verified campus contact and location details alongside
                editable institutional frameworks. Official historical records, statutory
                accreditation listings, and leadership biographies can be published directly by
                authorized university administrators.
              </p>

              <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#9A7414] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#0B1F3A]">Campus Address</div>
                    <div className="text-slate-600 text-xs mt-0.5">{INSTITUTION.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#9A7414] shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-[#0B1F3A]">Official Telephone</div>
                    <a
                      href={INSTITUTION.phoneHref}
                      className="font-mono text-xs text-[#0B1F3A] underline mt-0.5 inline-block"
                    >
                      {INSTITUTION.phone}
                    </a>
                  </div>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 min-h-[320px]">
                <SafeImage
                  src={IMAGES.heroCampus}
                  alt="Illustrative architectural campus exterior at golden hour"
                  className="h-full w-full object-cover"
                  fallbackTitle={INSTITUTION.name}
                />
              </div>
              <p className="mt-2.5 text-xs text-slate-500 italic">
                Illustrative architectural visual — official campus photography may be uploaded by
                campus administration.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#FBF9F5] border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RevealBlock>
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#0B1F3A]">Our Vision</h3>
                <p className="mt-3 text-base text-slate-700 leading-relaxed">
                  To cultivate a disciplined, welcoming academic campus in Islamabad recognized for
                  thoughtful scholarship, student mentorship, and meaningful contribution to
                  regional society and professional fields.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#0B1F3A]">Our Mission</h3>
                <p className="mt-3 text-base text-slate-700 leading-relaxed">
                  To deliver structured academic instruction, accessible learning facilities, and
                  principled guidance that equip learners with intellectual rigor, practical
                  competence, and lifelong ethical commitment.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              Educational Philosophy
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Four Guiding Commitments of Teaching & Learning
            </h2>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
              <RevealBlock key={item.number} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 p-7 hover:border-[#C59B27]/50 transition-colors">
                  <span className="font-mono text-xs font-semibold text-[#9A7414] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock className="mt-12 rounded-2xl bg-[#FBF9F5] border border-slate-200 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Compass className="h-6 w-6 text-[#9A7414] shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  Campus Introduction & Guided Tours
                </h3>
                <p className="mt-1 text-sm text-slate-600 max-w-2xl">
                  Prospective students and parents are welcome to contact our Farash Town campus
                  office to arrange an informational visit.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors shrink-0 cursor-pointer"
            >
              <span>Visit & Contact Info</span>
              <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
            </button>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
