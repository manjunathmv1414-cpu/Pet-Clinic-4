import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  CARE_STORIES,
  CLINIC_IMAGES,
  CLINIC_INFO,
  DOCTORS,
  FACILITIES,
  SERVICES,
} from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import {
  ClinicImage,
  OrganicSectionDivider,
  PetLineIllustration,
  SculptedPawGraphic,
} from '../components/BrandVisuals';
import { AppointmentForm } from '../components/AppointmentForm';

const WHY_CHOOSE_POINTS = [
  {
    num: '01',
    title: 'Calm, Pet-Friendly Architecture',
    detail:
      'Acoustic limewash walls, separated waiting alcoves, and a dog-free feline room quiet nervous energy from the moment you step inside.',
  },
  {
    num: '02',
    title: 'Clear, Unrushed Communication',
    detail:
      'Every consultation includes 30 full minutes, plain-language explanations, and written cost estimates before diagnostics or treatment begin.',
  },
  {
    num: '03',
    title: 'Individualised Attention',
    detail:
      'We adapt handling to your pet’s personality—examining shy dogs on floor mats and letting cats settle in warmed linen carriers.',
  },
  {
    num: '04',
    title: 'Proactive Preventive Medicine',
    detail:
      'Tailored vaccines, baseline organ screenings, and life-stage nutrition help catch quiet health shifts years before crises arise.',
  },
  {
    num: '05',
    title: 'Same-Visit Diagnostic Clarity',
    detail:
      'In-house blood chemistry, digital radiography, and point-of-care ultrasound shorten anxious waits and guide accurate treatment promptly.',
  },
  {
    num: '06',
    title: 'Gentle, Compassionate Handling',
    detail:
      'Our clinicians follow low-stress handling and multimodal pain-control standards at every check-up, dental visit, and surgical recovery.',
  },
];

