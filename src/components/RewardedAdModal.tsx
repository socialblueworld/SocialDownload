import React, { useEffect, useState, useRef } from 'react';
import { X, Play, ShieldCheck, Loader2, ExternalLink, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

// Official Google AdMob / AdSense Test Video Creatives (Interactive Media Ads - IMA SDK sample videos)
const TEST_ADS = [
  {
    title: 'Google AdMob / AdSense Sample Video Ad',
    brand: 'Google Ads (Official Test Unit)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    ctaText: 'Visit Advertiser',
    destination: 'https://admob.google.com/home/',
    rewardSeconds: 5,
  },
  {
    title: 'Mobile App Install Test Ad (Google Play)',
    brand: 'Google Play Store AdMob Test',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    ctaText: 'Install App (Test)',
    destination: 'https://play.google.com/store/apps',
    rewardSeconds: 6,
  },
  {
    title: 'Rewarded Gaming Brand Video (Test Ad)',
    brand: 'Interactive Media Test Ad Unit',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    ctaText: 'Learn More',
    destination: 'https://developers.google.com/admob/android/test-ads',
    rewardSeconds: 5,
  },
];

export function RewardedAdModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [callbacks, setCallbacks] = useState<{ onReward: () => void; onCloseEarly: () => void; purpose?: 'download' | 'play' } | null>(null);
  const [adState, setAdState] = useState<'loading' | 'playing' | 'rewarded'>('loading');
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeAd = TEST_ADS[currentAdIndex];

  useEffect(() => {
    (window as any).rewardedAd = {
      show: ({ onReward, onCloseEarly, purpose = 'download' }: { onReward: () => void; onCloseEarly: () => void; purpose?: 'download' | 'play' }) => {
        window.dispatchEvent(
          new CustomEvent('showRewardedAd', {
            detail: { onReward, onCloseEarly, purpose },
          })
        );
      },
    };

    const handleShowAd = (e: any) => {
      setCallbacks(e.detail);
      setIsOpen(true);
      setAdState('loading');
      
      // Pick random test ad creative
      const randomIndex = Math.floor(Math.random() * TEST_ADS.length);
      setCurrentAdIndex(randomIndex);
      setTimeLeft(TEST_ADS[randomIndex].rewardSeconds);

      setTimeout(() => {
        setAdState('playing');
      }, 700);
    };

    window.addEventListener('showRewardedAd', handleShowAd);
    return () => {
      window.removeEventListener('showRewardedAd', handleShowAd);
      delete (window as any).rewardedAd;
    };
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen && adState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isOpen && adState === 'playing' && timeLeft === 0) {
      setAdState('rewarded');
      // Give a brief visual feedback of reward granted then close & trigger download
      setTimeout(() => {
        setIsOpen(false);
        if (callbacks?.onReward) {
          callbacks.onReward();
        }
      }, 700);
    }
    return () => clearInterval(timer);
  }, [isOpen, adState, timeLeft, callbacks]);

  // Handle video auto-play when state changes to playing
  useEffect(() => {
    if (adState === 'playing' && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {
        // If autoplay with sound is blocked, fallback to mute and play
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => {});
        }
      });
    }
  }, [adState, currentAdIndex]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (adState !== 'rewarded') {
      if (callbacks?.onCloseEarly) callbacks.onCloseEarly();
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-4 animate-in fade-in">
      <div className="bg-[#0b0f19] border border-amber-500/30 shadow-2xl shadow-amber-500/10 rounded-2xl w-full max-w-lg overflow-hidden relative flex flex-col">
        {/* Ad Header / Info Bar */}
        <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider shadow-sm flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              Test Ad
            </span>
            <span className="text-slate-300 text-xs font-semibold">{activeAd.brand}</span>
          </div>
          
          <div className="flex items-center gap-2">
            {timeLeft > 0 ? (
              <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                Reward in <strong className="text-white text-xs">{timeLeft}s</strong>
              </span>
            ) : (
              <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Reward Granted
              </span>
            )}
            
            <button 
              onClick={handleClose} 
              className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ml-1"
              title="Close Ad (Cancel Reward)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Real Test Video Creative Container */}
        <div className="w-full aspect-video bg-black relative flex items-center justify-center overflow-hidden">
          {adState === 'loading' && (
            <div className="flex flex-col items-center gap-2.5 text-center p-4">
              <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
              <p className="text-slate-300 text-xs font-medium">Requesting Google Test Ad...</p>
            </div>
          )}

          <video
            ref={videoRef}
            src={activeAd.url}
            playsInline
            muted={isMuted}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              adState === 'playing' || adState === 'rewarded' ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Test Ad Watermark Overlay */}
          <div className="absolute top-2 left-2 pointer-events-none bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] text-amber-300 font-mono border border-amber-400/30">
            AdMob / AdSense Test Mode
          </div>

          {/* Reward Earned Overlay */}
          {adState === 'rewarded' && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2 animate-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <p className="text-white text-sm font-bold">Reward Verified!</p>
              <p className="text-xs text-slate-400">
                {callbacks?.purpose === 'play'
                  ? 'Starting HD video player...'
                  : 'Starting your direct download now...'}
              </p>
            </div>
          )}
        </div>

        {/* Ad Call To Action (CTA) & Interaction Area */}
        <div className="p-3.5 sm:p-4 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="w-full sm:w-auto text-left">
            <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">{activeAd.title}</h4>
            <p className="text-[11px] text-slate-400 line-clamp-1">Official Google Interactive Media Ads (IMA) Test Stream</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <a
              href={activeAd.destination}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-400/10 whitespace-nowrap"
            >
              <span>{activeAd.ctaText}</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={handleClose}
              className="px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all whitespace-nowrap"
            >
              Skip Ad
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

