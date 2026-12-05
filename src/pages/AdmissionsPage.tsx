import React, {useEffect, useState} from 'react';
import {AlertCircle, Calendar, CheckCircle2, FileText, Info, Phone} from 'lucide-react';
import {INSTITUTION, SAMPLE_PROGRAMS} from '../data/universityData';
import {RevealBlock} from '../components/MotionPrimitives';

interface AdmissionsPageProps {
  preselectedProgram?: string;
}

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Explore Programs & Eligibility',
    detail:
      'Review sample academic tracks and verify official entry requirements directly with the Islamabad Campus Admissions Office.',
  },
  {
    step: '02',
    title: 'Prepare Academic Credentials',
    detail:
      'Compile attested copies of academic transcripts, certificates, CNIC / B-Form, and passport-sized photographs.',
  },
  {
    step: '03',
    title: 'Submit Campus Inquiry or Visit Desk',
    detail:
      'Send an inquiry below for guidance or visit Phase I Rd, Farash Town Phase I, Islamabad in person.',
  },
  {
    step: '04',
    title: 'Assessment & Advising Interview',
    detail:
      'Complete any required departmental entry evaluation or academic counseling session scheduled by the Admissions Office.',
  },
  {
    step: '05',
    title: 'Official Enrollment Confirmation',
    detail:
      'Finalize official registration and fee challan processing directly at the campus office upon formal offer confirmation.',
  },
];

const ELIGIBILITY_GUIDELINES = [
  {
    track: 'Undergraduate Programs (Sample)',
    requirement:
      'Intermediate (HSSC) / A-Levels / DAE or equivalent qualification meeting minimum institutional percentage criteria.',
    notes: 'Subject prerequisites may apply for computing or technical tracks.',
  },
  {
    track: 'Graduate Programs (Sample)',
    requirement:
      '16-year Bachelor degree or equivalent from a recognized institution meeting minimum CGPA/marks thresholds.',
    notes: 'Departmental assessment or interview may be required.',
  },
  {
    track: 'Diploma / Certificate Tracks (Sample)',
    requirement:
      'Matriculation or Intermediate qualification depending on certificate level and departmental focus.',
    notes: 'Verify current schedule with the Admissions Desk.',
  },
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
  qualification?: string;
}

