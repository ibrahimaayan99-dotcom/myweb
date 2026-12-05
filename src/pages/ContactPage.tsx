import React, {useState} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {INSTITUTION} from '../data/universityData';
import {CampusMap} from '../components/CampusMap';
import {RevealBlock} from '../components/MotionPrimitives';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Campus Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'address' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim()) {
      next.subject = 'Please select or enter a subject.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSent(true);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 lg:py-20 border-b border-[#C59B27]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#DFBA4C]">
            Contact & Directions · {INSTITUTION.campusLabel}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-white max-w-3xl">
            Contact {INSTITUTION.name}
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed">
            Reach our campus reception and admissions desk by telephone, locate us on Google Maps,
            or prepare a direct inquiry below.
          </p>
        </div>
      </section>

      {/* Official Contact Cards */}
      <section className="py-14 bg-[#FBF9F5] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Address Card */}
            <RevealBlock>
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-bold text-[#0B1F3A]">
                    Campus Address
                  </h2>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {INSTITUTION.name}
                    <br />
                    {INSTITUTION.address}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void handleCopy(INSTITUTION.address, 'address')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#9A7414] cursor-pointer"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                  <a
                    href={INSTITUTION.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7414] hover:underline"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </RevealBlock>

            {/* Phone Click-to-Call Card */}
            <RevealBlock delay={0.06}>
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-bold text-[#0B1F3A]">
                    Official Telephone
                  </h2>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#0B1F3A] tabular-nums">
                    {INSTITUTION.phone}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Direct campus reception & admissions guidance desk.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <a
                    href={INSTITUTION.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DFBA4C]" />
                    <span>Click to Call</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopy(INSTITUTION.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0B1F3A] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </RevealBlock>

            {/* Campus Hours Card */}
            <RevealBlock delay={0.12}>
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F3A] text-[#DFBA4C]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-bold text-[#0B1F3A]">
                    Campus Inquiry Hours
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {INSTITUTION.officeHours}
                  </p>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    Visitors are encouraged to call {INSTITUTION.phone} ahead of visiting on
                    public holidays or weekend examination days.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-[#9A7414]">
                  Farash Town Phase I, Islamabad
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Location Map + Contact Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Interactive Google Maps Location Section */}
          <div className="lg:col-span-6 space-y-5">
            <RevealBlock>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7414]">
                Campus Location
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Find Us in Farash Town Phase I
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Explore our campus location on the interactive map below or launch turn-by-turn
                directions directly in Google Maps.
              </p>

              <div className="mt-5">
                <CampusMap />
              </div>

              <div className="mt-4 rounded-xl bg-[#FBF9F5] border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-slate-700">
                  <div className="font-semibold text-[#0B1F3A]">{INSTITUTION.name}</div>
                  <div className="mt-0.5">{INSTITUTION.address}</div>
                </div>
                <a
                  href={INSTITUTION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] transition-colors shrink-0 self-start sm:self-auto"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#DFBA4C]" />
                </a>
              </div>
            </RevealBlock>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-6">
            <RevealBlock delay={0.08}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Send a Campus Message
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Have a question about programs, campus visits, or administrative offices?
                </p>

                {sent ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-serif text-xl font-bold">Message Recorded Locally</h3>
                        <p className="mt-2 text-sm text-emerald-900 leading-relaxed">
                          Thank you, <strong>{name}</strong>. Your message regarding{' '}
                          <strong>{subject}</strong> has been validated. Because this website runs
                          as a client-side portal without a live mail server, please call{' '}
                          <a href={INSTITUTION.phoneHref} className="font-mono font-bold underline">
                            {INSTITUTION.phone}
                          </a>{' '}
                          for immediate campus desk assistance.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSent(false);
                            setName('');
                            setEmail('');
                            setPhone('');
                            setMessage('');
                          }}
                          className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E53] cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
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
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g., 0300-0000000"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Inquiry Subject *
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                      >
                        <option value="General Campus Inquiry">General Campus Inquiry</option>
                        <option value="Admissions & Eligibility Question">
                          Admissions & Eligibility Question
                        </option>
                        <option value="Campus Visit Request">Campus Visit Request</option>
                        <option value="Academic Department Information">
                          Academic Department Information
                        </option>
                      </select>
                      {errors.subject && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#0B1F3A] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your question or inquiry details..."
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1F3A] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-rose-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#132E53] transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4 text-[#DFBA4C]" />
                      <span>Send Inquiry</span>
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
