import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Footer, Header } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DoctorProfilePage, DoctorsListPage } from './pages/DoctorsPages';
import { DiagnosticsPage, ServiceDetailPage, ServicesListPage } from './pages/ServicesPages';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { BlogArticlePage, BlogListPage } from './pages/BlogPages';
import {
  BookAppointmentPage,
  ContactPage,
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/ConversionAndLegalPages';

function RouteView() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/doctors') return <DoctorsListPage />;
  if (path.startsWith('/doctors/')) {
    return <DoctorProfilePage slug={path.replace('/doctors/', '')} />;
  }
  if (path === '/services') return <ServicesListPage />;
  if (path.startsWith('/services/')) {
    return <ServiceDetailPage slug={path.replace('/services/', '')} />;
  }
  if (path === '/diagnostics') return <DiagnosticsPage />;
  if (path === '/facilities') return <FacilitiesPage />;
  if (path === '/blog') return <BlogListPage />;
  if (path.startsWith('/blog/')) {
    return <BlogArticlePage slug={path.replace('/blog/', '')} />;
  }
  if (path === '/book') return <BookAppointmentPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/privacy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF5E8] text-[#0A1128]">
        <Header />
        <main className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
