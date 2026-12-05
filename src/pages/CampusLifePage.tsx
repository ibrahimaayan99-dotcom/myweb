import React from 'react';
import {ArrowRight, BookOpen, Compass, HeartHandshake, Sparkles, Users} from 'lucide-react';
import {IMAGES, INSTITUTION} from '../data/universityData';
import type {PageId} from '../types/university';
import {RevealBlock, SafeImage} from '../components/MotionPrimitives';

interface CampusLifePageProps {
  onNavigate: (page: PageId) => void;
}

const STUDENT_SOCIETIES = [
  {
    name: 'Computing & Innovation Society (Sample)',
    focus: 'Peer coding workshops, problem-solving clinics, and technical project showcases.',
    icon: Sparkles,
  },
  {
    name: 'Literary & Debating Forum (Sample)',
    focus: 'Academic writing circles, parliamentary debate sessions, and seminar moderation.',
    icon: BookOpen,
  },
  {
    name: 'Community Outreach & Welfare Circle (Sample)',
    focus: 'Student-led civic awareness, peer mentorship, and campus orientation volunteering.',
    icon: HeartHandshake,
  },
  {
    name: 'Sports & Recreation Club (Sample)',
    focus: 'Seasonal inter-departmental tournaments, wellness breaks, and team athletics.',
    icon: Users,
  },
];

const SUPPORT_SERVICES = [
  {
    index: '01',
    title: 'Academic Advising & Faculty Hours',
    description:
      'Scheduled consultation slots allow students to review course progress, project planning, and study strategies directly with instructors.',
  },
  {
    index: '02',
    title: 'New Student Orientation',
    description:
      'Guided onboarding covers library navigation, laboratory safety, semester registration workflow, and campus code of conduct.',
  },
  {
    index: '03',
    title: 'Career & Graduate Readiness',
    description:
      'Resume workshops, interview preparation clinics, and academic seminar series designed to support post-graduation transitions.',
  },
  {
    index: '04',
    title: 'Student Affairs & Help Desk',
    description:
      'Accessible administrative support at the Farash Town Phase I campus for documentation, scheduling inquiries, and student welfare.',
  },
];

export function CampusLifePage({onNavigate}: CampusLifePageProps) {
  return (
    <div className="bg-white">
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Campus Life · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Student Community, Societies & Campus Rhythm
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Life at {INSTITUTION.name} balances focused classroom learning with peer collaboration,
            student societies, and approachable advising.
          </p>
        </div>
      </section>

      {/* Feature Intro Split */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <RevealBlock className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-slate-200 min-h-[300px]">
              <SafeImage
                src={IMAGES.courtyard}
                alt="Illustrative university courtyard showing students walking and conversing"
                className="h-full w-full object-cover"
                fallbackTitle="Student Campus Life"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500 italic">
              Illustrative student courtyard visual — representative of campus peer collaboration.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              A Balanced Academic Culture
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Learning Beyond the Lecture Hall
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              University study thrives when structured instruction meets welcoming shared spaces.
              Between lectures and laboratory sessions, students gather in quiet library zones,
              courtyard walkways, and seminar rooms to prepare group assignments and exchange ideas.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              Co-curricular societies and advising support below illustrate sample student life
              programming that campus clubs organize across the academic year.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('facilities')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
              >
                <span>Explore Facilities</span>
                <ArrowRight className="h-4 w-4 text-[#DFBA4C]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>View Campus Gallery</span>
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Student Societies */}
      <section className="py-16 lg:py-20 bg-[#FBF9F5] border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              Co-Curricular Activities · Editable Sample Clubs
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Student Societies & Forums
            </h2>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDENT_SOCIETIES.map((club, idx) => {
              const Icon = club.icon;
              return (
                <RevealBlock key={club.name} delay={idx * 0.06}>
                  <div className="h-full rounded-2xl bg-white border border-slate-200 p-7 flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#0B1F3A]">{club.name}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{club.focus}</p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Support Services */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              Student Support
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Guidance & Support Services
            </h2>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUPPORT_SERVICES.map((svc, idx) => (
              <RevealBlock key={svc.index} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-slate-200 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#9A7414] tabular-nums">
                      {svc.index}
                    </span>
                    <Compass className="h-4 w-4 text-slate-400" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-bold text-[#0B1F3A]">{svc.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{svc.description}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
