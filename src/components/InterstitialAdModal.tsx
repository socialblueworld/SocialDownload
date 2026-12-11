import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Sparkles, ShieldCheck, ArrowRight, Star, Eye } from 'lucide-react';

interface InterstitialCreative {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  destination: string;
  rating: number;
  reviews: string;
  tag: string;
  imageUrl: string;
}

const TEST_INTERSTITIAL_ADS: InterstitialCreative[] = [
  {
    id: 'ad_cloud_1',
    category: 'Google Cloud & AI Platform',
    title: 'Deploy Ultra-Fast Web Apps Worldwide with Google Cloud',
    subtitle: 'Official Google AdSense Interstitial Test Unit',
    description: 'Get $300 in free credits for new accounts. Scale effortlessly with global CDN, managed Kubernetes, and state-of-the-art AI infrastructure.',
    ctaText: 'Claim Free Credits',
    destination: 'https://cloud.google.com/free',
    rating: 4.9,
    reviews: '28.4K',
    tag: 'Sponsored • Google Cloud',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'ad_music_2',
    category: 'Media Streaming & Pro Tools',
    title: 'Experience Lossless HD Audio & 4K Video Streaming',
    subtitle: 'Google AdSense Vignette Ad Experience',
    description: 'Unlock millions of songs, offline playback, and high-fidelity video rendering with zero interruptions. Try 30-day trial today.',
    ctaText: 'Start Free Trial',
    destination: 'https://developers.google.com/admob',
    rating: 4.8,
    reviews: '19.2K',
    tag: 'Sponsored • Media Pro',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'ad_store_3',
    category: 'Mobile Apps & Utilities',
    title: 'Next-Gen 4K Media Player & File Manager for Android',
    subtitle: 'Google AdMob / AdSense Test Creative',
    description: 'Over 10 Million+ downloads. Supports MP4, MKV, FLAC, and background floating PiP mode with hardware acceleration.',
    ctaText: 'Install on Google Play',
    destination: 'https://play.google.com/store/apps',
    rating: 4.7,
    reviews: '84.6K',
    tag: 'Sponsored • App Utilities',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
  },
];

export function InterstitialAdModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [adIndex, setAdIndex] = useState(0);
  const [canClose, setCanClose] = useState(true);
  const [closeTimer, setCloseTimer] = useState(3);
  const [onCloseCallback, setOnCloseCallback] = useState<(() => void) | null>(null);

  const activeAd = TEST_INTERSTITIAL_ADS[adIndex];

  useEffect(() => {
    // Setup global window object for direct programmatic calls
    (window as any).interstitialAd = {
      show: (options?: { onClose?: () => void; immediate?: boolean; force?: boolean }) => {
        // Check cooldown to avoid annoying users if triggered in rapid succession
        const now = Date.now();
        const lastShown = Number(sessionStorage.getItem('last_interstitial_time') || '0');
        
        // If not forced and shown within last 6 seconds, bypass
        if (!options?.force && now - lastShown < 6000) {
          if (options?.onClose) options.onClose();
          return;
        }

        sessionStorage.setItem('last_interstitial_time', String(now));
        
        window.dispatchEvent(
          new CustomEvent('showInterstitialAd', {
            detail: {
              onClose: options?.onClose,
            },
          })
        );
      },
    };

    const handleShowEvent = (e: any) => {
      const detail = e.detail || {};
      setOnCloseCallback(() => detail.onClose || null);
      
      // Rotate ad
      const nextIndex = Math.floor(Math.random() * TEST_INTERSTITIAL_ADS.length);
      setAdIndex(nextIndex);
      setCloseTimer(3);
      setCanClose(true);
      setIsOpen(true);
    };

    window.addEventListener('showInterstitialAd', handleShowEvent);
    return () => {
      window.removeEventListener('showInterstitialAd', handleShowEvent);
      delete (window as any).interstitialAd;
    };
  }, []);

  // Timer countdown for close button
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen && closeTimer > 0) {
      timer = setInterval(() => {
        setCloseTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isOpen, closeTimer]);

  const handleDismiss = () => {
    setIsOpen(false);
    if (onCloseCallback) {
      onCloseCallback();
      setOnCloseCallback(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-[#0e121e] border border-indigo-500/30 shadow-2xl shadow-indigo-950/80 rounded-2xl w-full max-w-lg overflow-hidden flex flex-col relative text-left">
        
        {/* Top Header Bar with AdSense Branding and Close Button */}
        <div className="px-4 py-3 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wider flex items-center gap-1 shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              Ad
            </span>
            <span className="text-slate-300 text-xs font-semibold">Google AdSense • Vignette Ad</span>
          </div>

          <div className="flex items-center gap-2">
            {closeTimer > 0 ? (
              <span className="text-[11px] font-semibold text-slate-400 bg-slate-800/80 border border-slate-700/60 px-2 py-0.5 rounded-full">
                Skip in {closeTimer}s
              </span>
            ) : null}

            <button
              onClick={handleDismiss}
              className="p-1.5 text-slate-300 hover:text-white bg-slate-800 hover:bg-rose-600 rounded-lg transition-all flex items-center gap-1 text-xs font-bold shadow-sm"
              title="Close Ad"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline text-[11px]">Close</span>
            </button>
          </div>
        </div>

        {/* Ad Image / Banner Creative */}
        <div className="relative aspect-[16/9] sm:aspect-[2/1] w-full bg-slate-950 overflow-hidden group">
          <img
            src={activeAd.imageUrl}
            alt={activeAd.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e121e] via-[#0e121e]/30 to-transparent"></div>

          <div className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-amber-300 font-mono border border-white/10 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>AdSense Interstitial Unit</span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
            <span className="font-semibold text-amber-300 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
              {activeAd.category}
            </span>
            <div className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm text-amber-400 font-bold">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{activeAd.rating}</span>
              <span className="text-slate-400 font-normal">({activeAd.reviews})</span>
            </div>
          </div>
        </div>

        {/* Ad Content Description */}
        <div className="p-4 sm:p-5 flex flex-col gap-2.5">
          <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
            {activeAd.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
            {activeAd.description}
          </p>

          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 font-medium">
            <span>{activeAd.tag}</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Verified Advertiser
            </span>
          </div>
        </div>

        {/* Action Bottom Bar */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between gap-3">
          <button
            onClick={handleDismiss}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800/70 hover:bg-slate-800 transition-colors"
          >
            Continue to Site
          </button>

          <a
            href={activeAd.destination}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDismiss}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-400/20"
          >
            <span>{activeAd.ctaText}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
}
