import React, { useState, useEffect } from 'react';
import {
  Download,
  Globe,
  Film,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  Youtube,
  HardDrive,
  Home,
  ShieldCheck,
  Layers,
  Image,
  User,
  History,
  Play,
  FileText,
  Send,
} from 'lucide-react';
import { PageView, Language } from '../types';
import { getTranslation } from '../locales';

interface NavbarProps {
  activePage: PageView;
  setActivePage: (page: PageView, path?: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  language,
  setLanguage,
}) => {
  const t = getTranslation(language);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'youtube' | 'instagram' | 'terabox' | null>(null);
  const [openMobileSection, setOpenMobileSection] = useState<'youtube' | 'instagram' | 'terabox' | null>(null);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isHome = activePage === 'home';
  const isYouTube =
    activePage === 'youtube' ||
    activePage === 'shorts' ||
    activePage === 'thumbnail';
  const isTeraBox = activePage === 'terabox' || activePage === 'file';
  const isInstagram =
    activePage === 'instagram' ||
    activePage === 'reels' ||
    activePage === 'video' ||
    activePage === 'photo' ||
    activePage === 'dp' ||
    activePage === 'stories' ||
    activePage === 'highlights';

  const handleNavClick = (page: PageView, path?: string) => {
    setActivePage(page, path);
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getLangName = (lang: Language) => {
    if (lang === 'hi') return 'हिन्दी';
    if (lang === 'gu') return 'ગુજરાતી';
    return 'English';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#070810]/95 backdrop-blur-xl shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick('home', '/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              <Download className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent">
                  Social Downloads
                </span>
                <span className="px-2 py-0.5 text-[10px] font-black tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                  FAST HD
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium line-clamp-1">
                socialdownloads.com
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-2">
            {/* Home Link */}
            <button
              id="nav-home"
              onClick={() => handleNavClick('home', '/')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                isHome
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Home className={`w-4 h-4 ${isHome ? 'text-white' : 'text-amber-400'}`} />
              <span>{language === 'hi' ? 'होम' : language === 'gu' ? 'હોમ' : 'Home'}</span>
            </button>

            {/* YouTube Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('youtube')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                id="nav-youtube"
                onClick={() => handleNavClick('youtube', '/youtube/video-downloader')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isYouTube
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                <Youtube className={`w-4 h-4 ${isYouTube ? 'text-white' : 'text-red-400'}`} />
                <span>YouTube</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openDropdown === 'youtube' && (
                <div className="absolute top-full left-0 mt-1 w-56 rounded-2xl bg-[#0e101f] border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in">
                  <button
                    onClick={() => handleNavClick('youtube', '/youtube/video-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Play className="w-4 h-4 text-red-400" />
                    <div>
                      <div>Video Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">1080p, 4K & MP3</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('shorts', '/youtube/shorts-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Film className="w-4 h-4 text-rose-400" />
                    <div>
                      <div>Shorts Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">9:16 Vertical HD</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('thumbnail', '/youtube/thumbnail-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Image className="w-4 h-4 text-amber-400" />
                    <div>
                      <div>Thumbnail Grabber</div>
                      <div className="text-[10px] text-slate-400 font-normal">MaxRes 4K / HD JPG</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Instagram Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('instagram')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                id="nav-instagram"
                onClick={() => handleNavClick('reels', '/instagram/reels-downloader')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isInstagram
                    ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 text-white shadow-lg shadow-pink-600/30'
                    : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                <Film className={`w-4 h-4 ${isInstagram ? 'text-white' : 'text-pink-400'}`} />
                <span>Instagram</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openDropdown === 'instagram' && (
                <div className="absolute top-full left-0 mt-1 w-64 rounded-2xl bg-[#0e101f] border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in grid grid-cols-1 gap-1">
                  <button
                    onClick={() => handleNavClick('reels', '/instagram/reels-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Film className="w-4 h-4 text-pink-400" />
                    <div>
                      <div>Reels Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">HD with original audio</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('video', '/instagram/video-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Play className="w-4 h-4 text-purple-400" />
                    <div>
                      <div>Video Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">Post & IGTV videos</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('photo', '/instagram/photo-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Layers className="w-4 h-4 text-amber-400" />
                    <div>
                      <div>Photo & Carousel</div>
                      <div className="text-[10px] text-slate-400 font-normal">Multiple slides in JPG</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('dp', '/instagram/dp-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <User className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div>DP Downloader (Zoom)</div>
                      <div className="text-[10px] text-slate-400 font-normal">Full size profile picture</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('stories', '/instagram/stories-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <History className="w-4 h-4 text-rose-400" />
                    <div>
                      <div>Stories Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">Anonymous 24h story saver</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('highlights', '/instagram/highlights-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div>Highlights Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">Profile highlight folders</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* TeraBox Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('terabox')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                id="nav-terabox"
                onClick={() => handleNavClick('terabox', '/terabox/video-downloader')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  isTeraBox
                    ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-lg shadow-sky-600/30'
                    : 'bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                <HardDrive className={`w-4 h-4 ${isTeraBox ? 'text-white' : 'text-sky-400'}`} />
                <span>TeraBox</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openDropdown === 'terabox' && (
                <div className="absolute top-full left-0 mt-1 w-56 rounded-2xl bg-[#0e101f] border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in">
                  <button
                    onClick={() => handleNavClick('terabox', '/terabox/video-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <Play className="w-4 h-4 text-sky-400" />
                    <div>
                      <div>Video Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">Fast bypass streaming</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('file', '/terabox/file-downloader')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800 hover:text-white text-left transition-colors"
                  >
                    <FileText className="w-4 h-4 text-indigo-400" />
                    <div>
                      <div>File Downloader</div>
                      <div className="text-[10px] text-slate-400 font-normal">ZIP, APK, Cloud docs</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Tools - Telegram & Hamburger */}
          <div className="flex items-center gap-2.5">
            {/* Telegram Icon Button */}
            <a
              href="https://t.me/Goearning26"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0088cc]/10 hover:bg-[#0088cc]/20 border border-[#0088cc]/30 text-[#0088cc] transition-colors"
              title="Join Telegram"
            >
              <Send className="w-4 h-4 sm:w-4.5 sm:h-4.5 -ml-0.5" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0c16] border-b border-slate-800 px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-4">
          <button
            onClick={() => handleNavClick('home', '/')}
            className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold text-left transition-all ${
              isHome
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black'
                : 'bg-slate-900/90 text-slate-200 border border-slate-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Home className="w-4 h-4 text-amber-400" />
              <span>{language === 'hi' ? 'होम पेज' : language === 'gu' ? 'હોમ પેજ' : 'Home Page'}</span>
            </div>
          </button>

          {/* YouTube Section */}
          <div className="space-y-1">
            <button 
              onClick={() => setOpenMobileSection(openMobileSection === 'youtube' ? null : 'youtube')}
              className="w-full flex items-center justify-between px-2 py-1.5"
            >
              <div className="text-[11px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <Youtube className="w-3.5 h-3.5" />
                <span>YouTube Tools</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-red-400 transition-transform ${openMobileSection === 'youtube' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid grid-cols-1 gap-1 pl-2 overflow-hidden transition-all duration-300 ${openMobileSection === 'youtube' ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
              <button
                onClick={() => handleNavClick('youtube', '/youtube/video-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>YouTube Video (1080p)</span>
                <span className="text-[10px] text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full">MP4 / MP3</span>
              </button>
              <button
                onClick={() => handleNavClick('shorts', '/youtube/shorts-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>YouTube Shorts</span>
                <span className="text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">Vertical HD</span>
              </button>
              <button
                onClick={() => handleNavClick('thumbnail', '/youtube/thumbnail-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Thumbnail Grabber</span>
                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">4K JPG</span>
              </button>
            </div>
          </div>

          {/* Instagram Section */}
          <div className="space-y-1">
            <button 
              onClick={() => setOpenMobileSection(openMobileSection === 'instagram' ? null : 'instagram')}
              className="w-full flex items-center justify-between px-2 py-1.5"
            >
              <div className="text-[11px] font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>Instagram Tools</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-pink-400 transition-transform ${openMobileSection === 'instagram' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid grid-cols-1 gap-1 pl-2 overflow-hidden transition-all duration-300 ${openMobileSection === 'instagram' ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
              <button
                onClick={() => handleNavClick('reels', '/instagram/reels-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Instagram Reels</span>
                <span className="text-[10px] text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded-full">HD Audio</span>
              </button>
              <button
                onClick={() => handleNavClick('video', '/instagram/video-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Instagram Videos</span>
                <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">1080p</span>
              </button>
              <button
                onClick={() => handleNavClick('photo', '/instagram/photo-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Photos & Carousels</span>
                <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">Full Album</span>
              </button>
              <button
                onClick={() => handleNavClick('dp', '/instagram/dp-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>DP Downloader (Zoom)</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">Full DP</span>
              </button>
              <button
                onClick={() => handleNavClick('stories', '/instagram/stories-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Stories Saver</span>
                <span className="text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">Anonymous</span>
              </button>
              <button
                onClick={() => handleNavClick('highlights', '/instagram/highlights-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>Profile Highlights</span>
                <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">All Clips</span>
              </button>
            </div>
          </div>

          {/* TeraBox Section */}
          <div className="space-y-1">
            <button 
              onClick={() => setOpenMobileSection(openMobileSection === 'terabox' ? null : 'terabox')}
              className="w-full flex items-center justify-between px-2 py-1.5"
            >
              <div className="text-[11px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                <span>TeraBox Tools</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-sky-400 transition-transform ${openMobileSection === 'terabox' ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid grid-cols-1 gap-1 pl-2 overflow-hidden transition-all duration-300 ${openMobileSection === 'terabox' ? 'max-h-[500px] opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
              <button
                onClick={() => handleNavClick('terabox', '/terabox/video-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>TeraBox Video</span>
                <span className="text-[10px] text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full">Direct MP4</span>
              </button>
              <button
                onClick={() => handleNavClick('file', '/terabox/file-downloader')}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-xs font-bold text-slate-200"
              >
                <span>TeraBox Files & ZIP</span>
                <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">Direct Link</span>
              </button>
            </div>
          </div>

          {/* Language Selection */}
          <div className="space-y-1 pt-2 border-t border-slate-800/50">
            <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider px-2 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Language</span>
            </div>
            <div className="grid grid-cols-3 gap-2 px-2 mt-1">
              <button
                onClick={() => setLanguage('en')}
                className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                  language === 'en' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                  language === 'hi' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
                }`}
              >
                हिन्दी
              </button>
              <button
                onClick={() => setLanguage('gu')}
                className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                  language === 'gu' ? 'bg-indigo-600 text-white' : 'bg-slate-900 border border-slate-800 text-slate-300'
                }`}
              >
                ગુજરાતી
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 px-2">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Free & No Registration</span>
            </span>
          </div>
        </div>
      )}
    </header>
  );
};

