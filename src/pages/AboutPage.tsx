import React from 'react';
import { ArrowRight, Calendar, Check, HeartHandshake, Shield } from 'lucide-react';
import { CLINIC_IMAGES, DOCTORS } from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { ClinicImage, PetLineIllustration } from '../components/BrandVisuals';

const CARE_PILLARS = [
  {
    number: '01',
    title: 'Fear-Aware Clinical Environments',
    text: 'Every acoustic wall, non-slip mat, and species-separated waiting nook exists to lower cortisol and help animals feel genuinely safe during visits.',
  },
  {
    number: '02',
    title: 'Preventive Life-Stage Partnership',
    text: 'We focus on proactive screenings, dental prevention, nutrition, and twice-yearly senior checks—preventing avoidable emergencies whenever possible.',
  },
  {
    number: '03',
    title: 'Diagnostic Clarity Without Delay',
    text: 'On-site blood chemistry, microscopy, digital radiography, and ultrasound let our team deliver clear answers in plain language while you are here.',
  },
  {
    number: '04',
    title: 'Transparent, Respectful Dialogue',
    text: 'No medical jargon, no surprise invoices, and no rushed handoffs. We walk through options openly so you can make confident decisions for your family.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      {/* Editorial Page Hero */}
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About the Clinic' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">Our Story &amp; Philosophy</p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] tracking-[-0.03em]">
                A Veterinary Studio Built Where{' '}
                <span className="italic font-semibold text-[#00A676]">Science Meets</span> Calm
                Compassion.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-[#2A3452] leading-relaxed">
                Oakwood Veterinary Studio was founded on a belief that dogs and cats deserve the
                same clinical rigour, architectural calm, and unhurried empathy we expect for every
                member of the family.
              </p>
            </div>
          </div>

          {/* Wide architectural reception photograph */}
          <div className="mt-12 rounded-[2.25rem] overflow-hidden border border-[#0A1128]/10 aspect-[16/9] max-h-[540px]">
            <ClinicImage
              src={CLINIC_IMAGES.facilityReception}
              alt="Sunlit Oakwood Veterinary Studio reception lounge with warm oak and separated nooks"
              priority
              wrapperClassName="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* Philosophy & Animal Welfare Commitment */}
      <section className="py-16 lg:py-24 bg-[#FFFDF8] border-y border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <PetLineIllustration variant="heartbeat" className="w-14 h-14 mb-5" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
                Four Principles That Guide Every Consultation
              </h2>
              <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
                Rather than maximising patient volume, we measure success by calmer animals,
                earlier diagnoses, and pet parents who leave every visit feeling informed and heard.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {CARE_PILLARS.map((pillar) => (
                <div key={pillar.number} className="pt-6 border-t border-[#0A1128]/12">
                  <span className="font-display text-sm font-bold text-[#00A676] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0A1128]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preventive Care & Comfort Spread */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#00A676]">Commitment to Animal Welfare</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                How We Make Every Visit Gentler—For Both Pets and People.
              </h2>
              <p className="text-base text-[#2A3452] leading-relaxed">
                Many pets grow anxious before stepping through clinic doors because of harsh
                lighting, slippery stainless tables, and crowded lobbies. Our studio intentionally
                redesigns each sensory touchpoint.
              </p>

              <ul className="space-y-3.5 text-sm sm:text-base text-[#0A1128]">
                {[
                  'Dedicated dog-free feline examination lounge with calming pheromones and warmed towels',
                  'Floor-level orthopaedic exam cushions for giant breeds and arthritic senior dogs',
                  'Minimum 30-minute consultation appointments so no question is hurried',
                  'Clear written home-care guides and direct follow-up calls after procedures',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#00A676] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-4">
                <AppLink
                  to="/facilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors"
                >
                  <span>Tour Our Facilities</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  to="/book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book First Visit</span>
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-5">
              <div className="rounded-3xl overflow-hidden border border-[#0A1128]/10 aspect-[3/4]">
                <ClinicImage
                  src={CLINIC_IMAGES.heroVetDog}
                  alt="Veterinarian gently greeting a golden retriever"
                  wrapperClassName="w-full h-full"
                />
              </div>
              <div className="space-y-5 pt-8">
                <div className="rounded-3xl overflow-hidden border border-[#0A1128]/10 aspect-[4/3]">
                  <ClinicImage
                    src={CLINIC_IMAGES.seniorLabrador}
                    alt="Senior chocolate labrador relaxing beside its owner"
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="rounded-3xl bg-[#FFBF69]/35 border border-[#0A1128]/8 p-6">
                  <HeartHandshake className="w-6 h-6 text-[#0A1128] mb-3" />
                  <p className="font-display font-bold text-base text-[#0A1128]">
                    Honest, Verifiable Care
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#2A3452] leading-relaxed">
                    Every procedure is performed by licensed DVMs using documented clinical
                    protocols—never rushed upsells.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview Band */}
      <section className="py-16 lg:py-20 bg-[#0A1128] text-[#FAF5E8]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#FFBF69]">Meet the Clinicians</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
              Led by {DOCTORS.length} Dedicated Doctors of Veterinary Medicine
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#FAF5E8]/75 leading-relaxed">
              Get to know our veterinarians’ backgrounds, clinical interests, and consulting days
              before your first appointment.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <AppLink
              to="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFBF69] hover:bg-[#f6b152] text-[#0A1128] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Meet Our Veterinarians</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              to="/diagnostics"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FAF5E8]/25 hover:border-[#FAF5E8] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Shield className="w-4 h-4 text-[#00A676]" />
              <span>View In-House Lab</span>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