export function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);

  const featuredDiagnostic = SERVICES.find((s) => s.slug === 'pet-diagnostics-laboratory')!;
  const primaryEditorialServices = [
    SERVICES.find((s) => s.slug === 'general-veterinary-consultation')!,
    SERVICES.find((s) => s.slug === 'senior-pet-care')!,
  ];
  const interactiveServices = SERVICES.filter(
    (s) =>
      s.slug !== 'pet-diagnostics-laboratory' &&
      s.slug !== 'general-veterinary-consultation' &&
      s.slug !== 'senior-pet-care'
  );
  const selectedInteractiveService = interactiveServices[activeServiceIdx] || interactiveServices[0];
  const currentStory = CARE_STORIES[activeStoryIdx] || CARE_STORIES[0];

  const prevStory = () =>
    setActiveStoryIdx((idx) => (idx === 0 ? CARE_STORIES.length - 1 : idx - 1));
  const nextStory = () =>
    setActiveStoryIdx((idx) => (idx === CARE_STORIES.length - 1 ? 0 : idx + 1));

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      {/* =====================================================================
          SECTION 2: HIGH-IMPACT EDITORIAL SPLIT HERO
      ====================================================================== */}
      <section className="relative overflow-hidden pt-8 pb-14 lg:pt-14 lg:pb-20">
        {/* Subtle organic botanical warmth top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#FFBF69]/20 blur-3xl"
        />

        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left editorial typography column */}
            <div className="lg:col-span-6 relative z-10">
              <p className="text-sm font-medium text-[#00A676] tracking-wide mb-4">
                The Modern Pet Wellness Studio · Brookside Quarter
              </p>

              <h1 className="font-display font-extrabold text-[#0A1128] text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.06] tracking-[-0.03em]">
                Little Paws.{' '}
                <span className="italic font-semibold text-[#00A676]">Big Love.</span>{' '}
                Expert Veterinary Care.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#2A3452] leading-relaxed max-w-[54ch]">
                Compassionate veterinary care, modern in-house diagnostics, and personalised attention
                to keep your dogs and cats healthy, comfortable, and thriving at every age.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/book"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Book an Appointment</span>
                </AppLink>

                <AppLink
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#0A1128]/25 hover:border-[#0A1128] hover:bg-[#0A1128]/5 text-[#0A1128] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>

              {/* Clean unboxed clinical reassurance strip */}
              <div className="mt-10 pt-7 border-t border-[#0A1128]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#505B78]">
                <span>30-minute unhurried consultations</span>
                <span aria-hidden="true" className="text-[#FFBF69] font-bold">
                  ·
                </span>
                <span>Dog &amp; cat separated waiting zones</span>
                <span aria-hidden="true" className="text-[#FFBF69] font-bold">
                  ·
                </span>
                <span>In-house lab &amp; imaging</span>
              </div>
            </div>

            {/* Right art-directed layered photographic composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[560px] pt-4 pb-8 sm:px-6">
                {/* Decorative organic emerald backdrop shape behind portrait */}
                <svg
                  viewBox="0 0 520 580"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -top-2 right-0 sm:right-2 w-[88%] h-[92%] text-[#00A676]"
                >
                  <path
                    d="M84 44C185 -18 395 -6 468 92C541 190 526 392 440 492C354 592 152 598 68 498C-16 398 -17 106 84 44Z"
                    fill="#00A676"
                    fillOpacity="0.14"
                  />
                  <path
                    d="M366 36C442 66 502 156 490 258"
                    stroke="#FFBF69"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="10 12"
                  />
                </svg>

                {/* Primary editorial portrait frame */}
                <div className="relative z-10 w-[86%] ml-auto rounded-[2rem] rounded-tl-[5.5rem] overflow-hidden border border-[#0A1128]/10 bg-[#F1E9D6] aspect-[4/5]">
                  <ClinicImage
                    src={CLINIC_IMAGES.heroVetDog}
                    alt="Dr. Elena Vance gently examining a happy golden retriever in our sunlit oak consultation studio"
                    priority
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Layered circular secondary pet photo */}
                <div className="absolute left-0 bottom-4 sm:bottom-8 z-20 w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 bg-[#FAF5E8] border border-[#0A1128]/10">
                  <ClinicImage
                    src={CLINIC_IMAGES.aboutCatCare}
                    alt="Calm ginger cat resting comfortably on a linen mat with our veterinarian"
                    priority
                    wrapperClassName="w-full h-full rounded-full overflow-hidden"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating 3D sculpted paw medallion */}
                <div className="absolute -top-3 left-4 sm:left-10 z-20 animate-float-slow pointer-events-none">
                  <SculptedPawGraphic className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>

                {/* Minimal illustrated medical symbol accent */}
                <div className="hidden sm:flex absolute right-0 bottom-2 z-20 w-16 h-16 rounded-2xl bg-[#FFFDF8] border border-[#0A1128]/10 items-center justify-center animate-float-delayed">
                  <PetLineIllustration variant="heartbeat" className="w-11 h-11" />
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Studio Hours & Same-Day Urgent Panel below the hero split */}
          <div className="mt-10 lg:mt-14 rounded-2xl bg-[#0A1128] text-[#FAF5E8] p-5 sm:p-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 items-center">
            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#FFBF69] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-[#FAF5E8]/65">Studio Consultation Hours</p>
                <p className="text-sm font-semibold mt-0.5 tabular-nums">
                  Mon–Fri 8:00 AM – 7:00 PM · Sat 9:00 AM – 5:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#FAF5E8]/15 md:pl-6">
              <MapPin className="w-5 h-5 text-[#00A676] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-[#FAF5E8]/65">Brookside Quarter Studio</p>
                <p className="text-sm font-semibold mt-0.5">{CLINIC_INFO.addressLine1}</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 md:border-l md:border-[#FAF5E8]/15 md:pl-6">
              <div>
                <p className="text-xs text-[#FE5F55] font-medium">Same-Day Urgent Care Desk</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-sm sm:text-base font-display font-bold text-[#FAF5E8] hover:text-[#FFBF69] transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F4442E] hover:bg-[#FE5F55] text-[#FAF5E8] transition-colors shrink-0"
                aria-label={`Call urgent care desk at ${CLINIC_INFO.phoneDisplay}`}
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: TRUST & CLINIC HIGHLIGHTS (Asymmetric Editorial Grid)
      ====================================================================== */}
      <section className="py-16 lg:py-24 border-t border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Lead Highlight 01: Wide Editorial Statement Panel */}
            <div className="lg:col-span-5 rounded-3xl bg-[#FFFDF8] border border-[#0A1128]/10 p-8 sm:p-10">
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-sm font-semibold text-[#00A676] tabular-nums">01.</span>
                <PetLineIllustration variant="dog" className="w-14 h-14" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A1128]">
                Compassionate Pet Care, Never Rushed
              </h2>
              <p className="mt-4 text-[#2A3452] leading-relaxed">
                Fear and clinical haste compromise both comfort and diagnosis. We schedule generous
                consultation windows, warm every examination mat, and let your dog or cat set a
                calm pace before we lift a stethoscope.
              </p>
              <AppLink
                to="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
              >
                <span>Read our low-stress care philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>

            {/* Staggered Editorial Highlights 02, 03, 04 */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              <div className="sm:col-span-2 rounded-3xl bg-[#F1E9D6]/70 border border-[#0A1128]/8 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF5E8] border border-[#0A1128]/10 flex items-center justify-center shrink-0">
                  <PetLineIllustration variant="stethoscope" className="w-12 h-12" />
                </div>
                <div>
                  <span className="font-display text-xs font-semibold text-[#00A676] tabular-nums">02.</span>
                  <h3 className="font-display text-xl font-bold text-[#0A1128] mt-0.5">
                    Experienced Veterinary Team
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                    Licensed Doctors of Veterinary Medicine dedicated to companion-animal internal
                    medicine, soft-tissue surgery, feline-friendly care, and dermatology.
                  </p>
                </div>
              </div>

              <div className="pt-4 sm:pt-2 border-t border-[#0A1128]/12">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-xs font-semibold text-[#00A676] tabular-nums">03.</span>
                  <PetLineIllustration variant="heartbeat" className="w-11 h-11" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0A1128]">
                  Modern Diagnostic Support
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                  Digital low-dose radiography, point-of-care ultrasound, and rapid in-house blood
                  chemistry provide same-visit clinical clarity.
                </p>
              </div>

              <div className="pt-4 sm:pt-2 border-t border-[#0A1128]/12">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-xs font-semibold text-[#00A676] tabular-nums">04.</span>
                  <PetLineIllustration variant="cat" className="w-11 h-11" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0A1128]">
                  Personalised Treatment Approach
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                  Tailored preventive plans, life-stage nutrition, and written care roadmaps shaped
                  around your pet’s breed, habits, and home routine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ABOUT THE VETERINARY CLINIC (Editorial Spread)
      ====================================================================== */}
      <section className="py-16 lg:py-28 bg-[#FFFDF8] border-y border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left visual spread with overlapping apricot shape */}
            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 w-48 h-48 sm:w-64 sm:h-64 rounded-[3rem] bg-[#FFBF69]/45 -z-0"
              />
              <div className="relative z-10 rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]">
                <ClinicImage
                  src={CLINIC_IMAGES.aboutCatCare}
                  alt="Veterinarian gently soothing a ginger tabby cat in our sunlit feline lounge"
                  wrapperClassName="w-full h-full"
                />
              </div>
              <div className="relative z-20 -mt-10 ml-auto mr-4 sm:mr-8 max-w-xs rounded-2xl bg-[#0A1128] text-[#FAF5E8] p-5">
                <p className="font-display text-sm font-semibold text-[#FFBF69]">
                  Where Science Meets Compassion
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-[#FAF5E8]/80 leading-relaxed">
                  Calm spaces, evidence-based veterinary protocols, and honest dialogue at every visit.
                </p>
              </div>
            </div>

            {/* Right editorial copy */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#00A676]">About Oakwood Veterinary Studio</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.025em]">
                More Than Veterinary Care.{' '}
                <span className="italic font-semibold text-[#00A676]">A Lifelong Commitment</span> to
                Your Pet.
              </h2>

              <div className="mt-6 space-y-4 text-[#2A3452] text-base leading-relaxed">
                <p>
                  We designed Oakwood Veterinary Studio from the ground up to feel different from a
                  rushed, echoing clinic. Soft natural daylight, oak joinery, separated canine and
                  feline lounges, and quiet diagnostic glass work together to lower heart rates before
                  an exam even begins.
                </p>
                <p>
                  Our clinical philosophy centres on preventive partnership: catching subtle shifts in
                  oral health, skin comfort, nutrition, and organ baselines early—and explaining every
                  finding in plain, respectful language so you can decide with confidence.
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7 border-t border-[#0A1128]/10">
                <div>
                  <dt className="font-display text-base font-bold text-[#0A1128]">
                    Preventive-First Medicine
                  </dt>
                  <dd className="mt-1 text-sm text-[#505B78] leading-relaxed">
                    Tailored vaccination schedules, wellness baselines, and senior comfort checks.
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-base font-bold text-[#0A1128]">
                    Transparent Partnership
                  </dt>
                  <dd className="mt-1 text-sm text-[#505B78] leading-relaxed">
                    Written summaries and clear estimates shared upfront before every step.
                  </dd>
                </div>
              </dl>

              <div className="mt-9">
                <AppLink
                  to="/about"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Discover Our Clinic</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: VETERINARY SERVICES (Mixed Visual Storytelling Layout)
      ====================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#00A676]">Our Clinical Services</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.1] tracking-[-0.025em]">
                Complete Care for Every Stage of Their Journey.
              </h2>
            </div>
            <AppLink
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore all 9 veterinary services</span>
              <ArrowUpRight className="w-4 h-4" />
            </AppLink>
          </div>

          {/* 1. Marquee Full-Width Feature Panel: In-House Diagnostics */}
          <div className="rounded-[2rem] overflow-hidden bg-[#0A1128] text-[#FAF5E8] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 min-h-[280px] lg:min-h-[400px]">
              <ClinicImage
                src={featuredDiagnostic.image}
                alt={featuredDiagnostic.imageAlt}
                wrapperClassName="w-full h-full"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#FFBF69] tracking-wide">
                  {featuredDiagnostic.number}. {featuredDiagnostic.category}
                </p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight">
                  {featuredDiagnostic.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#FAF5E8]/80 leading-relaxed">
                  {featuredDiagnostic.fullSummary}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/diagnostics"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Tour Diagnostics Suite</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  to={`/services/${featuredDiagnostic.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFBF69] hover:underline whitespace-nowrap"
                >
                  <span>Service guide</span>
                  <ArrowUpRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>

          {/* 2. Asymmetric Two-Part Editorial Image-Text Showcases */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="lg:col-span-7 rounded-[2rem] bg-[#FFFDF8] border border-[#0A1128]/10 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 min-h-[240px]">
                <ClinicImage
                  src={primaryEditorialServices[0].image}
                  alt={primaryEditorialServices[0].imageAlt}
                  wrapperClassName="w-full h-full"
                />
              </div>
              <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#00A676]">
                    {primaryEditorialServices[0].number}. {primaryEditorialServices[0].category} ·{' '}
                    {primaryEditorialServices[0].visitDuration}
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0A1128]">
                    {primaryEditorialServices[0].title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                    {primaryEditorialServices[0].shortDescription}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#0A1128]/8">
                  <AppLink
                    to={`/services/${primaryEditorialServices[0].slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                  >
                    <span>Learn about consultations</span>
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                </div>
              </div>
            </article>

            <article className="lg:col-span-5 rounded-[2rem] bg-[#F1E9D6]/80 border border-[#0A1128]/8 overflow-hidden flex flex-col justify-between">
              <div className="p-7 sm:p-8">
                <p className="text-xs font-medium text-[#00A676]">
                  {primaryEditorialServices[1].number}. {primaryEditorialServices[1].category}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0A1128]">
                  {primaryEditorialServices[1].title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                  {primaryEditorialServices[1].shortDescription}
                </p>
                <AppLink
                  to={`/services/${primaryEditorialServices[1].slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                >
                  <span>Explore senior wellness</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
              <div className="h-48 sm:h-52">
                <ClinicImage
                  src={primaryEditorialServices[1].image}
                  alt={primaryEditorialServices[1].imageAlt}
                  wrapperClassName="w-full h-full"
                />
              </div>
            </article>
          </div>

          {/* 3. Interactive Editorial Directory for Remaining 6 Services */}
          <div className="mt-10 rounded-[2rem] bg-[#FFFDF8] border border-[#0A1128]/10 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 divide-y divide-[#0A1128]/10">
                {interactiveServices.map((svc, idx) => {
                  const selected = idx === activeServiceIdx;
                  return (
                    <div
                      key={svc.slug}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        className="text-left flex-1 group cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-display text-xs font-semibold tabular-nums ${
                              selected ? 'text-[#00A676]' : 'text-[#505B78]'
                            }`}
                          >
                            {svc.number}.
                          </span>
                          <span
                            className={`font-display text-lg sm:text-xl font-bold transition-colors ${
                              selected ? 'text-[#00A676]' : 'text-[#0A1128] group-hover:text-[#00A676]'
                            }`}
                          >
                            {svc.title}
                          </span>
                        </div>
                        <p className="mt-1 pl-7 text-xs sm:text-sm text-[#505B78] line-clamp-1">
                          {svc.category} · {svc.visitDuration}
                        </p>
                      </button>

                      <AppLink
                        to={`/services/${svc.slug}`}
                        className={`inline-flex items-center gap-1 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          selected ? 'text-[#0A1128]' : 'text-[#505B78] hover:text-[#0A1128]'
                        }`}
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </AppLink>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Service Story Preview */}
              <div className="lg:col-span-5 rounded-2xl bg-[#FAF5E8] border border-[#0A1128]/8 overflow-hidden">
                <div className="aspect-[16/10]">
                  <ClinicImage
                    src={selectedInteractiveService.image}
                    alt={selectedInteractiveService.imageAlt}
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#00A676]">
                    {selectedInteractiveService.number}. {selectedInteractiveService.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0A1128]">
                    {selectedInteractiveService.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#2A3452] leading-relaxed">
                    {selectedInteractiveService.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <AppLink
                      to={`/services/${selectedInteractiveService.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                    >
                      <span>Read full service guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </AppLink>
                    <AppLink
                      to="/book"
                      prefill={{ service: selectedInteractiveService.title }}
                      className="text-sm font-semibold text-[#00A676] hover:underline"
                    >
                      Book this care
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: MEET OUR VETERINARY DOCTORS
      ====================================================================== */}
      <section className="py-20 lg:py-28 bg-[#FFFDF8] border-y border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#00A676]">Our Clinical Team</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.025em]">
                Meet the People Behind Their{' '}
                <span className="italic font-semibold text-[#00A676]">Healthier, Happier</span> Lives.
              </h2>
            </div>
            <AppLink
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full veterinary team</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {DOCTORS.map((doc, idx) => (
              <article
                key={doc.slug}
                className={`group flex flex-col ${idx === 1 ? 'md:mt-8' : ''}`}
              >
                <AppLink
                  to={`/doctors/${doc.slug}`}
                  className="block rounded-t-[9rem] rounded-b-3xl overflow-hidden border border-[#0A1128]/10 bg-[#F1E9D6] aspect-[3/4]"
                >
                  <ClinicImage
                    src={doc.image}
                    alt={doc.imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </AppLink>

                <div className="mt-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#505B78]">
                    {doc.credentials} · {doc.experienceSummary}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0A1128]">
                    <AppLink to={`/doctors/${doc.slug}`} className="hover:text-[#00A676] transition-colors">
                      {doc.name}
                    </AppLink>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#00A676]">{doc.specialisation}</p>
                  <p className="mt-3 text-sm text-[#2A3452] leading-relaxed flex-1">
                    {doc.shortBio}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#0A1128]/10 flex items-center justify-between gap-3">
                    <AppLink
                      to={`/doctors/${doc.slug}`}
                      className="text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Doctor profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                    <AppLink
                      to="/book"
                      prefill={{ doctor: `${doc.name}, ${doc.credentials}` }}
                      className="text-sm font-semibold text-[#00A676] hover:underline"
                    >
                      Book visit
                    </AppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: WHY PET PARENTS CHOOSE US (Illustrated Pathway)
      ====================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky editorial intro + photography on left */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-[#00A676]">The Oakwood Difference</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl leading-[1.12] tracking-[-0.025em]">
                Thoughtful Clinical Care Built Around Trust.
              </h2>
              <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
                Every detail—from floor-level orthopaedic mats to clear written care plans—is
                designed to remove fear for pets and uncertainty for families.
              </p>

              <div className="mt-8 relative">
                <div className="rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]">
                  <ClinicImage
                    src={CLINIC_IMAGES.facilityConsult}
                    alt="Veterinarian gently examining a terrier on a padded hydraulic table"
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#505B78]">
                  <span>Consultation Suite 02 · Natural Daylight &amp; Non-Slip Matting</span>
                  <Stethoscope className="w-4 h-4 text-[#00A676] shrink-0" />
                </div>
              </div>
            </div>

            {/* Right illustrated vertical pathway */}
            <div className="lg:col-span-7 relative">
              {/* Subtle connecting botanical pathway line on desktop */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-6 top-6 bottom-6 w-[1.5px] bg-gradient-to-b from-[#00A676] via-[#FFBF69] to-[#FE5F55]/60"
              />

              <ol className="space-y-6">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point.num} className="relative sm:pl-16">
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex absolute left-0 top-1 w-12 h-12 rounded-full bg-[#FFFDF8] border border-[#0A1128]/15 items-center justify-center font-display text-sm font-bold text-[#0A1128] tabular-nums"
                    >
                      {point.num}
                    </div>
                    <div className="rounded-2xl bg-[#FFFDF8] border border-[#0A1128]/8 p-6 sm:p-7">
                      <span className="sm:hidden font-display text-xs font-bold text-[#00A676] tabular-nums">
                        {point.num}.
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1128]">
                        {point.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                        {point.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: CLINIC FACILITIES & EXPERIENCE (Asymmetric Gallery)
      ====================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F1E9D6]/60 border-t border-[#0A1128]/8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#00A676]">Clinic Facilities</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.025em]">
                Designed Around Their Comfort and Care.
              </h2>
            </div>
            <AppLink
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore full clinic gallery</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Large reception showcase */}
            <figure className="lg:col-span-8 group">
              <AppLink
                to="/facilities"
                className="block rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[16/10]"
              >
                <ClinicImage
                  src={FACILITIES[0].image}
                  alt={FACILITIES[0].imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </AppLink>
              <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="font-display text-lg font-bold text-[#0A1128]">
                  {FACILITIES[0].name}
                </span>
                <span className="text-xs sm:text-sm text-[#505B78]">{FACILITIES[0].caption}</span>
              </figcaption>
            </figure>

            {/* Stacked side gallery */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8">
              <figure className="group">
                <AppLink
                  to="/facilities"
                  className="block rounded-[1.75rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]"
                >
                  <ClinicImage
                    src={FACILITIES[3].image}
                    alt={FACILITIES[3].imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </AppLink>
                <figcaption className="mt-3">
                  <p className="font-display text-base font-bold text-[#0A1128]">
                    {FACILITIES[3].name}
                  </p>
                  <p className="text-xs text-[#505B78] mt-0.5">{FACILITIES[3].caption}</p>
                </figcaption>
              </figure>

              <figure className="group">
                <AppLink
                  to="/facilities"
                  className="block rounded-[1.75rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]"
                >
                  <ClinicImage
                    src={FACILITIES[5].image}
                    alt={FACILITIES[5].imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </AppLink>
                <figcaption className="mt-3">
                  <p className="font-display text-base font-bold text-[#0A1128]">
                    {FACILITIES[5].name}
                  </p>
                  <p className="text-xs text-[#505B78] mt-0.5">{FACILITIES[5].caption}</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: PET PARENT TESTIMONIALS (Editorial Navy Showcase)
      ====================================================================== */}
      <OrganicSectionDivider topColor="#F5EFE0" bottomColor="#0A1128" />
      <section className="bg-[#0A1128] text-[#FAF5E8] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#FFBF69]">Pet Parent Stories</p>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.025em]">
                Happy Pets. Reassured Pet Parents.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevStory}
                aria-label="Previous client story"
                className="w-11 h-11 rounded-full border border-[#FAF5E8]/25 hover:border-[#FFBF69] hover:text-[#FFBF69] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#FAF5E8]/70 tabular-nums px-1">
                0{activeStoryIdx + 1} / 0{CARE_STORIES.length}
              </span>
              <button
                type="button"
                onClick={nextStory}
                aria-label="Next client story"
                className="w-11 h-11 rounded-full border border-[#FAF5E8]/25 hover:border-[#FFBF69] hover:text-[#FFBF69] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-4">
              <div className="rounded-[2rem] overflow-hidden border border-[#FAF5E8]/15 aspect-[4/4]">
                <ClinicImage
                  src={currentStory.image}
                  alt={currentStory.imageAlt}
                  wrapperClassName="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-[#00A676] tracking-wide">
                {currentStory.serviceUsed} · {currentStory.platformLabel}
              </p>

              <blockquote className="mt-5 font-display text-xl sm:text-2xl lg:text-[1.75rem] italic font-medium text-[#FAF5E8] leading-snug tracking-[0.005em]">
                &ldquo;{currentStory.quote}&rdquo;
              </blockquote>

              <p className="mt-5 text-sm text-[#FFBF69] leading-relaxed">
                Care outcome: {currentStory.outcomeSummary}
              </p>

              <div className="mt-8 pt-6 border-t border-[#FAF5E8]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-base text-[#FAF5E8]">
                    {currentStory.ownerName}
                  </p>
                  <p className="text-sm text-[#FAF5E8]/70">{currentStory.petDetails}</p>
                </div>

                <div className="flex items-center gap-2">
                  {CARE_STORIES.map((story, idx) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveStoryIdx(idx)}
                      aria-label={`View story from ${story.ownerName}`}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeStoryIdx ? 'w-8 bg-[#00A676]' : 'w-2 bg-[#FAF5E8]/30 hover:bg-[#FAF5E8]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OrganicSectionDivider topColor="#0A1128" bottomColor="#FAF5E8" />

      {/* =====================================================================
          SECTION 10: PET HEALTH KNOWLEDGE HUB
      ====================================================================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#00A676]">Pet Health Knowledge Hub</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.025em]">
                Small Steps Today. Healthier Tomorrows.
              </h2>
            </div>
            <AppLink
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Pet Health Articles</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Featured editorial lead article */}
            <article className="lg:col-span-6 group flex flex-col">
              <AppLink
                to={`/blog/${BLOG_ARTICLES[0].slug}`}
                className="block rounded-[2rem] overflow-hidden border border-[#0A1128]/10 aspect-[4/3]"
              >
                <ClinicImage
                  src={BLOG_ARTICLES[0].image}
                  alt={BLOG_ARTICLES[0].imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </AppLink>
              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#505B78]">
                  <span className="font-semibold text-[#00A676]">{BLOG_ARTICLES[0].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BLOG_ARTICLES[0].publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{BLOG_ARTICLES[0].readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-[#0A1128] leading-snug">
                  <AppLink
                    to={`/blog/${BLOG_ARTICLES[0].slug}`}
                    className="hover:text-[#00A676] transition-colors"
                  >
                    {BLOG_ARTICLES[0].title}
                  </AppLink>
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                  {BLOG_ARTICLES[0].excerpt}
                </p>
              </div>
            </article>

            {/* Three crisp editorial story rows */}
            <div className="lg:col-span-6 divide-y divide-[#0A1128]/10 flex flex-col justify-between">
              {BLOG_ARTICLES.slice(1, 4).map((article) => (
                <article
                  key={article.slug}
                  className="py-6 first:pt-0 last:pb-0 grid grid-cols-12 gap-5 items-center group"
                >
                  <div className="col-span-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#505B78]">
                      <span className="font-semibold text-[#00A676]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#0A1128] leading-snug">
                      <AppLink
                        to={`/blog/${article.slug}`}
                        className="hover:text-[#00A676] transition-colors"
                      >
                        {article.title}
                      </AppLink>
                    </h3>
                    <p className="mt-2 text-sm text-[#505B78] line-clamp-2">{article.excerpt}</p>
                  </div>
                  <AppLink
                    to={`/blog/${article.slug}`}
                    className="col-span-4 rounded-2xl overflow-hidden border border-[#0A1128]/10 aspect-[4/3] block"
                  >
                    <ClinicImage
                      src={article.image}
                      alt={article.imageAlt}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </AppLink>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: APPOINTMENT BOOKING SECTION
      ====================================================================== */}
      <section
        id="book-appointment"
        className="py-20 lg:py-28 bg-[#F1E9D6]/70 border-t border-[#0A1128]/8"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#00A676]">Schedule Your Visit</p>
              <h2 className="mt-3 font-display font-bold text-[#0A1128] text-3xl sm:text-4xl leading-[1.12] tracking-[-0.025em]">
                Your Pet Deserves the Best Care.{' '}
                <span className="italic font-semibold text-[#00A676]">Let&apos;s Get Started.</span>
              </h2>
              <p className="mt-4 text-base text-[#2A3452] leading-relaxed">
                Request a calm consultation, vaccination check-up, diagnostic review, or senior
                wellness visit. Our client care desk confirms every appointment personally.
              </p>

              <div className="mt-8 space-y-4 pt-6 border-t border-[#0A1128]/12">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-[#FFFDF8] border border-[#0A1128]/12 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#00A676]" />
                  </span>
                  <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 text-sm sm:text-base font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full bg-[#FFFDF8] border border-[#0A1128]/12 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#00A676]" />
                  </span>
                  <span>Message us on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: URGENT & EMERGENCY CARE HIGHLIGHT (Coral Accent)
      ====================================================================== */}
      <section className="py-14 lg:py-16 bg-[#FAF5E8]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="rounded-[2rem] bg-[#F4442E] text-[#FAF5E8] p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs sm:text-sm font-semibold text-[#FFBF69] tracking-wide">
                Urgent Veterinary Assistance · Mon–Sat Operating Hours
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold leading-tight">
                Sudden Illness or Injury? Call Our Triage Desk Before Travelling.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#FAF5E8]/90 leading-relaxed max-w-3xl">
                {CLINIC_INFO.urgentCareNote}
              </p>
              <p className="mt-3 text-xs sm:text-sm text-[#FAF5E8]/85">
                Outside clinic hours or on Sundays, please contact our 24-hour emergency referral
                partner: <strong className="font-semibold">{CLINIC_INFO.afterHoursPartner.name}</strong>{' '}
                at{' '}
                <a
                  href={CLINIC_INFO.afterHoursPartner.phoneHref}
                  className="underline font-semibold tabular-nums"
                >
                  {CLINIC_INFO.afterHoursPartner.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#FFBF69]" />
                <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
              <AppLink
                to="/services/urgent-veterinary-assistance"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#FAF5E8]/40 hover:bg-[#FAF5E8]/10 text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Urgent Triage Guide</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
