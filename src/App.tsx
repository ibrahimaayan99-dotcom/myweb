import React, {useCallback, useEffect, useState} from 'react';
import {AnimatePresence, MotionConfig} from 'motion/react';
import {PAGE_LABELS} from './data/universityData';
import type {AcademicProgram, PageId} from './types/university';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {
  BackToTopButton,
  PageTransition,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import {ProgramModal} from './components/ProgramModal';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {AcademicsPage} from './pages/AcademicsPage';
import {DepartmentsPage} from './pages/DepartmentsPage';
import {AdmissionsPage} from './pages/AdmissionsPage';
import {CampusLifePage} from './pages/CampusLifePage';
import {FacilitiesPage} from './pages/FacilitiesPage';
import {GalleryPage} from './pages/GalleryPage';
import {NewsPage} from './pages/NewsPage';
import {ContactPage} from './pages/ContactPage';

const VALID_PAGES = Object.keys(PAGE_LABELS) as PageId[];

function readInitialPage(): PageId {
  const hash = window.location.hash.replace(/^#/, '') as PageId;
  if (VALID_PAGES.includes(hash)) return hash;
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(readInitialPage);
  const [selectedProgram, setSelectedProgram] = useState<AcademicProgram | null>(null);
  const [preselectedInquiryProgram, setPreselectedInquiryProgram] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Listen for Case A Google Maps Platform quota exceeded events
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Sync browser hash navigation (back/forward buttons)
  useEffect(() => {
    const onHashChange = () => {
      const next = readInitialPage();
      setCurrentPage(next);
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title dynamically per page for SEO & accessibility
  useEffect(() => {
    document.title = `${PAGE_LABELS[currentPage]} | Isra University, Islamabad Campus`;
  }, [currentPage]);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleInquireFromProgram = useCallback(
    (programTitle: string) => {
      setSelectedProgram(null);
      setPreselectedInquiryProgram(programTitle);
      navigate('admissions');
    },
    [navigate]
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage onNavigate={navigate} onSelectProgram={setSelectedProgram} />
        );
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'academics':
        return (
          <AcademicsPage onNavigate={navigate} onSelectProgram={setSelectedProgram} />
        );
      case 'departments':
        return (
          <DepartmentsPage
            onNavigate={navigate}
            onSelectProgram={setSelectedProgram}
          />
        );
      case 'admissions':
        return <AdmissionsPage preselectedProgram={preselectedInquiryProgram} />;
      case 'campus-life':
        return <CampusLifePage onNavigate={navigate} />;
      case 'facilities':
        return <FacilitiesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'news':
        return <NewsPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <HomePage onNavigate={navigate} onSelectProgram={setSelectedProgram} />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <ScrollProgressBar />
        <Navbar currentPage={currentPage} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <PageTransition pageKey={currentPage}>{renderPage()}</PageTransition>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <BackToTopButton />

        <ProgramModal
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onInquire={handleInquireFromProgram}
        />
      </div>
    </MotionConfig>
  );
}
