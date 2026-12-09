import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Search, Menu, X, UserCheck, Lock } from 'lucide-react';
import { soundscape } from '../utils/audioSynth';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSearch: () => void;
  onOpenLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenLogin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    if (isAudioPlaying) {
      soundscape.stop();
      setIsAudioPlaying(false);
    } else {
      soundscape.play('ocean');
      setIsAudioPlaying(true);
    }
  };

  const navItems = [
    { id: 'home', label: 'HOME', path: '/' },
    { id: 'ideas', label: 'IDEAS', path: '/ideas' },
    { id: 'research', label: 'RESEARCH', path: '/research' },
    { id: 'books', label: 'BOOKS', path: '/books' },
    { id: 'media', label: 'MEDIA', path: '/media' },
    { id: 'about', label: 'ABOUT', path: '/about' },
    { id: 'contact', label: 'CONTACT', path: '/contact' },
  ];

  const handleNavClick = (id: string, path: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    try {
      window.history.pushState({}, '', path);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3 shadow-xl' : 'bg-[#07090e]/90 backdrop-blur-md py-3.5 sm:py-4 border-b border-white/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Single text element wordmark with dot */}
        <button
          onClick={() => handleNavClick('home', '/')}
          className="text-lg sm:text-xl xl:text-2xl font-black tracking-tighter text-white hover:text-blue-400 transition-colors uppercase font-display cursor-pointer flex items-center gap-0.5 group whitespace-nowrap shrink-0"
        >
          <span>UNCLE ZEIN</span>
          <span className="text-blue-500 group-hover:scale-125 transition-transform">.</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-xs font-mono-code tracking-wider uppercase">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id, item.path)}
              className={`transition-all py-1 cursor-pointer font-semibold whitespace-nowrap shrink-0 ${
                activeTab === item.id
                  ? 'text-blue-400 border-b-2 border-blue-500'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Actions + MASUK Button */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5 cursor-pointer shrink-0"
            title="Search Archives (Ctrl+K)"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Ambient Audio Soundscape */}
          <button
            onClick={toggleSound}
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 text-xs font-mono-code rounded-lg border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isAudioPlaying
                ? 'bg-blue-600/20 text-blue-300 border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                : 'text-slate-400 border-white/10 hover:text-white hover:border-slate-700 bg-black/40'
            }`}
            title="Toggle Ambient Audio Soundscape"
          >
            {isAudioPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                <span>SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>SOUND</span>
              </>
            )}
          </button>

          {/* PWA Install Button */}
          <PWAInstallButton variant="nav" />

          {/* MASUK / Member Button */}
          <button
            onClick={onOpenLogin}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-95 transition-all rounded-lg shadow-sm cursor-pointer font-mono-code tracking-wider whitespace-nowrap shrink-0"
          >
            <span>MASUK</span>
          </button>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5 shrink-0 cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-nav border-b border-white/10 px-4 sm:px-6 py-4 space-y-2 bg-[#07090e]/98 animate-fadeIn max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.path)}
                className={`block w-full text-left px-3 py-2.5 rounded-xl text-sm font-mono-code tracking-wider uppercase transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'text-blue-400 font-bold bg-blue-600/10 border border-blue-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile PWA Install Trigger */}
          <div className="pt-2">
            <PWAInstallButton variant="drawer" />
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onOpenSearch();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-xs font-mono-code text-slate-300 hover:text-white cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>CARI</span>
              </button>

              <button
                onClick={toggleSound}
                className={`sm:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono-code cursor-pointer ${
                  isAudioPlaying
                    ? 'bg-blue-600/20 text-blue-300 border-blue-500/40'
                    : 'text-slate-300 border-white/10 bg-white/5'
                }`}
              >
                {isAudioPlaying ? <Volume2 className="w-3.5 h-3.5 text-blue-400" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{isAudioPlaying ? 'SOUND ON' : 'SOUND'}</span>
              </button>
            </div>

            <button
              onClick={() => {
                onOpenLogin();
                setMobileMenuOpen(false);
              }}
              className="px-4 py-2 text-xs font-mono-code font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg cursor-pointer"
            >
              MASUK
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
