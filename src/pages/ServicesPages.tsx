import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Microscope,
  Phone,
  ScanLine,
  TestTube2,
} from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, DOCTORS, SERVICES } from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { ClinicImage } from '../components/BrandVisuals';

const SERVICE_CATEGORIES = [
  'All Services',
  'Preventive & Wellness',
  'Diagnostics & Medicine',
  'Surgery & Dental',
  'Urgent Care',
] as const;

export function ServicesListPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof SERVICE_CATEGORIES)[number]>('All Services');

  const visibleServices = SERVICES.filter(
    (s) => selectedCategory === 'All Services' || s.category === selectedCategory
  );

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Veterinary Services' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">Comprehensive Clinical Care</p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
                Every Service Your Pet Needs,{' '}
                <span className="italic font-semibold text-[#00A676]">Under One Calm Roof.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#2A3452] leading-relaxed">
                From first puppy vaccines to in-house blood chemistry, dental radiography, and
                gentle senior mobility care—explore each service to see what to expect before your
                visit.
              </p>
            </div>
          </div>

          {/* Functional Category Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F1E9D6] w-fit">
            {SERVICE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0A1128] text-[#FAF5E8]'
                      : 'text-[#2A3452] hover:text-[#0A1128]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Varied Services List */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-8">
          {visibleServices.map((service, index) => {
            const isHeroFeature = index % 3 === 0;
            return isHeroFeature ? (
              <article
                key={service.slug}
                className="rounded-[2rem] bg-[#FFFDF8] border border-[#0A1128]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-5 min-h-[260px]">
                  <ClinicImage
                    src={service.image}
                    alt={service.imageAlt}
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#00A676]">
                      {service.number}. {service.category} · {service.visitDuration}
                    </p>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A1128]">
                      <AppLink
                        to={`/services/${service.slug}`}
                        className="hover:text-[#00A676] transition-colors"
                      >
                        {service.title}
                      </AppLink>
                    </h2>
                    <p className="mt-3 text-base text-[#2A3452] leading-relaxed">
                      {service.fullSummary}
                    </p>
                    <p className="mt-4 text-xs sm:text-sm text-[#505B78]">
                      <strong className="text-[#0A1128] font-semibold">Ideal for:</strong>{' '}
                      {service.idealFor}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-[#0A1128]/8 flex flex-wrap items-center gap-5">
                    <AppLink
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                    >
                      <span>View complete service guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                    <AppLink
                      to="/book"
                      prefill={{ service: service.title }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00A676] hover:underline"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book this service</span>
                    </AppLink>
                  </div>
                </div>
              </article>
            ) : (
              <article
                key={service.slug}
                className="rounded-3xl bg-[#F1E9D6]/65 border border-[#0A1128]/8 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-8">
                  <p className="text-xs font-medium text-[#00A676]">
                    {service.number}. {service.category} · {service.visitDuration}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0A1128]">
                    <AppLink
                      to={`/services/${service.slug}`}
                      className="hover:text-[#00A676] transition-colors"
                    >
                      {service.title}
                    </AppLink>
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
                  <AppLink
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Explore Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </AppLink>
                  <AppLink
                    to="/book"
                    prefill={{ service: service.title }}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#0A1128]/20 hover:border-[#00A676] text-[#0A1128] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Book</span>
                  </AppLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0A1128]">Service not found</h1>
        <AppLink
          to="/services"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>View All Services</span>
        </AppLink>
      </div>
    );
  }

  const leadDoctor = DOCTORS.find((d) => d.slug === service.leadDoctorSlug) || DOCTORS[0];
  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      {/* Hero */}
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Veterinary Services', to: '/services' },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#00A676]">
                {service.number}. {service.category}
              </p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.03em]">
                {service.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#2A3452] leading-relaxed">
                {service.fullSummary}
              </p>

              <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#0A1128]/10 text-sm">
                <div>
                  <dt className="text-[#505B78] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#00A676]" />
                    <span>Typical Visit Length</span>
                  </dt>
                  <dd className="font-semibold text-[#0A1128] mt-1">{service.visitDuration}</dd>
                </div>
                <div>
                  <dt className="text-[#505B78]">Ideal For</dt>
                  <dd className="font-semibold text-[#0A1128] mt-1">{service.idealFor}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/book"
                  prefill={{ service: service.title, doctor: `${leadDoctor.name}, ${leadDoctor.credentials}` }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book {service.title}</span>
                </AppLink>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#0A1128]/20 hover:border-[#0A1128] text-[#0A1128] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#00A676]" />
                  <span>Ask Our Team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]">
                <ClinicImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  wrapperClassName="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Walkthrough + Signs + Prep */}
      <section className="py-16 lg:py-24 bg-[#FFFDF8] border-y border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A1128]">
                What to Expect During Your Visit
              </h2>
              <ol className="mt-6 space-y-4">
                {service.whatToExpect.map((step, i) => (
                  <li
                    key={i}
                    className="rounded-2xl bg-[#FAF5E8] border border-[#0A1128]/8 p-5 flex items-start gap-4"
                  >
                    <span className="font-display text-sm font-bold text-[#00A676] tabular-nums mt-0.5">
                      0{i + 1}.
                    </span>
                    <p className="text-sm sm:text-base text-[#2A3452] leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1128]">
                Signs Your Pet May Benefit From This Care
              </h2>
              <ul className="mt-5 space-y-3 text-sm sm:text-base text-[#2A3452]">
                {service.signsToWatch.map((sign) => (
                  <li key={sign} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#00A676] shrink-0 mt-0.5" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right sidebar: Preparation + Lead Doctor */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-3xl bg-[#F1E9D6]/75 border border-[#0A1128]/8 p-7 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0A1128]">
                How to Prepare for Your Appointment
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#2A3452] leading-relaxed">
                {service.preparationTips.map((tip) => (
                  <li key={tip} className="pb-3 border-b border-[#0A1128]/10 last:border-0 last:pb-0">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-[#0A1128] text-[#FAF5E8] p-7 sm:p-8">
              <p className="text-xs font-medium text-[#FFBF69]">Clinical Lead for This Service</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-[#FAF5E8]/20 shrink-0">
                  <ClinicImage
                    src={leadDoctor.image}
                    alt={leadDoctor.imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">
                    {leadDoctor.name}, {leadDoctor.credentials}
                  </h3>
                  <p className="text-xs text-[#FAF5E8]/75 mt-0.5">{leadDoctor.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#FAF5E8]/80 leading-relaxed">{leadDoctor.shortBio}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AppLink
                  to={`/doctors/${leadDoctor.slug}`}
                  className="text-sm font-semibold text-[#FFBF69] hover:underline"
                >
                  View Doctor Profile
                </AppLink>
                <span className="text-[#FAF5E8]/30">·</span>
                <AppLink
                  to="/book"
                  prefill={{ service: service.title, doctor: `${leadDoctor.name}, ${leadDoctor.credentials}` }}
                  className="text-sm font-semibold text-[#00A676] hover:underline"
                >
                  Book Now
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0A1128] mb-8">
            Explore Related Veterinary Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <AppLink
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 hover:border-[#00A676] p-6 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#00A676]">
                    {rel.number}. {rel.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0A1128]">{rel.title}</h3>
                  <p className="mt-2 text-sm text-[#2A3452] leading-relaxed">{rel.shortDescription}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1128]">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const DIAGNOSTIC_MODALITIES = [
  {
    id: 'blood-lab',
    label: 'Hematology & Blood Chemistry',
    icon: TestTube2,
    turnaround: '15–20 minutes in-house',
    summary:
      'Rapid quantitative evaluation of red and white blood cells, platelet counts, liver enzymes, kidney markers, blood glucose, and electrolytes.',
    uses: [
      'Pre-anaesthetic safety screening before dental or surgical care',
      'Senior wellness baselines to catch subtle renal or thyroid shifts early',
      'Same-visit triage for sudden lethargy, vomiting, or dehydration',
    ],
  },
  {
    id: 'radiography',
    label: 'Low-Dose Digital Radiography',
    icon: ScanLine,
    turnaround: 'Immediate high-resolution images',
    summary:
      'High-definition digital X-ray sensors capture sharp chest, abdominal, dental, and orthopaedic images in seconds—minimising restraint time and radiation exposure.',
    uses: [
      'Evaluating joint arthritis, limping, or soft-tissue injuries',
      'Assessing heart silhouette and lung fields for cough or murmurs',
      'Full-mouth dental radiography during oral procedures',
    ],
  },
  {
    id: 'ultrasound',
    label: 'Point-of-Care Ultrasound',
    icon: Activity,
    turnaround: 'Real-time painless imaging',
    summary:
      'Quiet, radiation-free abdominal and thoracic ultrasound performed on warm padded troughs to visualise internal organs gently.',
    uses: [
      'Examining bladder stones, kidney architecture, liver, and spleen',
      'Guiding sterile urine collection (cystocentesis) comfortably',
      'Monitoring chronic internal-medicine conditions over time',
    ],
  },
  {
    id: 'microscopy',
    label: 'Dermatology & Urinalysis Lab',
    icon: Microscope,
    turnaround: 'Same-consultation review',
    summary:
      'Dedicated digital microscopy for ear cytology, skin scrapings, fine-needle aspirates, faecal parasite screening, and complete urinalysis.',
    uses: [
      'Pinpointing exact bacteria or yeast in stubborn ear and skin flares',
      'Evaluating new skin lumps non-invasively in minutes',
      'Detecting early urinary crystals or microscopic infection',
    ],
  },
] as const;

export function DiagnosticsPage() {
  const [activeId, setActiveId] = useState<(typeof DIAGNOSTIC_MODALITIES)[number]['id']>('blood-lab');
  const current = DIAGNOSTIC_MODALITIES.find((m) => m.id === activeId) || DIAGNOSTIC_MODALITIES[0];
  const Icon = current.icon;

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Veterinary Services', to: '/services' },
              { label: 'Pet Diagnostics & Lab' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">In-House Diagnostic Suite</p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
                Faster, Calmer Answers{' '}
                <span className="italic font-semibold text-[#00A676]">When Every Hour Matters.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#2A3452] leading-relaxed">
                Our acoustic-glass laboratory and imaging wing combines modern diagnostic instruments
                with gentle handling—letting you review findings alongside your veterinarian the
                very same visit.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[16/9] max-h-[520px]">
            <ClinicImage
              src={CLINIC_IMAGES.diagnosticsLab}
              alt="Oakwood Veterinary Studio digital radiography, ultrasound, and glass in-house laboratory"
              priority
              wrapperClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Interactive Modality Switcher */}
      <section className="py-16 lg:py-24 bg-[#FFFDF8] border-y border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#00A676]">Explore Our Capabilities</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0A1128]">
              Four Core Diagnostic Pillars Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {DIAGNOSTIC_MODALITIES.map((mod) => {
                const ModIcon = mod.icon;
                const active = mod.id === activeId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveId(mod.id)}
                    className={`w-full text-left rounded-2xl p-5 border transition-colors flex items-center gap-4 cursor-pointer ${
                      active
                        ? 'bg-[#0A1128] text-[#FAF5E8] border-[#0A1128]'
                        : 'bg-[#FAF5E8] text-[#0A1128] border-[#0A1128]/10 hover:border-[#00A676]'
                    }`}
                  >
                    <ModIcon
                      className={`w-5 h-5 shrink-0 ${active ? 'text-[#FFBF69]' : 'text-[#00A676]'}`}
                    />
                    <div>
                      <p className="font-display font-bold text-base">{mod.label}</p>
                      <p className={`text-xs mt-0.5 ${active ? 'text-[#FAF5E8]/70' : 'text-[#505B78]'}`}>
                        {mod.turnaround}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#FAF5E8] border border-[#0A1128]/10 p-8 sm:p-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#00A676]/12 text-[#00A676] mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-[#00A676]">{current.turnaround}</p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0A1128]">
                {current.label}
              </h3>
              <p className="mt-4 text-base text-[#2A3452] leading-relaxed">{current.summary}</p>

              <h4 className="mt-7 font-display text-sm font-bold text-[#0A1128]">
                Common Clinical Applications
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm sm:text-base text-[#2A3452]">
                {current.uses.map((u) => (
                  <li key={u} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00A676] mt-1 shrink-0" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#0A1128]/10 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/book"
                  prefill={{ service: 'Pet Diagnostics & Laboratory Services' }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Diagnostic Review</span>
                </AppLink>
                <AppLink
                  to="/services/pet-diagnostics-laboratory"
                  className="text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                >
                  Read preparation checklist
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
