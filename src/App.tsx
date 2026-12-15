import { useEffect, useState } from 'react';
import {
  List,
  X,
  LinkedinLogo,
  InstagramLogo,
  IdentificationCard,
} from '@phosphor-icons/react';
import { defaultProfileData, type ProfileData } from './data/profileData';
import { SamarkandTopTrim, SamarkandMajolicaStar } from './components/SamarkandMotif';
import { OverviewPage } from './components/OverviewPage';
import { AboutPage } from './components/AboutPage';
import { ExperiencePage } from './components/ExperiencePage';
import { DocumentsPage } from './components/DocumentsPage';
import { ContactPage } from './components/ContactPage';
import { CustomTabPage } from './components/CustomTabPage';
import { ContentManagerModal } from './components/ContentManagerModal';

const STORAGE_KEY = 'begaim_kaibyldaeva_profile_v2';

const CORE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'documents', label: 'Documents' },
  { id: 'contact', label: 'Contact' },
] as const;

export function App() {
  const [profileData, setProfileData] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultProfileData, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default
    }
    return defaultProfileData;
  });

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [managerOpen, setManagerOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('manage') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setManagerOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profileData));
    } catch {
      // Ignore storage quota errors
    }
  }, [profileData]);

  const allNavTabs = [
    ...CORE_TABS,
    ...profileData.customTabs.map((t) => ({ id: t.id, label: t.label })),
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCustomTab = profileData.customTabs.find((t) => t.id === activeTab);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white text-[#0C2333]">
      {/* Architectural Samarkand glazed ceramic top strip */}
      <SamarkandTopTrim />

      {/* Single-line sticky navigation (height 72px) */}
      <header className="sticky top-0 z-40 h-[72px] border-b border-[#DCE7EC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="flex items-center gap-2.5 text-left"
          >
            <SamarkandMajolicaStar size={24} />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-semibold tracking-wide text-[#0C2333] sm:text-2xl">
                BEGAIM KAIBYLDAEVA
              </span>
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E8A91] sm:inline">
                {profileData.name.credential}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {allNavTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#EBF7F8] font-semibold text-[#124E78]'
                      : 'text-[#425B6B] hover:bg-[#F7FAFB] hover:text-[#0C2333]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-[#0C2333] hover:bg-[#F7FAFB] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-[#DCE7EC] bg-white px-6 py-4 shadow-lg lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {allNavTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigate(tab.id)}
                    className={`rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#EBF7F8] font-semibold text-[#124E78]'
                        : 'text-[#425B6B] hover:bg-[#F7FAFB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewPage data={profileData} onNavigate={handleNavigate} />
        )}
        {activeTab === 'about' && <AboutPage data={profileData} />}
        {activeTab === 'experience' && <ExperiencePage data={profileData} />}
        {activeTab === 'documents' && <DocumentsPage data={profileData} />}
        {activeTab === 'contact' && <ContactPage data={profileData} />}
        {activeCustomTab && (
          <CustomTabPage tab={activeCustomTab} onOpenManager={() => setManagerOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <footer className="samarkand-girih-soft border-t border-[#DCE7EC]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <SamarkandMajolicaStar size={22} />
              <p className="font-display text-xl font-semibold text-[#0C2333]">
                {profileData.name.full}
              </p>
            </div>
            <p className="mt-1 text-xs text-[#425B6B]">
              International Arbitrator ({profileData.name.credential}) · LegalTech, Cybersecurity &amp; IT Law
            </p>
            <p className="mt-2 text-xs text-[#6B8594]">
              &copy; {new Date().getFullYear()} Begaim Kaibyldaeva. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profileData.contact.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-3 py-2 text-xs font-semibold text-[#124E78] transition hover:border-[#124E78]"
            >
              <LinkedinLogo size={16} weight="fill" />
              LinkedIn
            </a>
            <a
              href={profileData.contact.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-3 py-2 text-xs font-semibold text-[#0E8A91] transition hover:border-[#0E8A91]"
            >
              <InstagramLogo size={16} weight="regular" />
              Instagram
            </a>
            <a
              href={profileData.contact.social.orcid}
              target="_blank"
              rel="noreferrer"
              aria-label="ORCID"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-3 py-2 text-xs font-semibold text-[#14735D] transition hover:border-[#14735D]"
            >
              <IdentificationCard size={16} weight="duotone" />
              ORCID
            </a>
          </div>
        </div>
        <SamarkandTopTrim />
      </footer>

      {/* Extensible Content & Tab Manager */}
      <ContentManagerModal
        isOpen={managerOpen}
        onClose={() => setManagerOpen(false)}
        data={profileData}
        onUpdate={setProfileData}
        onReset={() => {
          setProfileData(defaultProfileData);
          if (!CORE_TABS.some((t) => t.id === activeTab)) {
            setActiveTab('overview');
          }
        }}
      />
    </div>
  );
}

export default App;