export function AdmissionsPage({preselectedProgram = ''}: AdmissionsPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState(preselectedProgram || SAMPLE_PROGRAMS[0].title);
  const [qualification, setQualification] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setProgram(preselectedProgram);
    }
  }, [preselectedProgram]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 3) {
      next.fullName = 'Please enter your full name (at least 3 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!program.trim()) {
      next.program = 'Please select a program of interest.';
    }
    if (!qualification.trim()) {
      next.qualification = 'Please enter your latest academic qualification.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const code = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Admissions · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Admissions Guidance, Process & Inquiry
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Review the application workflow, general eligibility guidelines, and submit an
            admissions inquiry or call our campus desk directly.
          </p>
        </div>
      </section>

      {/* Important Announcements Strip */}
      <section className="bg-[#FBF4DF]/70 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#0B1F3A]">
          <div className="flex items-start gap-2.5">
            <Calendar className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
            <span>
              <strong>Important Announcement (Sample):</strong> Prospective applicants are advised to
              confirm intake dates, merit schedules, and official fee details directly with the
              Islamabad Campus Admissions Office.
            </span>
          </div>
          <a
            href={INSTITUTION.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0B1F3A] underline shrink-0"
          >
            <Phone className="h-3.5 w-3.5 text-[#9A7414]" />
            <span>{INSTITUTION.phone}</span>
          </a>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
              Step-by-Step Guide
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#0B1F3A]">
              Admission Application Process
            </h2>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ADMISSION_STEPS.map((item, idx) => (
              <RevealBlock key={item.step} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#FBF9F5] p-6">
                  <span className="font-mono text-sm font-bold text-[#9A7414] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility Table & Inquiry Form */}
      <section className="py-16 lg:py-20 bg-[#FBF9F5] border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Eligibility & Direct Office Info */}
          <div className="lg:col-span-5 space-y-6">
            <RevealBlock>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Eligibility Overview
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                General Eligibility Guidelines
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sample criteria listed below serve as a structural reference. Official program
                requirements are confirmed by the Admissions Office.
              </p>

              <div className="mt-6 space-y-4">
                {ELIGIBILITY_GUIDELINES.map((item) => (
                  <div
                    key={item.track}
                    className="rounded-xl bg-white border border-slate-200 p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                      <FileText className="h-4 w-4 text-[#9A7414]" />
                      <span>{item.track}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      {item.requirement}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">{item.notes}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#0B1F3A] text-white p-6">
                <h3 className="font-serif text-lg font-bold text-white">
                  Direct Admissions Counseling
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Prefer speaking directly with an admissions coordinator? Call our Islamabad Campus
                  desk during office hours.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={INSTITUTION.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C59B27] px-4 py-2 text-xs font-semibold text-[#061325] hover:bg-[#DFBA4C] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {INSTITUTION.phone}</span>
                  </a>
                  <span className="text-xs text-slate-300">{INSTITUTION.officeHours}</span>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Right: Validated Admission Inquiry Form */}
          <div className="lg:col-span-7">
            <RevealBlock delay={0.08}>
              <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#0B1F3A]">
                  Admissions Inquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Request program guidance, eligibility clarification, or schedule a campus visit.
                </p>

                <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
                  <Info className="h-4 w-4 text-[#9A7414] shrink-0 mt-0.5" />
                  <span>
                    <strong>Important Notice:</strong> Submitting this inquiry records your request
                    locally for demonstration and callback preparation. It is{' '}
                    <strong>not</strong> an official university enrollment submission. Official
                    applications must be confirmed with the Islamabad Campus Admissions Office.
                  </span>
                </div>

                {submittedRef ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-serif text-xl font-bold">
                          Inquiry Summary Prepared
                        </h3>
                        <p className="mt-1 text-sm text-emerald-900">
                          Reference ID: <span className="font-mono font-semibold">{submittedRef}</span>
                        </p>
                        <p className="mt-2 text-sm text-emerald-800 leading-relaxed">
                          Thank you, <strong>{fullName}</strong>. Your inquiry regarding{' '}
                          <strong>{program}</strong> has been validated locally. To complete an
                          official admission request, please contact the Campus Admissions Desk at{' '}
                          <a href={INSTITUTION.phoneHref} className="font-mono font-bold underline">
                            {INSTITUTION.phone}
                          </a>{' '}
                          or visit {INSTITUTION.shortAddress}.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedRef(null);
                            setFullName('');
                            setEmail('');
                            setPhone('');
                            setQualification('');
                            setMessage('');
                          }}
                          className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] cursor-pointer"
                        >
                          Prepare Another Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="adm-name"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="adm-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g., Ayesha Khan"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="adm-phone"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="adm-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g., 0300-0000000"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="adm-email"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="adm-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="adm-qual"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Latest Qualification *
                        </label>
                        <input
                          id="adm-qual"
                          type="text"
                          value={qualification}
                          onChange={(e) => setQualification(e.target.value)}
                          placeholder="e.g., F.Sc / A-Levels / BS"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                        />
                        {errors.qualification && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.qualification}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-program"
                        className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Program of Interest (Sample List) *
                      </label>
                      <select
                        id="adm-program"
                        value={program}
                        onChange={(e) => setProgram(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                      >
                        {SAMPLE_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                        <option value="General Admissions Guidance">
                          General Admissions Guidance
                        </option>
                      </select>
                      {errors.program && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.program}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="adm-msg"
                        className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Questions or Preferred Visit Time
                      </label>
                      <textarea
                        id="adm-msg"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share any questions regarding eligibility, documents, or campus tour timing..."
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                    >
                      Submit Inquiry Request
                    </button>
                  </form>
                )}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
