import React, { useEffect, useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { DOCTORS, SERVICES } from '../data/clinicData';
import { AppLink, BookingPrefill } from '../context/RouterContext';

interface AppointmentFormProps {
  prefill?: BookingPrefill;
  compact?: boolean;
}

interface FormState {
  parentName: string;
  phone: string;
  email: string;
  petType: string;
  petName: string;
  service: string;
  doctor: string;
  preferredDate: string;
  message: string;
  privacyAccepted: boolean;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  email?: string;
  petType?: string;
  petName?: string;
  service?: string;
  preferredDate?: string;
  privacyAccepted?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentForm({ prefill, compact = false }: AppointmentFormProps) {
  const todayIso = getTodayIso();

  const [form, setForm] = useState<FormState>({
    parentName: '',
    phone: '',
    email: '',
    petType: 'Dog',
    petName: '',
    service: prefill?.service || SERVICES[0].title,
    doctor: prefill?.doctor || 'No preference (First available)',
    preferredDate: '',
    message: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefill?.service || prefill?.doctor) {
      setForm((prev) => ({
        ...prev,
        service: prefill.service || prev.service,
        doctor: prefill.doctor || prev.doctor,
      }));
    }
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.parentName.trim() || form.parentName.trim().length < 2) {
      next.parentName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.petType) {
      next.petType = 'Please select your pet type.';
    }
    if (!form.petName.trim()) {
      next.petName = 'Please enter your pet’s name.';
    }
    if (!form.service) {
      next.service = 'Please choose the service you need.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select a preferred appointment date.';
    } else if (form.preferredDate < todayIso) {
      next.preferredDate = 'Please choose today or a future date.';
    }
    if (!form.privacyAccepted) {
      next.privacyAccepted = 'Please confirm our privacy notice to submit your request.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const randomCode = `OW-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(randomCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setForm({
      parentName: '',
      phone: '',
      email: '',
      petType: 'Dog',
      petName: '',
      service: SERVICES[0].title,
      doctor: 'No preference (First available)',
      preferredDate: '',
      message: '',
      privacyAccepted: false,
    });
  };

  if (submittedRef) {
    return (
      <div
        className="rounded-3xl bg-[#FFFDF8] border border-[#00A676]/30 p-7 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#00A676]/12 text-[#00A676] mb-5">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A1128]">
          Appointment Request Received
        </h3>
        <p className="mt-3 text-[#2A3452] leading-relaxed">
          Thank you, <span className="font-semibold text-[#0A1128]">{form.parentName}</span>. Our client care desk has
          logged your request for <span className="font-semibold text-[#0A1128]">{form.petName}</span> ({form.petType})
          and will confirm your exact time window by phone or email within 2 business hours.
        </p>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#0A1128]/10 text-sm">
          <div>
            <dt className="text-[#505B78]">Reference ID</dt>
            <dd className="font-semibold text-[#0A1128] tabular-nums mt-0.5">{submittedRef}</dd>
          </div>
          <div>
            <dt className="text-[#505B78]">Requested Service</dt>
            <dd className="font-semibold text-[#0A1128] mt-0.5">{form.service}</dd>
          </div>
          <div>
            <dt className="text-[#505B78]">Preferred Date</dt>
            <dd className="font-semibold text-[#0A1128] tabular-nums mt-0.5">{form.preferredDate}</dd>
          </div>
          <div>
            <dt className="text-[#505B78]">Veterinarian Preference</dt>
            <dd className="font-semibold text-[#0A1128] mt-0.5">{form.doctor}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors"
          >
            Book Another Visit
          </button>
          <span className="text-xs text-[#505B78] inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#00A676]" />
            For same-day urgent concerns, please call +1 (555) 238-4910 directly.
          </span>
        </div>
      </div>
    );
  }

  const fieldBase =
    'w-full rounded-xl bg-[#FAF5E8]/60 border px-4 py-3 text-sm text-[#0A1128] placeholder:text-[#505B78]/70 transition-colors focus:bg-[#FFFDF8] focus:border-[#00A676] focus:outline-none';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 ${compact ? 'p-6 sm:p-8' : 'p-7 sm:p-10'}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Pet parent name */}
        <div>
          <label htmlFor="booking-parent-name" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Pet Parent&apos;s Name <span className="text-[#F4442E]">*</span>
          </label>
          <input
            id="booking-parent-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Clara Bennett"
            value={form.parentName}
            onChange={(e) => {
              setForm((f) => ({ ...f, parentName: e.target.value }));
              if (errors.parentName) setErrors((err) => ({ ...err, parentName: undefined }));
            }}
            className={`${fieldBase} ${errors.parentName ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          />
          {errors.parentName && (
            <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.parentName}</span>
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="booking-phone" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Phone Number <span className="text-[#F4442E]">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) => {
              setForm((f) => ({ ...f, phone: e.target.value }));
              if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
            }}
            className={`${fieldBase} ${errors.phone ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="booking-email" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Email Address <span className="text-[#F4442E]">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            placeholder="clara@example.com"
            value={form.email}
            onChange={(e) => {
              setForm((f) => ({ ...f, email: e.target.value }));
              if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
            }}
            className={`${fieldBase} ${errors.email ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Pet Type */}
        <div>
          <label htmlFor="booking-pet-type" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Pet Type <span className="text-[#F4442E]">*</span>
          </label>
          <select
            id="booking-pet-type"
            value={form.petType}
            onChange={(e) => setForm((f) => ({ ...f, petType: e.target.value }))}
            className={`${fieldBase} ${errors.petType ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          >
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Puppy (under 1 year)">Puppy (under 1 year)</option>
            <option value="Kitten (under 1 year)">Kitten (under 1 year)</option>
            <option value="Small Mammal / Companion Pet">Small Mammal / Companion Pet</option>
          </select>
        </div>

        {/* Pet Name */}
        <div>
          <label htmlFor="booking-pet-name" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Pet&apos;s Name <span className="text-[#F4442E]">*</span>
          </label>
          <input
            id="booking-pet-name"
            type="text"
            placeholder="e.g. Barnaby"
            value={form.petName}
            onChange={(e) => {
              setForm((f) => ({ ...f, petName: e.target.value }));
              if (errors.petName) setErrors((err) => ({ ...err, petName: undefined }));
            }}
            className={`${fieldBase} ${errors.petName ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          />
          {errors.petName && (
            <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.petName}</span>
            </p>
          )}
        </div>

        {/* Required Service */}
        <div>
          <label htmlFor="booking-service" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Required Service <span className="text-[#F4442E]">*</span>
          </label>
          <select
            id="booking-service"
            value={form.service}
            onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
            className={`${fieldBase} ${errors.service ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          >
            {SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="booking-date" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Preferred Appointment Date <span className="text-[#F4442E]">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayIso}
            value={form.preferredDate}
            onChange={(e) => {
              setForm((f) => ({ ...f, preferredDate: e.target.value }));
              if (errors.preferredDate) setErrors((err) => ({ ...err, preferredDate: undefined }));
            }}
            className={`${fieldBase} tabular-nums ${errors.preferredDate ? 'border-[#F4442E]' : 'border-[#0A1128]/15'}`}
          />
          {errors.preferredDate && (
            <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.preferredDate}</span>
            </p>
          )}
        </div>

        {/* Preferred Veterinarian */}
        <div>
          <label htmlFor="booking-doctor" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Preferred Veterinarian
          </label>
          <select
            id="booking-doctor"
            value={form.doctor}
            onChange={(e) => setForm((f) => ({ ...f, doctor: e.target.value }))}
            className={`${fieldBase} border-[#0A1128]/15`}
          >
            <option value="No preference (First available)">No preference (First available)</option>
            {DOCTORS.map((doc) => (
              <option key={doc.slug} value={`${doc.name}, ${doc.credentials}`}>
                {doc.name}, {doc.credentials}
              </option>
            ))}
          </select>
        </div>

        {/* Additional message */}
        <div className="sm:col-span-2">
          <label htmlFor="booking-message" className="block text-sm font-medium text-[#0A1128] mb-1.5">
            Additional Message or Comfort Notes
          </label>
          <textarea
            id="booking-message"
            rows={3}
            placeholder="Share symptoms, preferred time of day (morning/afternoon), or anything that helps your pet feel relaxed..."
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className={`${fieldBase} border-[#0A1128]/15 resize-y`}
          />
        </div>
      </div>

      {/* Privacy checkbox */}
      <div className="mt-5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.privacyAccepted}
            onChange={(e) => {
              setForm((f) => ({ ...f, privacyAccepted: e.target.checked }));
              if (errors.privacyAccepted) setErrors((err) => ({ ...err, privacyAccepted: undefined }));
            }}
            className="mt-1 w-4 h-4 rounded border-[#0A1128]/30 text-[#00A676] focus:ring-[#00A676]"
          />
          <span className="text-xs sm:text-sm text-[#505B78] leading-relaxed">
            I consent to Oakwood Veterinary Studio using these details solely to coordinate my pet&apos;s appointment in
            accordance with the{' '}
            <AppLink to="/privacy" className="text-[#0A1128] underline hover:text-[#00A676]">
              Privacy Policy
            </AppLink>
            .
          </span>
        </label>
        {errors.privacyAccepted && (
          <p className="mt-1.5 text-xs text-[#F4442E] flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.privacyAccepted}</span>
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book an Appointment</span>
        </button>
        <p className="text-xs text-[#505B78] inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#00A676] shrink-0" />
          <span>Your pet&apos;s medical details are kept strictly confidential.</span>
        </p>
      </div>
    </form>
  );
}
