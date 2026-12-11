import React, { useState, useEffect } from 'react';
import {
  Search,
  Clipboard,
  X,
  Loader2,
  AlertCircle,
  Film,
  Video,
  Image as ImageIcon,
  User,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Youtube,
  HardDrive,
  Music,
  Zap,
} from 'lucide-react';
import { PageView, Language } from '../types';
import { getTranslation } from '../locales';

interface SampleUrl {
  label: string;
  url: string;
}

interface DownloaderInputProps {
  url: string;
  setUrl: (url: string) => void;
  onSearch?: (inputUrl: string) => void;
  onFetch?: (inputUrl: string) => void;
  isLoading: boolean;
  error?: string | null;
  activePage?: PageView;
  setActivePage?: (page: PageView) => void;
  language: Language;
  placeholder?: string;
  buttonText?: string;
  sampleUrls?: SampleUrl[];
}

export const DownloaderInput: React.FC<DownloaderInputProps> = ({
  url,
  setUrl,
  onSearch,
  onFetch,
  isLoading,
  error,
  activePage = 'home',
  setActivePage,
  language,
  placeholder,
  buttonText,
  sampleUrls,
}) => {
  const t = getTranslation(language);
  const isHindi = language === 'hi';
  const isGujarati = language === 'gu';

  const [loadingStep, setLoadingStep] = useState<string>('');
  const [detectedType, setDetectedType] = useState<string | null>(null);

  // Progressive loading text cycle
  useEffect(() => {
    let timer1: any, timer2: any, timer3: any;
    if (isLoading) {
      setLoadingStep(isHindi ? 'लिंक जांच रहे हैं...' : isGujarati ? 'લિંક ચકાસી રહ્યા છીએ...' : 'Analyzing link...');
      timer1 = setTimeout(
        () => setLoadingStep(isHindi ? 'मीडिया विवरण खोज रहे हैं...' : isGujarati ? 'મીડિયા શોધી રહ્યા છીએ...' : 'Extracting HD media...'),
        800
      );
      timer2 = setTimeout(
        () => setLoadingStep(isHindi ? 'डाउनलोड लिंक तैयार हो रहा है...' : isGujarati ? 'ડાઉનલોડ લિંક તૈયાર થઈ રહી છે...' : 'Preparing direct download...'),
        1600
      );
    } else {
      setLoadingStep('');
    }
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isLoading, language]);

  // Real-time URL format & platform detector
  useEffect(() => {
    const trimmed = url.trim().toLowerCase();
    if (!trimmed) {
      setDetectedType(null);
      return;
    }

    if (trimmed.includes('youtube.com/shorts/') || trimmed.includes('/shorts/')) {
      setDetectedType('YouTube Shorts (Vertical HD)');
    } else if (trimmed.includes('youtube.com') || trimmed.includes('youtu.be')) {
      setDetectedType('YouTube Video (1080p / MP3)');
    } else if (trimmed.includes('/reel/') || trimmed.includes('/reels/')) {
      setDetectedType('Instagram Reel (1080p)');
    } else if (trimmed.includes('/p/')) {
      setDetectedType('Instagram Photo / Post');
    } else if (trimmed.includes('/tv/')) {
      setDetectedType('Instagram Video');
    } else if (trimmed.includes('/stories/highlights/') || trimmed.includes('/s/')) {
      setDetectedType('Instagram Highlight Story');
    } else if (trimmed.includes('/stories/')) {
      setDetectedType('Instagram Story (24h)');
    } else if (
      trimmed.includes('instagram.com') ||
      trimmed.includes('instagr.am') ||
      /^@?[a-z0-9._]{1,30}$/.test(trimmed)
    ) {
      setDetectedType('Instagram Profile DP & Media');
    } else if (
      trimmed.includes('terabox') ||
      trimmed.includes('1024tera') ||
      trimmed.includes('terasharelink') ||
      trimmed.includes('freeterabox') ||
      trimmed.includes('nephobox') ||
      trimmed.includes('4funbox')
    ) {
      setDetectedType('TeraBox Direct Link File');
    } else {
      setDetectedType('Media Link Detected');
    }
  }, [url]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
      }
    } catch {
      // ignore
    }
  };

  const handleClear = () => {
    setUrl('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim() && !isLoading) {
      const executeFetch = () => {
        if (typeof onSearch === 'function') {
          onSearch(url.trim());
        } else if (typeof onFetch === 'function') {
          onFetch(url.trim());
        }
      };

      if ((window as any).interstitialAd) {
        (window as any).interstitialAd.show({
          onClose: executeFetch,
        });
      } else {
        executeFetch();
      }
    }
  };

  // Platform-specific filter features
  const getSubFeatures = () => {
    if (activePage === 'home') {
      return [];
    }
    if (activePage === 'youtube') {
      return [
        { label: 'Videos (1080p/720p)', icon: Video, active: true },
        { label: 'Shorts (Vertical HD)', icon: Film, active: false },
        { label: 'Thumbnails (HD)', icon: ImageIcon, active: false },
        { label: 'MP3 Audio (320kbps)', icon: Music, active: false },
      ];
    }
    if (activePage === 'terabox') {
      return [
        { label: 'Video Stream & Download', icon: Video, active: true },
        { label: 'Large File Download', icon: HardDrive, active: false },
        { label: 'No App Needed', icon: ShieldCheck, active: false },
      ];
    }
    // Default Instagram
    return [
      { label: 'Reels (1080p)', icon: Film, id: 'reels' },
      { label: 'Videos', icon: Video, id: 'video' },
      { label: 'Photos & Carousels', icon: ImageIcon, id: 'photo' },
      { label: 'Profile DP', icon: User, id: 'dp' },
      { label: 'Stories', icon: Clock, id: 'stories' },
      { label: 'Highlights', icon: Sparkles, id: 'highlights' },
    ];
  };

  const getPlaceholder = () => {
    if (placeholder) return placeholder;
    if (activePage === 'youtube') {
      return isHindi
        ? 'यहाँ यूट्यूब वीडियो या शॉर्ट्स का लिंक पेस्ट करें (e.g. youtube.com/watch?v=... या youtu.be/...)'
        : isGujarati
        ? 'અહીં યુટ્યુબ વિડીયો કે શોર્ટ્સ લિંક પેસ્ટ કરો...'
        : 'Paste YouTube Video or Shorts URL (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...)';
    }
    if (activePage === 'terabox') {
      return isHindi
        ? 'यहाँ TeraBox या 1024Tera का शेयर लिंक पेस्ट करें (e.g. terabox.com/s/... या 1024tera.com/s/...)'
        : isGujarati
        ? 'અહીં TeraBox કે 1024Tera શેર લિંક પેસ્ટ કરો...'
        : 'Paste TeraBox / 1024Tera file link (e.g. https://terabox.com/s/... or 1024tera.com/s/...)';
    }
    if (activePage === 'dp') {
      return isHindi ? 'यूज़रनेम या प्रोफाइल लिंक डालें (e.g. @cristiano या instagram.com/cristiano)' : 'Enter public username or profile link (e.g. @username or instagram.com/username)';
    }
    if (activePage === 'home') {
      return isHindi
        ? 'YouTube, Instagram या TeraBox का कोई भी लिंक यहाँ पेस्ट करें...'
        : isGujarati
        ? 'YouTube, Instagram અથવા TeraBox લિંક પેસ્ટ કરો...'
        : 'Paste YouTube, Instagram, or TeraBox URL here...';
    }
    return isHindi
      ? 'पब्लिक इंस्टाग्राम रील, वीडियो, फोटो या स्टोरी का लिंक पेस्ट करें...'
      : isGujarati
      ? 'પબ્લિક ઇન્સ્ટાગ્રામ રીલ, વિડીયો કે ફોટો લિંક પેસ્ટ કરો...'
      : 'Paste public Instagram Reel, Video, Photo, or Story URL...';
  };

  const getButtonText = () => {
    if (isLoading) return loadingStep || 'Analyzing...';
    if (buttonText) return buttonText;
    if (activePage === 'youtube') return isHindi ? 'यूट्यूब लिंक निकालें' : isGujarati ? 'એનાલાઇઝ કરો' : 'Analyze YouTube';
    if (activePage === 'terabox') return isHindi ? 'TeraBox लिंक बाईपास' : isGujarati ? 'એનાલાઇઝ કરો' : 'Bypass & Download';
    return isHindi ? 'लिंक निकालें' : isGujarati ? 'એનાલાઇઝ કરો' : 'Analyze & Download';
  };

  const subFeatures = getSubFeatures();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-5">
      {/* Sub Feature Chips */}
      {subFeatures.length > 0 && (
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          {subFeatures.map((feat: any, idx) => {
            const Icon = feat.icon;
            const isSelected = feat.id ? activePage === feat.id : feat.active;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (feat.id && typeof setActivePage === 'function') {
                    setActivePage(feat.id as PageView);
                  }
                }}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 font-black shadow-amber-500/20 scale-105'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{feat.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Search Input Form */}
      <form onSubmit={handleSubmit} className="relative group">
        <div
          className={`relative rounded-3xl p-1.5 sm:p-2 bg-gradient-to-r ${
            activePage === 'youtube'
              ? 'from-red-500/40 via-purple-600/40 to-amber-400/40'
              : activePage === 'terabox'
              ? 'from-sky-500/40 via-blue-600/40 to-cyan-400/40'
              : 'from-pink-500/40 via-purple-600/40 to-amber-400/40'
          } border border-slate-700/80 shadow-2xl shadow-black/80`}
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#090b16] rounded-2xl p-2 sm:p-3">
            {/* Input Field Wrapper */}
            <div className="relative flex-1 flex items-center min-w-0">
              <input
                id="url-input"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={getPlaceholder()}
                disabled={isLoading}
                className="w-full bg-transparent text-white placeholder-slate-400/70 text-sm sm:text-base font-medium px-3 sm:px-4 py-2 sm:py-2.5 focus:outline-none"
                autoComplete="off"
                spellCheck="false"
              />

              {/* Paste & Clear Controls */}
              <div className="flex items-center gap-1.5 pr-2 shrink-0">
                {url ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    title={t.hero.btnClear}
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePaste}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-amber-300 hover:text-amber-200 border border-slate-700 text-xs font-bold transition-all"
                    title={t.hero.btnPaste}
                  >
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>{t.hero.btnPaste}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Action Analyze & Download Submit Button */}
            <button
              id="search-download-btn"
              type="submit"
              disabled={isLoading || !url.trim()}
              className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 rounded-xl font-black text-sm sm:text-base shadow-lg transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 ${
                activePage === 'youtube'
                  ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-red-600/30'
                  : activePage === 'terabox'
                  ? 'bg-gradient-to-r from-sky-500 via-blue-600 to-cyan-400 text-white shadow-sky-500/30'
                  : 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 shadow-amber-500/30'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{loadingStep || 'Analyzing...'}</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  <span>{getButtonText()}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Real-time Content Detection Pill */}
        {detectedType && !isLoading && (
          <div
            className={`flex items-center gap-2 mt-2 px-3 text-xs font-semibold animate-in fade-in ${
              detectedType.includes('Access Denied')
                ? 'text-rose-400'
                : 'text-amber-300'
            }`}
          >
            {detectedType.includes('Access Denied') ? (
              <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span>Detected: {detectedType}</span>
          </div>
        )}

        {/* Error Feedback Message */}
        {error && (
          <div className="mt-3 p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs sm:text-sm flex items-start gap-3 shadow-xl animate-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-rose-300">{error}</div>
              <div className="text-[11px] text-rose-300/80">
                {activePage === 'instagram'
                  ? 'Note: Private Instagram accounts or links requiring login are not supported.'
                  : 'Please verify the public URL format and try again.'}
              </div>
            </div>
          </div>
        )}

        {/* Quick Sample URLs if provided */}
        {sampleUrls && sampleUrls.length > 0 && (
          <div className="flex items-center gap-2 mt-3 flex-wrap justify-center sm:justify-start">
            <span className="text-xs text-slate-400 font-semibold">{isHindi ? 'त्वरित डेमो:' : 'Quick Demo:'}</span>
            {sampleUrls.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setUrl(sample.url);
                  if (typeof onSearch === 'function') {
                    onSearch(sample.url);
                  } else if (typeof onFetch === 'function') {
                    onFetch(sample.url);
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-[11px] font-medium text-amber-300 hover:text-white transition-all cursor-pointer"
              >
                {sample.label}
              </button>
            ))}
          </div>
        )}
      </form>

      {/* Public Media Safety Guarantee */}
      <div className="flex items-center justify-center gap-2 text-center text-xs text-slate-400 font-medium">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          {activePage === 'instagram'
            ? 'Only publicly accessible Instagram media is supported. No login or password required.'
            : activePage === 'youtube'
            ? 'Free high-speed downloads directly to your device storage. No account required.'
            : 'Direct link bypass without installing any app or logging into TeraBox.'}
        </span>
      </div>
    </div>
  );
};
