import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import AnnouncementBar from './AnnouncementBar';
import Footer from './Footer';
import ScrollToTop from '../common/ScrollToTop';
import FloatingContactButtons from '../common/FloatingContactButtons';
import AdmissionPopup from '../common/AdmissionPopup';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7] text-[#222831]">
      <ScrollToTop />
      <FloatingContactButtons />
      <AnnouncementBar />
      <Header />
      <AdmissionPopup />
      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-[#FAFAF7]" role="status" aria-label="Loading page">
              <div className="w-8 h-8 rounded-full border-2 border-[#C9A66B] border-t-[#17344E] animate-spin" />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
