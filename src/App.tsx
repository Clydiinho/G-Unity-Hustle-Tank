import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TracksideSection from './components/TracksideSection';
import AboutSection from './components/AboutSection';
import MelbourneSection from './components/MelbourneSection';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import EventInfoPage from './components/EventInfoPage';
import GetTicketsPage from './components/GetTicketsPage';
import SponsorshipPage from './components/SponsorshipPage';
import AuthPage from './components/AuthPage';
import SubmitPitchPage from './components/SubmitPitchPage';
import Menu from './components/Menu';
import TermsPage from './components/TermsPage';
import PrivacyPage from './components/PrivacyPage';
import EventConditionsPage from './components/EventConditionsPage';
import HustleTankOverviewPage from './components/HustleTankOverviewPage';
import ContactPage from './components/ContactPage';
import Loader from './components/Loader';

export default function App() {
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Navigation & Page State Modals
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isEventInfoOpen, setIsEventInfoOpen] = useState(false);
  const [isTicketsOpen, setIsTicketsOpen] = useState(false);
  const [isSponsorshipOpen, setIsSponsorshipOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isPitchOpen, setIsPitchOpen] = useState(false);
  
  // Footer Page Modals
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isEventCondOpen, setIsEventCondOpen] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // Read User on Load
  useEffect(() => {
    const stored = localStorage.getItem('gunity_user');
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('gunity_user');
    setCurrentUser(null);
  };

  const handleNavigate = (target: 'about' | 'info' | 'pitch' | 'tickets' | 'sponsorship' | 'auth') => {
    if (target === 'about') setIsAboutOpen(true);
    if (target === 'info') setIsEventInfoOpen(true);
    if (target === 'pitch') setIsPitchOpen(true);
    if (target === 'tickets') setIsTicketsOpen(true);
    if (target === 'sponsorship') setIsSponsorshipOpen(true);
    if (target === 'auth') setIsAuthOpen(true);
  };

  const handleFooterNavigate = (target: 'terms' | 'privacy' | 'event-cond' | 'overview' | 'contact') => {
    if (target === 'terms') setIsTermsOpen(true);
    if (target === 'privacy') setIsPrivacyOpen(true);
    if (target === 'event-cond') setIsEventCondOpen(true);
    if (target === 'overview') setIsOverviewOpen(true);
    if (target === 'contact') setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen w-full bg-black flex flex-col font-sans uppercase text-white selection:bg-red-600 overflow-x-hidden min-w-[1024px]">
      {/* Initial Page Loader */}
      {isInitialLoading && <Loader onComplete={() => setIsInitialLoading(false)} />}

      {/* Main Grid Dashboard */}
      <div className="flex-1 flex flex-col gap-[2px] bg-neutral-900 border-[2px] border-neutral-900 m-[4px] min-h-[800px]">
        
        {/* Top Header / Nav Panel */}
        <Header 
          onMenuOpen={() => setIsMenuOpen(true)} 
          onAuthOpen={() => setIsAuthOpen(true)} 
          onSponsorshipOpen={() => setIsSponsorshipOpen(true)} 
          currentUser={currentUser} 
        />

        {/* Left Hero Panel with Overlay Ticker */}
        <HeroSection />

        {/* 4-Column Bottom Grid (Horizontally side-by-side) */}
        <div className="grid grid-cols-4 gap-[2px] bg-neutral-900 flex-1">
          <InfoSection onClick={() => setIsPitchOpen(true)} />
          <TracksideSection onClick={() => setIsEventInfoOpen(true)} />
          <AboutSection onClick={() => setIsAboutOpen(true)} />
          <MelbourneSection onClick={() => setIsTicketsOpen(true)} />
        </div>
      </div>

      {/* Slide-out navigation sidebar */}
      <Menu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        currentUser={currentUser}
        onNavigate={handleNavigate}
      />

      {/* Premium Overlay Modals */}
      <AboutPage isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <EventInfoPage isOpen={isEventInfoOpen} onClose={() => setIsEventInfoOpen(false)} />
      <GetTicketsPage isOpen={isTicketsOpen} onClose={() => setIsTicketsOpen(false)} />
      <SponsorshipPage isOpen={isSponsorshipOpen} onClose={() => setIsSponsorshipOpen(false)} />
      <SubmitPitchPage isOpen={isPitchOpen} onClose={() => setIsPitchOpen(false)} />
      <AuthPage 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        currentUser={currentUser} 
        onLogin={handleLogin} 
        onLogout={handleLogout} 
      />

      {/* Footer Pages Modals */}
      <TermsPage isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <PrivacyPage isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <EventConditionsPage isOpen={isEventCondOpen} onClose={() => setIsEventCondOpen(false)} />
      <HustleTankOverviewPage isOpen={isOverviewOpen} onClose={() => setIsOverviewOpen(false)} />
      <ContactPage isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      {/* Footer */}
      <Footer onLinkClick={handleFooterNavigate} />
    </div>
  );
}
