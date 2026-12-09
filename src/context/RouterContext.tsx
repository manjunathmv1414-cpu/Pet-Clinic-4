import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BLOG_ARTICLES, CLINIC_INFO, DOCTORS, SERVICES } from '../data/clinicData';

export interface BookingPrefill {
  service?: string;
  doctor?: string;
}

interface RouterContextValue {
  path: string;
  navigate: (to: string, prefill?: BookingPrefill) => void;
  bookingPrefill: BookingPrefill;
  clearBookingPrefill: () => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

function getTitleForPath(path: string): string {
  if (path === '/') {
    return `${CLINIC_INFO.brandName} — Where Science Meets Compassion`;
  }
  if (path === '/about') return `About Our Clinic — ${CLINIC_INFO.brandName}`;
  if (path === '/doctors') return `Our Veterinary Doctors — ${CLINIC_INFO.brandName}`;
  if (path.startsWith('/doctors/')) {
    const slug = path.replace('/doctors/', '');
    const doc = DOCTORS.find((d) => d.slug === slug);
    return doc ? `${doc.name}, ${doc.credentials} — ${CLINIC_INFO.brandName}` : `Doctor Profile — ${CLINIC_INFO.brandName}`;
  }
  if (path === '/services') return `Veterinary Services — ${CLINIC_INFO.brandName}`;
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '');
    const svc = SERVICES.find((s) => s.slug === slug);
    return svc ? `${svc.title} — ${CLINIC_INFO.brandName}` : `Service Details — ${CLINIC_INFO.brandName}`;
  }
  if (path === '/diagnostics') return `Pet Diagnostics & In-House Lab — ${CLINIC_INFO.brandName}`;
  if (path === '/facilities') return `Clinic Facilities & Gallery — ${CLINIC_INFO.brandName}`;
  if (path === '/blog') return `Pet Health Knowledge Hub — ${CLINIC_INFO.brandName}`;
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const art = BLOG_ARTICLES.find((a) => a.slug === slug);
    return art ? `${art.title} — ${CLINIC_INFO.brandName}` : `Article — ${CLINIC_INFO.brandName}`;
  }
  if (path === '/book') return `Book an Appointment — ${CLINIC_INFO.brandName}`;
  if (path === '/contact') return `Contact Us — ${CLINIC_INFO.brandName}`;
  if (path === '/faq') return `Frequently Asked Questions — ${CLINIC_INFO.brandName}`;
  if (path === '/privacy') return `Privacy Policy — ${CLINIC_INFO.brandName}`;
  if (path === '/terms') return `Terms & Conditions — ${CLINIC_INFO.brandName}`;
  return `Page Not Found — ${CLINIC_INFO.brandName}`;
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getTitleForPath(path);
  }, [path]);

  const navigate = useCallback((to: string, prefill?: BookingPrefill) => {
    const target = normalizePath(to);
    if (prefill) {
      setBookingPrefill(prefill);
    }
    if (target !== path) {
      window.history.pushState({}, '', target);
      setPath(target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [path]);

  const clearBookingPrefill = useCallback(() => {
    setBookingPrefill({});
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate, bookingPrefill, clearBookingPrefill }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  prefill?: BookingPrefill;
}

export function AppLink({ to, prefill, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to, prefill);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
