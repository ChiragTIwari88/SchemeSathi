import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useUserJourney, AppView } from '../../context/UserJourneyContext';
import { Language } from '../../types/i18n';
import { 
  Globe, 
  User, 
  Menu, 
  X, 
  ShieldCheck, 
  Compass, 
  FileCheck, 
  Users, 
  LayoutDashboard, 
  Layers,
  ArrowRight,
  LogOut
} from 'lucide-react';
import { Modal } from '../common/Modal';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { activeView, setActiveView, profile } = useUserJourney();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'howItWorks', label: t.nav.howItWorks },
    { id: 'results', label: t.nav.schemes },
    { id: 'compare', label: t.nav.compare },
    { id: 'readiness', label: t.nav.readiness },
    { id: 'partners', label: t.nav.partners },
    { id: 'journey', label: t.nav.myJourney },
  ];

  const handleNavClick = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo & Tagline */}
            <div 
              className="flex items-center gap-3 cursor-pointer select-none group"
              onClick={() => handleNavClick('home')}
            >
              {/* Custom SVG Logo */}
              <div className="w-12 h-12 rounded-xl bg-navy-900 flex items-center justify-center p-2 shadow-md group-hover:scale-105 transition-transform duration-200">
                <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                  <path d="M14 12C14 10.8954 14.8954 10 16 10H28L36 18V36C36 37.1046 35.1046 38 34 38H16C14.8954 38 14 37.1046 14 36V12Z" fill="#1E3A8A" opacity="0.4"/>
                  <path d="M17 15H25" stroke="#FF9933" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M17 19H31" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M17 23H28" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 32C12 30 16 28 20 28C22.5 28 25 29.5 26.5 31.5L28 33.5C29 35 31.5 35 33 34C34.5 33 36 33.5 36 35C36 37.5 31 40 25 40C18 40 12 36 12 32Z" fill="#38BDF8"/>
                  <circle cx="34" cy="14" r="4" fill="#10B981"/>
                  <path d="M32.5 14L33.5 15L35.5 13" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-navy-900 tracking-tight font-sans">
                    Scheme<span className="text-blue-600">Sathi</span>
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wide border border-emerald-300">
                    GOVT AI
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                  {t.brand.tagline}
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 shadow-xs'
                        : 'text-slate-600 hover:text-navy-900 hover:bg-slate-100/70'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Side Tools: Language & Profile / Admin */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Language Selector Dropdown */}
              <div className="relative flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200 text-xs font-semibold text-slate-700">
                <Globe className="w-3.5 h-3.5 text-slate-500 ml-1 mr-1" />
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded transition-colors ${language === 'en' ? 'bg-white text-navy-900 shadow-xs font-bold' : 'hover:text-navy-900'}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-2 py-1 rounded transition-colors ${language === 'hi' ? 'bg-white text-navy-900 shadow-xs font-bold' : 'hover:text-navy-900'}`}
                >
                  हिन्दी
                </button>
                <button
                  onClick={() => setLanguage('mr')}
                  className={`px-2 py-1 rounded transition-colors ${language === 'mr' ? 'bg-white text-navy-900 shadow-xs font-bold' : 'hover:text-navy-900'}`}
                >
                  मराठी
                </button>
              </div>

              {/* Admin Portal Shortcut */}
              <button
                onClick={() => handleNavClick('admin')}
                className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  activeView === 'admin'
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                }`}
                title="Admin Scheme & Rules Console"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden xl:inline">{t.nav.admin}</span>
              </button>

              {/* Login / Profile Button */}
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-sm font-semibold shadow-xs transition-colors"
              >
                <User className="w-4 h-4" />
                <span>{profile.name.split(' ')[0]}</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setProfileModalOpen(true)}
                className="p-2 rounded-lg bg-slate-100 text-slate-700"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase">Select Language:</span>
              <div className="flex gap-1 text-xs">
                {(['en', 'hi', 'mr'] as Language[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLanguage(l)}
                    className={`px-3 py-1 rounded-md font-semibold ${language === l ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-700'}`}
                  >
                    {l === 'en' ? 'English' : l === 'hi' ? 'हिन्दी' : 'मराठी'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
                    activeView === item.id ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
              <button
                onClick={() => handleNavClick('admin')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  activeView === 'admin' ? 'bg-navy-900 text-white' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{t.nav.admin}</span>
                <LayoutDashboard className="w-4 h-4 text-slate-400" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Profile & Beneficiary Modal */}
      <Modal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        title="Beneficiary Profile"
        subtitle="Active user details used for AI eligibility cross-referencing"
      >
        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-3 bg-blue-50/80 p-4 rounded-xl border border-blue-200">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
              {profile.name.charAt(0)}
            </div>
            <div>
              <h4 className="font-bold text-navy-900 text-base">{profile.name}</h4>
              <p className="text-xs text-slate-600">Category: <strong className="text-navy-900">{profile.category}</strong> | Age: {profile.age} Yrs</p>
              <p className="text-xs text-slate-600">Location: {profile.district}, {profile.state}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Annual Family Income</span>
              <span className="font-bold text-slate-900 text-sm">₹{(profile.annualFamilyIncome / 100000).toFixed(1)} Lakh</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Funding Required</span>
              <span className="font-bold text-slate-900 text-sm">₹{(profile.fundingNeeded / 100000).toFixed(2)} Lakh</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Assistance Purpose</span>
              <span className="font-bold text-slate-900 text-sm capitalize">{profile.purpose.replace('_', ' ')}</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
              <span className="text-slate-500 block">Business / Trade</span>
              <span className="font-bold text-slate-900 text-sm">{profile.businessType || 'General Enterprise'}</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              onClick={() => {
                setProfileModalOpen(false);
                setActiveView('finder');
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors"
            >
              Modify Profile in Scheme Finder
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};
