import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Calendar, Clock, Languages, Stethoscope } from 'lucide-react';
import { BLOG_ARTICLES, DOCTORS, SERVICES } from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { ClinicImage } from '../components/BrandVisuals';

const SPECIALTY_FILTERS = ['All Veterinarians', 'Preventive & Senior', 'Surgery & Diagnostics', 'Feline & Dermatology'] as const;

export function DoctorsListPage() {
  const [filter, setFilter] = useState<(typeof SPECIALTY_FILTERS)[number]>('All Veterinarians');

  const filteredDoctors = DOCTORS.filter((doc) => {
    if (filter === 'All Veterinarians') return true;
    if (filter === 'Preventive & Senior') return doc.slug === 'elena-vance';
    if (filter === 'Surgery & Diagnostics') return doc.slug === 'marcus-chen';
    return doc.slug === 'nia-sharma';
  });

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Our Veterinary Doctors' }]} />

          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#00A676]">Clinical Leadership</p>
            <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
              Experienced Veterinarians Who{' '}
              <span className="italic font-semibold text-[#00A676]">Listen First.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#2A3452] leading-relaxed">
              Every doctor at Oakwood Veterinary Studio holds verified Doctor of Veterinary Medicine
              credentials and shares a dedication to gentle handling, clear communication, and
              evidence-based companion-animal healthcare.
            </p>
          </div>

          {/* Interactive Specialty Filter Tabs */}
          <div className="mt-10 flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F1E9D6] w-fit">
            {SPECIALTY_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0A1128] text-[#FAF5E8]'
                      : 'text-[#2A3452] hover:text-[#0A1128]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Doctor Editorial Rows */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
          {filteredDoctors.map((doc, idx) => (
            <article
              key={doc.slug}
              className="rounded-[2.25rem] bg-[#FFFDF8] border border-[#0A1128]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-4 min-h-[340px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <AppLink to={`/doctors/${doc.slug}`} className="block w-full h-full">
                  <ClinicImage
                    src={doc.image}
                    alt={doc.imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover object-top"
                  />
                </AppLink>
              </div>

              <div className="lg:col-span-8 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-[#505B78]">
                    {doc.role} · {doc.experienceSummary}
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0A1128]">
                    <AppLink
                      to={`/doctors/${doc.slug}`}
                      className="hover:text-[#00A676] transition-colors"
                    >
                      {doc.name}, {doc.credentials}
                    </AppLink>
                  </h2>
                  <p className="mt-2 text-sm sm:text-base font-semibold text-[#00A676]">
                    {doc.specialisation}
                  </p>
                  <p className="mt-4 text-base text-[#2A3452] leading-relaxed">{doc.fullBio[0]}</p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#0A1128]/10 text-sm">
                    <div>
                      <p className="text-xs text-[#505B78] mb-1">Verified Credentials</p>
                      <p className="font-medium text-[#0A1128]">{doc.education[0]}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#505B78] mb-1">Consulting Schedule</p>
                      <p className="font-medium text-[#0A1128]">{doc.consultingDays}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <AppLink
                    to={`/doctors/${doc.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1128] hover:bg-[#162040] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Full Profile &amp; Bio</span>
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <AppLink
                    to="/book"
                    prefill={{ doctor: `${doc.name}, ${doc.credentials}` }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book with {doc.name.split(' ')[1]}</span>
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function DoctorProfilePage({ slug }: { slug: string }) {
  const doctor = DOCTORS.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0A1128]">Doctor profile not found</h1>
        <p className="mt-3 text-[#2A3452]">Please return to our veterinary team directory.</p>
        <AppLink
          to="/doctors"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1128] text-[#FAF5E8] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Veterinarians</span>
        </AppLink>
      </div>
    );
  }

  const ledServices = SERVICES.filter((s) => s.leadDoctorSlug === doctor.slug);
  const reviewedArticles = BLOG_ARTICLES.filter((a) => a.reviewerSlug === doctor.slug);

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Our Veterinary Doctors', to: '/doctors' },
              { label: doctor.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Portrait column */}
            <div className="lg:col-span-5">
              <div className="rounded-t-[10rem] rounded-b-[2rem] overflow-hidden border border-[#0A1128]/10 bg-[#F1E9D6] aspect-[3/4]">
                <ClinicImage
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  priority
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-6 rounded-2xl bg-[#FFFDF8] border border-[#0A1128]/10 p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#00A676] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#505B78]">Consulting Schedule</p>
                    <p className="font-semibold text-[#0A1128]">{doctor.consultingDays}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Languages className="w-4 h-4 text-[#00A676] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#505B78]">Languages Spoken</p>
                    <p className="font-semibold text-[#0A1128]">{doctor.languages.join(' · ')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio & verified credentials column */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">
                {doctor.role} · {doctor.experienceSummary}
              </p>
              <h1 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.03em] text-[#0A1128]">
                {doctor.name}, {doctor.credentials}
              </h1>
              <p className="mt-3 text-lg font-medium text-[#2A3452]">{doctor.specialisation}</p>

              <div className="mt-7 space-y-4 text-base text-[#2A3452] leading-relaxed">
                {doctor.fullBio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <AppLink
                  to="/book"
                  prefill={{ doctor: `${doctor.name}, ${doctor.credentials}` }}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment with {doctor.name}</span>
                </AppLink>
                <AppLink
                  to="/doctors"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#00A676] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Veterinarians</span>
                </AppLink>
              </div>

              {/* Verified Qualifications & Clinical Interests */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-[#0A1128]/10">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A1128] flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#00A676]" />
                    <span>Qualifications &amp; Memberships</span>
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#2A3452] leading-relaxed">
                    {doctor.education.map((edu) => (
                      <li key={edu} className="pb-3 border-b border-[#0A1128]/8 last:border-0">
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A1128] flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-[#00A676]" />
                    <span>Clinical Focus Areas</span>
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#2A3452]">
                    {doctor.clinicalInterests.map((interest) => (
                      <li key={interest} className="pb-3 border-b border-[#0A1128]/8 last:border-0">
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Services & Reviewed Articles */}
              <div className="mt-10 pt-10 border-t border-[#0A1128]/10 space-y-8">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0A1128] mb-4">
                    Services Led by {doctor.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ledServices.map((svc) => (
                      <AppLink
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        className="rounded-2xl bg-[#FFFDF8] border border-[#0A1128]/10 hover:border-[#00A676] p-5 transition-colors block"
                      >
                        <p className="text-xs font-medium text-[#00A676]">{svc.category}</p>
                        <p className="mt-1 font-display font-bold text-base text-[#0A1128]">
                          {svc.title}
                        </p>
                      </AppLink>
                    ))}
                  </div>
                </div>

                {reviewedArticles.length > 0 && (
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0A1128] mb-4">
                      Pet Health Guides Reviewed by {doctor.name}
                    </h2>
                    <div className="divide-y divide-[#0A1128]/10">
                      {reviewedArticles.map((art) => (
                        <AppLink
                          key={art.slug}
                          to={`/blog/${art.slug}`}
                          className="py-3.5 flex items-center justify-between gap-4 hover:text-[#00A676] transition-colors"
                        >
                          <span className="font-medium text-sm sm:text-base">{art.title}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </AppLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
