import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { PlatformSelectionCards } from './components/PlatformSelectionCards';
import { DownloaderInput } from './components/DownloaderInput';
import { MediaResultCard } from './components/MediaResultCard';
import { YouTubeGuide } from './components/YouTubeGuide';
import { InstagramGuide } from './components/InstagramGuide';
import { TeraBoxGuide } from './components/TeraBoxGuide';
import { HowToDownload } from './components/HowToDownload';
import { FaqSection } from './components/FaqSection';
import { QrCodeModal } from './components/QrCodeModal';
import { RewardedAdModal } from './components/RewardedAdModal';
import { InterstitialAdModal } from './components/InterstitialAdModal';
import { StickyAnchorAd } from './components/StickyAnchorAd';
import { LegalModals } from './components/LegalModals';
import { Footer } from './components/Footer';
import { SeoLandingContent } from './components/SeoLandingContent';
import { MediaItem, PageView, Language } from './types';
import { extractMediaUrl } from './services/api';
import { getTranslation } from './locales';
import {
  SEO_ROUTES,
  matchRouteFromPath,
  matchRouteFromView,
  applySeoMetadata,
  SeoRouteConfig,
} from './lib/seoRoutes';
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Film,
  Zap,
  ArrowLeft,
  Youtube,
  HardDrive,
  Download,
  AlertCircle,
  Send,
} from 'lucide-react';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [activePage, setActivePage] = useState<PageView>('home');
  const [currentSeoRoute, setCurrentSeoRoute] = useState<SeoRouteConfig>(SEO_ROUTES.home);

  const [language, setLanguage] = useState<Language>('en');
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mediaResult, setMediaResult] = useState<MediaItem | null>(null);

  // Modals state
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'contact' | 'compliance' | null>(null);
  const [qrModal, setQrModal] = useState<{ isOpen: boolean; url: string; title: string }>({
    isOpen: false,
    url: '',
    title: '',
  });

  const t = getTranslation(language);
  const isHindi = language === 'hi';
  const isGujarati = language === 'gu';

  // Handle URL changes & popstate events
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
      const matched = matchRouteFromPath(path);
      setCurrentSeoRoute(matched);
      setActivePage(matched.pageView);
      applySeoMetadata(matched);
    };

    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Condition 1: Website open hote hi interstitial test ad (after short initial delay)
  // Condition 2: Browser refresh / minimize / tab return par ad trigger
  useEffect(() => {
    const initialTimer = setTimeout(() => {
      if ((window as any).interstitialAd) {
        (window as any).interstitialAd.show();
      }
    }, 1200);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if ((window as any).interstitialAd) {
          (window as any).interstitialAd.show();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      clearTimeout(initialTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Sync document title and metadata whenever currentSeoRoute changes
  useEffect(() => {
    applySeoMetadata(currentSeoRoute);
  }, [currentSeoRoute]);

  // Client-side router navigation (Condition 3: Trigger ad on section/category change)
  const navigate = (path: string, view?: PageView) => {
    const targetRoute = path ? matchRouteFromPath(path) : (view ? matchRouteFromView(view) : SEO_ROUTES.home);
    const resolvedPath = path || targetRoute.path;
    
    // Trigger interstitial ad when changing views/sections
    if ((window as any).interstitialAd && (activePage !== (view || targetRoute.pageView))) {
      (window as any).interstitialAd.show();
    }

    if (window.location.pathname !== resolvedPath) {
      window.history.pushState({}, '', resolvedPath);
    }
    
    setCurrentPath(resolvedPath);
    setCurrentSeoRoute(targetRoute);
    setActivePage(view || targetRoute.pageView);
    setUrl('');
    setMediaResult(null);
    setErrorMessage(null);
    applySeoMetadata(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPlatform = (platform: PageView, path?: string) => {
    if (path) {
      navigate(path, platform);
    } else {
      const targetRoute = matchRouteFromView(platform);
      navigate(targetRoute.path, platform);
    }
  };

  const isHome = activePage === 'home';
  const isYouTube =
    activePage === 'youtube' ||
    activePage === 'shorts' ||
    activePage === 'thumbnail' ||
    currentSeoRoute.platform === 'youtube';
  const isTeraBox =
    activePage === 'terabox' ||
    activePage === 'file' ||
    currentSeoRoute.platform === 'terabox';
  const isInstagram =
    activePage === 'instagram' ||
    activePage === 'reels' ||
    activePage === 'video' ||
    activePage === 'photo' ||
    activePage === 'dp' ||
    activePage === 'stories' ||
    activePage === 'highlights' ||
    currentSeoRoute.platform === 'instagram';

  // Helper to strictly detect platform from URL
  const getUrlPlatform = (rawUrl: string): 'youtube' | 'instagram' | 'terabox' | 'unsupported' => {
    const lower = rawUrl.toLowerCase().trim();
    if (!lower) return 'unsupported';

    if (
      lower.includes('youtube.com') ||
      lower.includes('youtu.be')
    ) {
      return 'youtube';
    }

    if (
      lower.includes('instagram.com') ||
      lower.includes('instagr.am') ||
      /^@?[a-zA-Z0-9._]{1,30}$/.test(lower)
    ) {
      return 'instagram';
    }

    if (
      lower.includes('terabox.com') ||
      lower.includes('1024tera.com') ||
      lower.includes('freeterabox.com') ||
      lower.includes('teraboxapp.com') ||
      lower.includes('nephobox.com') ||
      lower.includes('4funbox.com') ||
      lower.includes('mirrobox.com') ||
      lower.includes('momerybox.com') ||
      lower.includes('tibibox.com') ||
      lower.includes('terasharelink.com') ||
      lower.includes('terabox') ||
      lower.includes('1024tera')
    ) {
      return 'terabox';
    }

    return 'unsupported';
  };

  const handleFetchMedia = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;

    const trimmed = targetUrl.trim();
    const detectedPlatform = getUrlPlatform(trimmed);

    // 1. Check if the link is unsupported
    if (detectedPlatform === 'unsupported') {
      setMediaResult(null);
      setErrorMessage(
        isHindi
          ? '❌ Link Access Denied: यह लिंक अमान्य है। सिर्फ YouTube, Instagram और TeraBox के लिंक्स ही समर्थित हैं।'
          : isGujarati
          ? '❌ Link Access Denied: આ લિંક માન્ય નથી. માત્ર YouTube, Instagram અને TeraBox લિંક્સ જ સપોર્ટેડ છે.'
          : '❌ Link Access Denied: Unsupported link. Only YouTube, Instagram, and TeraBox links are allowed.'
      );
      return;
    }

    // 2. Strict Per-Page Cross-Validation
    if (isYouTube && detectedPlatform !== 'youtube') {
      setMediaResult(null);
      setErrorMessage(
        isHindi
          ? `❌ Link Access Denied: आप YouTube पेज पर हैं! आपने ${detectedPlatform.toUpperCase()} का लिंक डाला है। कृपया सिर्फ YouTube का लिंक डालें।`
          : isGujarati
          ? `❌ Link Access Denied: તમે YouTube પેજ પર છો! ${detectedPlatform.toUpperCase()} લિંક અહીં ન ચાલે. કૃપા કરીને માત્ર YouTube લિંક નાખો.`
          : `❌ Link Access Denied: You are on the YouTube page! You entered a ${detectedPlatform.toUpperCase()} link. Only YouTube links work here.`
      );
      return;
    }

    if (isInstagram && detectedPlatform !== 'instagram') {
      setMediaResult(null);
      setErrorMessage(
        isHindi
          ? `❌ Link Access Denied: आप Instagram पेज पर हैं! आपने ${detectedPlatform.toUpperCase()} का लिंक डाला है। कृपया सिर्फ Instagram का लिंक डालें।`
          : isGujarati
          ? `❌ Link Access Denied: તમે Instagram પેજ પર છો! ${detectedPlatform.toUpperCase()} લિંક અહીં ન ચાલે. કૃપા કરીને માત્ર Instagram લિંક નાખો.`
          : `❌ Link Access Denied: You are on the Instagram page! You entered a ${detectedPlatform.toUpperCase()} link. Only Instagram links work here.`
      );
      return;
    }

    if (isTeraBox && detectedPlatform !== 'terabox') {
      setMediaResult(null);
      setErrorMessage(
        isHindi
          ? `❌ Link Access Denied: आप TeraBox पेज पर हैं! आपने ${detectedPlatform.toUpperCase()} का लिंक डाला है। कृपया सिर्फ TeraBox का लिंक डालें।`
          : isGujarati
          ? `❌ Link Access Denied: તમે TeraBox પેજ પર છો! ${detectedPlatform.toUpperCase()} લિંક અહીં ન ચાલે. કૃપા કરીને માત્ર TeraBox લિંક નાખો.`
          : `❌ Link Access Denied: You are on the TeraBox page! You entered a ${detectedPlatform.toUpperCase()} link. Only TeraBox links work here.`
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await extractMediaUrl(trimmed);
      setMediaResult(result);
    } catch (err: any) {
      setErrorMessage(
        err.message || 'Link Access Denied: Sorry, this content is unavailable or cannot be accessed.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseSample = (sampleUrl: string) => {
    setUrl(sampleUrl);
    handleFetchMedia(sampleUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQr = (linkUrl: string, linkTitle: string) => {
    setQrModal({ isOpen: true, url: linkUrl, title: linkTitle });
  };

  const handleReset = () => {
    setMediaResult(null);
    setUrl('');
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-[#07080f] text-slate-100 selection:bg-purple-500 selection:text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Background ambient lighting effects */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed top-1/2 right-10 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 left-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      {/* Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={(page, path) => {
          navigate(path || '', page);
        }}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* ========================================================= */}
        {/* 1. HOME PAGE VIEW (Only 3 Main Platform Selection Cards)  */}
        {/* ========================================================= */}
        {isHome && (
          <div className="space-y-12 sm:space-y-16 animate-in fade-in duration-300">
            {/* Home Hero Header */}
            <div className="text-center max-w-3xl mx-auto pt-2 sm:pt-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-semibold mb-4 shadow-lg shadow-purple-950/40 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>
                  {isHindi
                    ? '100% फ्री एवं सुरक्षित मीडिया डाउनलोडर'
                    : isGujarati
                    ? '100% મફત અને સુરક્ષિત મીડિયા ડાઉનલોડર'
                    : '100% Free & Secure Public Media Downloader'}
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight sm:leading-tight">
                {isHindi ? (
                  <>
                    पब्लिक वीडियो, रील्स व फाइल्स{' '}
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                      1080p HD में डाउनलोड करें
                    </span>
                  </>
                ) : isGujarati ? (
                  <>
                    પબ્લિક વિડીયો, રીલ્સ અને ફાઇલ્સ{' '}
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                      1080p HD માં ડાઉનલોડ કરો
                    </span>
                  </>
                ) : (
                  <>
                    Social Downloads —{' '}
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                      Fast 1080p Media Saver
                    </span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="mt-4 text-sm sm:text-base text-slate-300/90 max-w-2xl mx-auto leading-relaxed">
                {isHindi
                  ? 'YouTube, Instagram या TeraBox का कोई भी लिंक नीचे पेस्ट करके तुरंत डाउनलोड करें:'
                  : isGujarati
                  ? 'YouTube, Instagram અથવા TeraBox લિંક પેસ્ટ કરીને તરત ડાઉનલોડ કરો:'
                  : 'Paste any YouTube, Instagram, or TeraBox link below for instant high-speed download:'}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 shadow-sm backdrop-blur-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>No Login Required</span>
                </span>
                <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 shadow-sm backdrop-blur-sm">
                  <Film className="w-3.5 h-3.5 text-pink-400" />
                  <span>1080p 60fps MP4</span>
                </span>
                <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 shadow-sm backdrop-blur-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>No Data Saved</span>
                </span>
                <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/40 text-amber-300 shadow-sm backdrop-blur-sm font-medium">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Direct Device Save</span>
                </span>
              </div>
            </div>

            {/* Universal Search Input right on Home page */}
            <div className="max-w-3xl mx-auto w-full">
              <DownloaderInput
                url={url}
                setUrl={setUrl}
                onSearch={handleFetchMedia}
                onFetch={handleFetchMedia}
                isLoading={isLoading}
                error={errorMessage}
                activePage={activePage}
                setActivePage={(view) => {
                  const r = matchRouteFromView(view);
                  navigate(r.path, view);
                }}
                placeholder={
                  isHindi
                    ? 'YouTube, Instagram या TeraBox लिंक यहाँ पेस्ट करें...'
                    : isGujarati
                    ? 'YouTube, Instagram અથવા TeraBox લિંક પેસ્ટ કરો...'
                    : 'Paste any YouTube, Instagram, or TeraBox URL here...'
                }
                buttonText={isHindi ? 'डाउनलोड करें' : isGujarati ? 'ડાઉનલોડ કરો' : 'Download Now'}
                language={language}
                sampleUrls={[
                  {
                    label: isHindi ? 'यूट्यूब डेमो' : 'YouTube Demo',
                    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                  },
                  {
                    label: isHindi ? 'इंस्टाग्राम रील डेमो' : 'Insta Reel Demo',
                    url: 'https://www.instagram.com/reel/C8XYZ123/',
                  },
                  {
                    label: isHindi ? 'TeraBox डेमो' : 'TeraBox Demo',
                    url: 'https://terabox.com/s/1demo-file-link',
                  },
                ]}
              />

              {/* Error Message */}
              {errorMessage && (
                <div className="mt-4 p-4 rounded-2xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-sm flex items-start gap-3 shadow-lg animate-in fade-in">
                  <span className="text-xl">⚠️</span>
                  <div>
                    <p className="font-bold">{isHindi ? 'डाउनलोड समस्या:' : 'Download Notice:'}</p>
                    <p className="mt-0.5 text-xs text-rose-300 leading-relaxed">{errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Media Result Card */}
              {mediaResult && (
                <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <MediaResultCard
                    item={mediaResult}
                    onReset={() => setMediaResult(null)}
                    language={language}
                  />
                </div>
              )}
            </div>

            {/* The 3 Prominent Platform Options Cards */}
            <PlatformSelectionCards
              onSelectPlatform={handleSelectPlatform}
              language={language}
            />

            {/* Step by Step Guide on How to Download */}
            <HowToDownload language={language} />

            {/* FAQ Accordion */}
            <FaqSection language={language} />
          </div>
        )}

        {/* ========================================================= */}
        {/* 2. DEDICATED YOUTUBE LANDING PAGES & DOWNLOADER           */}
        {/* ========================================================= */}
        {isYouTube && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Top Navigation Breadcrumb */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800">
              <button
                id="back-to-home-btn"
                onClick={() => navigate('/', 'home')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
                <span>{isHindi ? '← सभी प्लेटफ़ॉर्म' : '← All Platforms (Home)'}</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold">{isHindi ? 'टूल:' : 'Tool:'}</span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-black">
                  <Youtube className="w-3.5 h-3.5 text-red-500" />
                  <span>{currentSeoRoute.shortName || 'YouTube Downloader'}</span>
                </span>
              </div>
            </div>

            {/* YouTube Hero Banner with Dynamic H1 */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {currentSeoRoute.h1Title || (isHindi ? 'यूट्यूब वीडियो, शॉर्ट्स व MP3 डाउनलोडर' : 'YouTube Video & Shorts Downloader')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {currentSeoRoute.h2Subtitle || (isHindi
                  ? 'यूट्यूब वीडियो का लिंक नीचे पेस्ट करें और 1080p/720p MP4 वीडियो, वर्टिकल शॉर्ट्स या 320kbps MP3 ऑडियो डाउनलोड करें।'
                  : 'Paste any YouTube Video or Shorts link below to extract 1080p/720p MP4 videos, vertical Shorts, HD thumbnails, and MP3 audio.')}
              </p>
            </div>

            {/* URL Downloader Input */}
            <DownloaderInput
              url={url}
              setUrl={setUrl}
              onSearch={handleFetchMedia}
              isLoading={isLoading}
              error={errorMessage}
              activePage={activePage}
              setActivePage={(view) => {
                const r = matchRouteFromView(view);
                navigate(r.path, view);
              }}
              language={language}
            />

            {/* Media Result Card */}
            {mediaResult && (
              <MediaResultCard
                item={mediaResult}
                language={language}
                onOpenQr={handleOpenQr}
                onReset={handleReset}
              />
            )}

            {/* SEO Content Component for Google Rank */}
            <SeoLandingContent
              config={currentSeoRoute}
              language={language}
              onNavigate={(view, path) => navigate(path, view)}
            />

            {/* YouTube Features Guide & Demo */}
            <YouTubeGuide
              language={language}
              onUseSample={handleUseSample}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* 3. DEDICATED INSTAGRAM LANDING PAGES & DOWNLOADER         */}
        {/* ========================================================= */}
        {isInstagram && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Top Navigation Breadcrumb */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800">
              <button
                id="back-to-home-btn"
                onClick={() => navigate('/', 'home')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
                <span>{isHindi ? '← सभी प्लेटफ़ॉर्म' : '← All Platforms (Home)'}</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold">{isHindi ? 'टूल:' : 'Tool:'}</span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40 text-xs font-black">
                  <Film className="w-3.5 h-3.5 text-pink-400" />
                  <span>{currentSeoRoute.shortName || 'Instagram Downloader'}</span>
                </span>
              </div>
            </div>

            {/* Instagram Hero Banner with Dynamic H1 */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {currentSeoRoute.h1Title || (isHindi ? 'इंस्टाग्राम रील्स, फोटो व वीडियो डाउनलोडर' : 'Instagram Reels, Video & Photo Downloader')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {currentSeoRoute.h2Subtitle || (isHindi
                  ? 'पब्लिक इंस्टाग्राम रील्स, वीडियो, फोटोज, कैरोसेल पोस्ट, प्रोफाइल DP और स्टोरीज को 1-क्लिक में डाउनलोड करें।'
                  : 'Save public Instagram Reels in original 1080p quality, high-res photos, carousel albums, full-size profile avatars, and stories.')}
              </p>

              {/* Private notice */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-medium">
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>{isHindi ? 'नोट: प्राइवेट इंस्टाग्राम अकाउंट समर्थित नहीं हैं। केवल पब्लिक लिंक मान्य हैं।' : 'Notice: Private Instagram accounts are not supported. Only public links can be accessed.'}</span>
              </div>
            </div>

            {/* URL Downloader Input */}
            <DownloaderInput
              url={url}
              setUrl={setUrl}
              onSearch={handleFetchMedia}
              isLoading={isLoading}
              error={errorMessage}
              activePage={activePage}
              setActivePage={(view) => {
                const r = matchRouteFromView(view);
                navigate(r.path, view);
              }}
              language={language}
            />

            {/* Media Result Card */}
            {mediaResult && (
              <MediaResultCard
                item={mediaResult}
                language={language}
                onOpenQr={handleOpenQr}
                onReset={handleReset}
              />
            )}

            {/* SEO Content Component for Google Rank */}
            <SeoLandingContent
              config={currentSeoRoute}
              language={language}
              onNavigate={(view, path) => navigate(path, view)}
            />

            {/* Instagram Features Guide & Demo */}
            <InstagramGuide
              language={language}
              onUseSample={handleUseSample}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* 4. DEDICATED TERABOX LANDING PAGES & DOWNLOADER           */}
        {/* ========================================================= */}
        {isTeraBox && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Top Navigation Breadcrumb */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-800">
              <button
                id="back-to-home-btn"
                onClick={() => navigate('/', 'home')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-amber-400" />
                <span>{isHindi ? '← सभी प्लेटफ़ॉर्म' : '← All Platforms (Home)'}</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-semibold">{isHindi ? 'टूल:' : 'Tool:'}</span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-black">
                  <HardDrive className="w-3.5 h-3.5 text-sky-400" />
                  <span>{currentSeoRoute.shortName || 'TeraBox Link Bypass'}</span>
                </span>
              </div>
            </div>

            {/* TeraBox Hero Banner with Dynamic H1 */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                {currentSeoRoute.h1Title || (isHindi ? 'TeraBox डायरेक्ट लिंक बाईपास डाउनलोडर' : 'TeraBox Direct Link Bypass Downloader')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                {currentSeoRoute.h2Subtitle || (isHindi
                  ? 'TeraBox और 1024Tera शेयर लिंक से सीधे वीडियो स्ट्रीम करें और बिना ऐप डाउनलोड करें।'
                  : 'Fast stream bypass and direct CDN file downloads for TeraBox & 1024Tera without installing any app or registering an account.')}
              </p>
            </div>

            {/* URL Downloader Input */}
            <DownloaderInput
              url={url}
              setUrl={setUrl}
              onSearch={handleFetchMedia}
              isLoading={isLoading}
              error={errorMessage}
              activePage={activePage}
              setActivePage={(view) => {
                const r = matchRouteFromView(view);
                navigate(r.path, view);
              }}
              language={language}
            />

            {/* Media Result Card */}
            {mediaResult && (
              <MediaResultCard
                item={mediaResult}
                language={language}
                onOpenQr={handleOpenQr}
                onReset={handleReset}
              />
            )}

            {/* SEO Content Component for Google Rank */}
            <SeoLandingContent
              config={currentSeoRoute}
              language={language}
              onNavigate={(view, path) => navigate(path, view)}
            />

            {/* TeraBox Features Guide & Demo */}
            <TeraBoxGuide
              language={language}
              onUseSample={handleUseSample}
            />
          </div>
        )}
      </main>

      {/* Legal Modals */}
      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        language={language}
      />

      {/* Ad Modals & Sticky Units */}
      <RewardedAdModal />
      <InterstitialAdModal />
      <StickyAnchorAd />

      {/* QR Code Modal for Mobile Transfer */}
      <QrCodeModal
        isOpen={qrModal.isOpen}
        onClose={() => setQrModal({ isOpen: false, url: '', title: '' })}
        url={qrModal.url}
        title={qrModal.title}
        language={language}
      />

      {/* Footer */}
      <Footer
        setActivePage={(view) => {
          const r = matchRouteFromView(view);
          navigate(r.path, view);
        }}
        onNavigatePath={(path) => navigate(path)}
        onOpenLegal={setLegalModalType}
        language={language}
      />
    </div>
  );
}
