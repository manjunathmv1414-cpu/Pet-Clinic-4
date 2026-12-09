import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, FAQS } from '../data/clinicData';
import { AppLink, useRouter } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { AppointmentForm } from '../components/AppointmentForm';
import { PetLineIllustration, SculptedPawGraphic } from '../components/BrandVisuals';

/* ============================================================================
   BOOK AN APPOINTMENT PAGE
============================================================================ */
export function BookAppointmentPage() {
  const { bookingPrefill } = useRouter();

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Book an Appointment' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-sm font-semibold text-[#00A676]">Appointment Request</p>
                <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.03em]">
                  Book a Calm, Unhurried{' '}
                  <span className="italic font-semibold text-[#00A676]">Veterinary Visit.</span>
                </h1>
                <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
                  Submit your preferred date and pet details below. Our client care desk confirms
                  every booking personally and lets you know if any pre-visit preparation applies.
                </p>
              </div>

              {/* What to bring checklist */}
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-7">
                <h2 className="font-display text-lg font-bold text-[#0A1128]">
                  Helpful to Bring Along
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#2A3452]">
                  {[
                    'Previous vaccination certificates or recent laboratory results',
                    'Names or photos of current foods, preventives, and supplements',
                    'A secure lead for dogs, or a towel-covered carrier for cats',
                    'Any comfort notes if your pet feels shy around new people or animals',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#00A676] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct urgent notice */}
              <div className="rounded-3xl bg-[#F4442E] text-[#FAF5E8] p-7">
                <p className="text-xs font-semibold text-[#FFBF69]">Need Same-Day Urgent Care?</p>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF5E8]/95">
                  Please call our desk directly instead of using the online request form so we can
                  triage your pet immediately during clinic hours.
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FFBF69]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm prefill={bookingPrefill} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   CONTACT US PAGE
============================================================================ */
export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your question.');
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#00A676]">Get in Touch</p>
            <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
              Warm, Responsive Help{' '}
              <span className="italic font-semibold text-[#00A676]">Whenever You Need Us.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#2A3452] leading-relaxed">
              Reach our reception and clinical care team by phone, WhatsApp, email, or visit us at
              our Brookside Quarter studio.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Channels & Hours */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-7 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A676]/12 text-[#00A676] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#505B78]">Telephone &amp; Same-Day Triage</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="font-display text-lg font-bold text-[#0A1128] hover:text-[#00A676] transition-colors tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A676]/12 text-[#00A676] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#505B78]">WhatsApp Client Care</p>
                    <a
                      href={CLINIC_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-base font-bold text-[#0A1128] hover:text-[#00A676] transition-colors"
                    >
                      Start a WhatsApp Conversation
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A676]/12 text-[#00A676] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#505B78]">Email &amp; Medical Records</p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="font-display text-base font-bold text-[#0A1128] hover:text-[#00A676] transition-colors"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5 border-t border-[#0A1128]/10">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFBF69]/35 text-[#0A1128] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#505B78]">Clinic Address &amp; Parking</p>
                    <p className="font-semibold text-sm text-[#0A1128] mt-0.5">
                      {CLINIC_INFO.addressLine1}
                      <br />
                      {CLINIC_INFO.addressLine2}
                    </p>
                    <p className="text-xs text-[#505B78] mt-2 leading-relaxed">
                      Step-free ground-floor entrance with dedicated client parking bays immediately
                      outside the west garden door.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#0A1128] text-[#FAF5E8] p-7 sm:p-8">
                <div className="flex items-center gap-2 text-[#FFBF69] mb-4">
                  <Clock className="w-4 h-4" />
                  <h2 className="font-display text-sm font-semibold">Operating Hours</h2>
                </div>
                <dl className="space-y-2.5 text-sm">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between gap-4">
                      <dt className="text-[#FAF5E8]/70">{row.days}</dt>
                      <dd className="font-semibold tabular-nums text-right">{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 pt-5 border-t border-[#FAF5E8]/12 text-xs text-[#FAF5E8]/75 leading-relaxed">
                  After-hours emergency referral: {CLINIC_INFO.afterHoursPartner.name} (
                  <a
                    href={CLINIC_INFO.afterHoursPartner.phoneHref}
                    className="text-[#FFBF69] underline tabular-nums"
                  >
                    {CLINIC_INFO.afterHoursPartner.phoneDisplay}
                  </a>
                  ) — {CLINIC_INFO.afterHoursPartner.distance}.
                </p>
              </div>
            </div>

            {/* General Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-7 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-[#0A1128]">
                  Send a General Enquiry
                </h2>
                <p className="mt-2 text-sm text-[#505B78]">
                  Looking to transfer records, request a quote estimate, or ask about a specific
                  service? Write to us below, or{' '}
                  <AppLink to="/book" className="text-[#00A676] font-semibold hover:underline">
                    book an appointment directly
                  </AppLink>
                  .
                </p>

                {sent ? (
                  <div className="mt-8 rounded-2xl bg-[#FAF5E8] border border-[#00A676]/30 p-7" role="status">
                    <CheckCircle2 className="w-7 h-7 text-[#00A676] mb-3" />
                    <h3 className="font-display text-xl font-bold text-[#0A1128]">Message Received</h3>
                    <p className="mt-2 text-sm text-[#2A3452] leading-relaxed">
                      Thank you, {name}. Our client care team will reply to {email} within one
                      business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-5 px-5 py-2.5 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleEnquiry} noValidate className="mt-7 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                          Your Name <span className="text-[#F4442E]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl bg-[#FAF5E8]/60 border border-[#0A1128]/15 px-4 py-3 text-sm focus:bg-[#FFFDF8] focus:border-[#00A676] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
                          Email Address <span className="text-[#F4442E]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl bg-[#FAF5E8]/60 border border-[#0A1128]/15 px-4 py-3 text-sm focus:bg-[#FFFDF8] focus:border-[#00A676] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-sm font-medium mb-1.5">
                        Enquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl bg-[#FAF5E8]/60 border border-[#0A1128]/15 px-4 py-3 text-sm focus:bg-[#FFFDF8] focus:border-[#00A676] focus:outline-none"
                      >
                        <option>General Question</option>
                        <option>Transferring Pet Medical Records</option>
                        <option>Dental or Surgery Estimate</option>
                        <option>New Client Registration</option>
                        <option>Clinic Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                        Your Message <span className="text-[#F4442E]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can our team help you and your pet?"
                        className="w-full rounded-xl bg-[#FAF5E8]/60 border border-[#0A1128]/15 px-4 py-3 text-sm focus:bg-[#FFFDF8] focus:border-[#00A676] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-[#F4442E] flex items-center gap-1.5" role="alert">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   FAQ PAGE
============================================================================ */
const FAQ_CATEGORIES = [
  'All Questions',
  'First Visits',
  'Preventive Care',
  'Diagnostics & Surgery',
  'Appointments & Urgent Care',
] as const;

export function FaqPage() {
  const [selectedCat, setSelectedCat] = useState<(typeof FAQ_CATEGORIES)[number]>('All Questions');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const visibleFaqs = FAQS.filter(
    (f) => selectedCat === 'All Questions' || f.category === selectedCat
  );

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Frequently Asked Questions' }]} />

          <p className="text-sm font-semibold text-[#00A676]">Pet Parent Answers</p>
          <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.03em]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#2A3452] max-w-2xl leading-relaxed">
            Clear answers on first visits, calm handling, diagnostics turnaround, anaesthetic
            safety, and urgent care availability.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F1E9D6] w-fit">
            {FAQ_CATEGORIES.map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'bg-[#0A1128] text-[#FAF5E8]' : 'text-[#2A3452] hover:text-[#0A1128]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="mt-10 divide-y divide-[#0A1128]/12 border-y border-[#0A1128]/12">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-6 py-1 cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-semibold text-[#00A676]">{faq.category}</span>
                      <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#0A1128]">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0A1128] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00A676]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm sm:text-base text-[#2A3452] leading-relaxed max-w-[68ch]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">Still have a question?</h2>
              <p className="mt-1 text-sm text-[#505B78]">
                Our veterinary reception desk is happy to help by phone or message.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <AppLink
                to="/contact"
                className="px-5 py-3 rounded-full border border-[#0A1128]/20 text-sm font-semibold text-[#0A1128] hover:border-[#0A1128] transition-colors whitespace-nowrap"
              >
                Contact Us
              </AppLink>
              <AppLink
                to="/book"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book an Appointment</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PRIVACY POLICY PAGE
============================================================================ */
export function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />

          <p className="text-xs font-semibold text-[#00A676]">Effective November 2026</p>
          <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
            Oakwood Veterinary Studio respects the confidentiality of every pet parent and every
            patient medical record entrusted to our clinic.
          </p>

          <div className="mt-10 space-y-8 text-sm sm:text-base text-[#2A3452] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">1. Information We Collect</h2>
              <p className="mt-2.5">
                When you submit an appointment request or enquiry, we collect your name, phone
                number, email address, and details about your pet (name, species, requested service,
                and clinical notes you choose to share).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">2. How We Use Your Information</h2>
              <p className="mt-2.5">
                Your contact and pet information is used solely to coordinate veterinary
                appointments, deliver laboratory and treatment updates, send preventive vaccination
                reminders if requested, and coordinate referrals with emergency or specialist
                hospitals when authorised by you. We never sell or rent client contact lists.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">3. Medical Record Access &amp; Consent</h2>
              <p className="mt-2.5">
                You may request copies of your pet’s clinical records, vaccination certificates, or
                radiographs at any time by emailing{' '}
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-[#00A676] underline">
                  {CLINIC_INFO.email}
                </a>
                . Photographs or client testimonials are published only with explicit written owner
                permission.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">4. Data Security &amp; Retention</h2>
              <p className="mt-2.5">
                Veterinary medical records are retained in accordance with state veterinary board
                record-keeping standards and protected with role-based staff access controls.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   TERMS & CONDITIONS PAGE
============================================================================ */
export function TermsPage() {
  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-20 lg:pt-14 lg:pb-28">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]} />

          <p className="text-xs font-semibold text-[#00A676]">Last Updated November 2026</p>
          <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
            These terms outline how our website, appointment requests, educational guides, and
            clinical care policies operate at Oakwood Veterinary Studio.
          </p>

          <div className="mt-10 space-y-8 text-sm sm:text-base text-[#2A3452] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">1. Educational Content Disclaimer</h2>
              <p className="mt-2.5">
                Articles published in our Pet Health Knowledge Hub provide general educational
                guidance reviewed by our veterinarians. Online content does not establish a
                veterinarian-client-patient relationship and cannot replace an in-person physical
                examination.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">2. Appointment Scheduling &amp; Rescheduling</h2>
              <p className="mt-2.5">
                Online appointment requests are confirmed by phone or email by our client care team.
                We kindly ask for at least 12 hours’ notice if you need to reschedule so another pet
                in need of timely care can use that consultation window.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">3. Transparent Estimates &amp; Payment</h2>
              <p className="mt-2.5">
                Written treatment plans and cost estimates are presented for your approval before
                diagnostics, dental care, or surgery proceed. Payment is due at the conclusion of
                each visit; we gladly provide itemised receipts for pet insurance reimbursement.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#0A1128]">4. Operating Hours &amp; Emergency Referral</h2>
              <p className="mt-2.5">
                Oakwood Veterinary Studio provides daytime same-day urgent care during posted
                operating hours only. For after-hours or life-threatening emergencies, clients should
                proceed directly to a 24-hour emergency veterinary hospital.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   404 ERROR PAGE
============================================================================ */
export function NotFoundPage() {
  return (
    <div className="bg-[#FAF5E8] text-[#0A1128] py-20 lg:py-28">
      <div className="max-w-[760px] mx-auto px-5 sm:px-8 text-center">
        <div className="inline-flex items-center justify-center gap-4 mb-6">
          <PetLineIllustration variant="dog" className="w-16 h-16" />
          <SculptedPawGraphic className="w-16 h-16" />
          <PetLineIllustration variant="cat" className="w-16 h-16" />
        </div>

        <p className="font-display text-sm font-bold text-[#00A676] tabular-nums">Error 404</p>
        <h1 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[#0A1128]">
          Looks Like This Pawprint Wandered Off.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#2A3452] leading-relaxed max-w-xl mx-auto">
          The page you are looking for may have moved or no longer exists. Let’s guide you right
          back to the care you need.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
          <AppLink
            to="/services"
            className="px-6 py-3.5 rounded-full border border-[#0A1128]/20 hover:border-[#0A1128] text-[#0A1128] text-sm font-semibold transition-colors"
          >
            Explore Services
          </AppLink>
          <AppLink
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Book an Appointment</span>
          </AppLink>
        </div>
      </div>
    </div>
  );
}
