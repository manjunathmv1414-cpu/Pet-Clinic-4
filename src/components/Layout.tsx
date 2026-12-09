import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, ChevronRight, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';
import { AppLink, useRouter } from '../context/RouterContext';
import { OakwoodMark } from './BrandVisuals';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Journal', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`) || (to === '/services' && path === '/diagnostics');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF5E8]/95 backdrop-blur-md border-b border-[#0A1128]/10'
          : 'bg-[#FAF5E8]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <AppLink
          to="/"
          className="inline-flex items-center gap-2.5 text-[#0A1128] font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <OakwoodMark className="w-7 h-7 shrink-0" />
          <span>{CLINIC_INFO.shortName}</span>
        </AppLink>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active ? 'text-[#0A1128]' : 'text-[#2A3452] hover:text-[#0A1128]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#00A676] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary Emerald CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to="/book"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Book an Appointment</span>
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#0A1128]/15 text-[#0A1128] hover:bg-[#F1E9D6] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF5E8] border-b border-[#0A1128]/10 px-5 pb-6 pt-3">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#0A1128]/8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <AppLink
                  key={item.to}
                  to={item.to}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    active ? 'text-[#00A676]' : 'text-[#0A1128]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </AppLink>
              );
            })}
            <AppLink
              to="/diagnostics"
              className="py-3.5 text-base font-medium text-[#0A1128] flex items-center justify-between"
            >
              <span>Pet Diagnostics</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </AppLink>
            <AppLink
              to="/faq"
              className="py-3.5 text-base font-medium text-[#0A1128] flex items-center justify-between"
            >
              <span>FAQ</span>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </AppLink>
          </nav>

          <div className="mt-5 pt-4 border-t border-[#0A1128]/10 flex flex-col gap-3">
            <AppLink
              to="/book"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </AppLink>
            <a
              href={CLINIC_INFO.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#0A1128]/20 text-[#0A1128] text-sm font-medium"
            >
              <Phone className="w-4 h-4 text-[#00A676]" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#505B78]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#0A1128]/30">
                  /
                </span>
              )}
              {isLast || !item.to ? (
                <span className="text-[#0A1128] font-medium">{item.label}</span>
              ) : (
                <AppLink to={item.to} className="hover:text-[#00A676] transition-colors">
                  {item.label}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0A1128] text-[#FAF5E8]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        {/* Top brand + conversion row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#FAF5E8]/12">
          <div className="max-w-lg">
            <AppLink
              to="/"
              className="inline-flex items-center gap-3 font-display font-bold text-2xl tracking-tight text-[#FAF5E8]"
            >
              <OakwoodMark className="w-8 h-8" light />
              <span>{CLINIC_INFO.brandName}</span>
            </AppLink>
            <p className="mt-4 text-sm sm:text-base text-[#FAF5E8]/75 leading-relaxed tracking-[0.01em]">
              {CLINIC_INFO.tagline} Providing thoughtful preventive medicine, modern in-house diagnostics,
              and low-stress care for dogs and cats.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AppLink
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A676] hover:bg-[#008760] text-[#FAF5E8] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </AppLink>
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#FAF5E8]/25 hover:border-[#FFBF69] text-[#FAF5E8] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#FFBF69]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Main footer columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-b border-[#FAF5E8]/12">
          {/* Quick navigation */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#FFBF69] tracking-wide mb-5">
              Clinic Navigation
            </h2>
            <ul className="space-y-3 text-sm text-[#FAF5E8]/80">
              <li>
                <AppLink to="/about" className="hover:text-[#FFBF69] transition-colors">
                  About the Clinic
                </AppLink>
              </li>
              <li>
                <AppLink to="/doctors" className="hover:text-[#FFBF69] transition-colors">
                  Our Veterinary Doctors
                </AppLink>
              </li>
              <li>
                <AppLink to="/diagnostics" className="hover:text-[#FFBF69] transition-colors">
                  Pet Diagnostics &amp; Lab
                </AppLink>
              </li>
              <li>
                <AppLink to="/facilities" className="hover:text-[#FFBF69] transition-colors">
                  Facilities &amp; Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/blog" className="hover:text-[#FFBF69] transition-colors">
                  Pet Health Knowledge Hub
                </AppLink>
              </li>
              <li>
                <AppLink to="/faq" className="hover:text-[#FFBF69] transition-colors">
                  Frequently Asked Questions
                </AppLink>
              </li>
              <li>
                <AppLink to="/contact" className="hover:text-[#FFBF69] transition-colors">
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Veterinary services */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-semibold text-[#FFBF69] tracking-wide mb-5">
              Veterinary Services
            </h2>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-[#FAF5E8]/80">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <AppLink
                    to={`/services/${service.slug}`}
                    className="hover:text-[#00A676] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{service.title}</span>
                  </AppLink>
                </li>
              ))}
              <li>
                <AppLink
                  to="/services"
                  className="text-[#FFBF69] hover:underline inline-flex items-center gap-1 font-medium pt-1"
                >
                  <span>View all 9 veterinary services</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#FFBF69] tracking-wide mb-4">
                Visit &amp; Contact
              </h2>
              <div className="space-y-3 text-sm text-[#FAF5E8]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#00A676] mt-0.5 shrink-0" />
                  <span>
                    {CLINIC_INFO.addressLine1}
                    <br />
                    {CLINIC_INFO.addressLine2}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#00A676] shrink-0" />
                  <a href={CLINIC_INFO.phoneHref} className="hover:text-[#FFBF69] transition-colors tabular-nums">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#00A676] shrink-0" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#FFBF69] transition-colors">
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#FAF5E8]/10">
              <h3 className="font-display text-xs font-semibold text-[#FAF5E8]/60 tracking-wide mb-3">
                Studio Operating Hours
              </h3>
              <dl className="space-y-1.5 text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="flex items-center justify-between gap-4">
                    <dt className="text-[#FAF5E8]/70">{row.days}</dt>
                    <dd className="text-[#FAF5E8] font-medium tabular-nums text-right">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF5E8]/60">
          <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <AppLink to="/privacy" className="hover:text-[#FAF5E8] transition-colors">
              Privacy Policy
            </AppLink>
            <AppLink to="/terms" className="hover:text-[#FAF5E8] transition-colors">
              Terms &amp; Conditions
            </AppLink>
            <AppLink to="/faq" className="hover:text-[#FAF5E8] transition-colors">
              FAQ
            </AppLink>
            <a
              href={CLINIC_INFO.phoneHref}
              className="text-[#FE5F55] hover:text-[#FFBF69] transition-colors font-medium"
            >
              Same-Day Urgent Desk
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
