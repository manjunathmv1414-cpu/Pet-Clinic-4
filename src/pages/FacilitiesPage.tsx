import React, { useState } from 'react';
import { Calendar, Check, Maximize2, X } from 'lucide-react';
import { FACILITIES, FacilitySpace } from '../data/clinicData';
import { AppLink } from '../context/RouterContext';
import { Breadcrumb } from '../components/Layout';
import { ClinicImage } from '../components/BrandVisuals';

const AREA_FILTERS = [
  'All Spaces',
  'Reception & Waiting',
  'Consultation Suites',
  'Diagnostics & Lab',
  'Treatment & Recovery',
] as const;

export function FacilitiesPage() {
  const [selectedArea, setSelectedArea] = useState<(typeof AREA_FILTERS)[number]>('All Spaces');
  const [lightboxItem, setLightboxItem] = useState<FacilitySpace | null>(null);

  const visibleSpaces = FACILITIES.filter(
    (space) => selectedArea === 'All Spaces' || space.area === selectedArea
  );

  return (
    <div className="bg-[#FAF5E8] text-[#0A1128]">
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Facilities & Gallery' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#00A676]">Studio Environment</p>
              <h1 className="mt-3 font-display font-extrabold text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] tracking-[-0.03em]">
                Spaces Designed Around{' '}
                <span className="italic font-semibold text-[#00A676]">Sensory Calm</span> and
                Clinical Precision.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#2A3452] leading-relaxed">
                Take a walkthrough of our real clinical rooms—from acoustic reception nooks and a
                dog-free feline lounge to our glass-enclosed digital diagnostics bay.
              </p>
            </div>
          </div>

          {/* Interactive Space Filter */}
          <div className="mt-10 flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F1E9D6] w-fit">
            {AREA_FILTERS.map((area) => {
              const active = selectedArea === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSelectedArea(area)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'bg-[#0A1128] text-[#FAF5E8]' : 'text-[#2A3452] hover:text-[#0A1128]'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Architectural Gallery */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-10">
          {visibleSpaces.map((space, idx) => (
            <article
              key={space.id}
              className="rounded-[2rem] bg-[#FFFDF8] border border-[#0A1128]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-7 relative group min-h-[280px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ClinicImage
                  src={space.image}
                  alt={space.imageAlt}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(space)}
                  aria-label={`Expand photograph of ${space.name}`}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A1128]/85 hover:bg-[#0A1128] text-[#FAF5E8] text-xs font-semibold backdrop-blur-sm transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand view</span>
                </button>
              </div>

              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#00A676]">{space.area}</p>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A1128] leading-tight">
                    {space.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#2A3452] leading-relaxed">
                    {space.description}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-[#0A1128]/10 space-y-2.5 text-sm text-[#0A1128]">
                    {space.comfortFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#00A676] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <AppLink
                    to="/book"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00A676] hover:text-[#008760] transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule a visit to our studio</span>
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1128]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.name}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-5xl w-full rounded-3xl overflow-hidden bg-[#FAF5E8] text-[#0A1128]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#0A1128]/10">
              <div>
                <p className="text-xs font-semibold text-[#00A676]">{lightboxItem.area}</p>
                <h3 className="font-display font-bold text-lg text-[#0A1128]">{lightboxItem.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close expanded view"
                className="w-10 h-10 rounded-full hover:bg-[#F1E9D6] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden bg-[#0A1128]">
              <ClinicImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                wrapperClassName="w-full h-full"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>
            <p className="px-6 py-4 text-sm text-[#2A3452]">{lightboxItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
