import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';

// Home stays in the initial bundle for the fastest first paint.
import Home from './pages/Home';

// Secondary pages are split into separate chunks and loaded on demand.
const About = lazy(() => import('./pages/About'));
const Academics = lazy(() => import('./pages/Academics'));
const Nursery = lazy(() => import('./pages/Nursery'));
const PrimarySchool = lazy(() => import('./pages/PrimarySchool'));
const HighSchool = lazy(() => import('./pages/HighSchool'));
const PreUniversity = lazy(() => import('./pages/PreUniversity'));
const Admissions = lazy(() => import('./pages/Admissions'));
const AdmissionEligibility = lazy(() => import('./pages/AdmissionEligibility'));
const FeesStructure = lazy(() => import('./pages/FeesStructure'));
const AdmissionEnquiry = lazy(() => import('./pages/AdmissionEnquiry'));
const Careers = lazy(() => import('./pages/Careers'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Activities = lazy(() => import('./pages/Activities'));
const Infrastructure = lazy(() => import('./pages/Infrastructure'));
const Events = lazy(() => import('./pages/Events'));
const News = lazy(() => import('./pages/News'));
const NewsDetail = lazy(() => import('./pages/NewsDetail'));
const Announcements = lazy(() => import('./pages/Announcements'));
const Calendar = lazy(() => import('./pages/Calendar'));
const StaffDirectory = lazy(() => import('./pages/StaffDirectory'));
const Achievements = lazy(() => import('./pages/Achievements'));
const AchievementCategory = lazy(() => import('./pages/AchievementCategory'));
const Alumni = lazy(() => import('./pages/Alumni'));
const Downloads = lazy(() => import('./pages/Downloads'));
const FAQs = lazy(() => import('./pages/FAQs'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        
        {/* About Section */}
        <Route path="about" element={<About />} />
        <Route path="history" element={<Navigate to="/about#history" replace />} />
        <Route path="vision-mission" element={<Navigate to="/about#vision-mission" replace />} />
        <Route path="management" element={<Navigate to="/about#management" replace />} />
        <Route path="principal" element={<Navigate to="/about#principal-message" replace />} />
        
        {/* Academics Section */}
        <Route path="academics" element={<Academics />} />
        <Route path="nursery" element={<Nursery />} />
        <Route path="primary" element={<PrimarySchool />} />
        <Route path="high-school" element={<HighSchool />} />
        <Route path="pre-university" element={<PreUniversity />} />
        
        {/* Admissions Section */}
        <Route path="admissions" element={<Admissions />} />
        <Route path="eligibility" element={<AdmissionEligibility />} />
        <Route path="admission-procedure" element={<Navigate to="/eligibility" replace />} />
        <Route path="fees-structure" element={<FeesStructure />} />
        <Route path="admission-enquiry" element={<AdmissionEnquiry />} />
        
        {/* Campus Life & Facilities */}
        <Route path="activities" element={<Activities />} />
        <Route path="infrastructure" element={<Infrastructure />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="achievements/academic" element={<AchievementCategory category="academic" />} />
        <Route path="achievements/cultural" element={<AchievementCategory category="cultural" />} />
        <Route path="achievements/sports" element={<AchievementCategory category="sports" />} />
        <Route path="alumni" element={<Alumni />} />
        
        {/* News, Events & Downloads */}
        <Route path="news" element={<News />} />
        <Route path="news/:id" element={<NewsDetail />} />
        <Route path="events" element={<Events />} />
        <Route path="announcements" element={<Announcements />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="downloads" element={<Downloads />} />
        <Route path="staff" element={<StaffDirectory />} />
        <Route path="careers" element={<Careers />} />
        
        {/* Support & Contact */}
        <Route path="faqs" element={<FAQs />} />
        <Route path="contact" element={<Contact />} />
        
        {/* Catch-all 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
