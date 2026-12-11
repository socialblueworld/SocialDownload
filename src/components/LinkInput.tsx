import React, { useState, useEffect } from 'react';
import {
  Link2,
  ClipboardPaste,
  X,
  ArrowRight,
  Loader2,
  Sparkles,
  Youtube,
  Instagram,
  Cloud,
  Video,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PlatformType, Language } from '../types';

interface LinkInputProps {
  url: string;
  setUrl: (val: string) => void;
  onFetch: (urlToFetch?: string) => void;
  isLoading: boolean;
  activeTab: PlatformType | 'all' | 'batch';
  language: Language;
  errorMessage?: string;
}

export const LinkInput: React.FC<LinkInputProps> = ({
  url,
  setUrl,
  onFetch,
  isLoading,
  activeTab,
  language,
  errorMessage,
}) => {
  const isHindi = language === 'hi';
  const [detected, setDetected] = useState<PlatformType>('unknown');

  // Detect platform as user types
  useEffect(() => {
    const val = url.toLowerCase().trim();
    if (!val) {
      setDetected('unknown');
      return;
    }
    if (val.includes('instagram.com') || val.includes('instagr.am')) {
      setDetected('instagram');
    } else if (val.includes('youtube.com') || val.includes('youtu.be')) {
      setDetected('youtube');
    } else if (
      val.includes('terabox') ||
      val.includes('1024tera') ||
      val.includes('nephobox') ||
      val.includes('4funbox') ||
      val.includes('terasharelink') ||
      val.includes('mirrobox')
    ) {
      setDetected('terabox');
    } else if (val.includes('tiktok.com')) {
      setDetected('tiktok');
    } else if (val.includes('facebook.com') || val.includes('fb.watch')) {
      setDetected('facebook');
    } else if (val.startsWith('http://') || val.startsWith('https://')) {
      setDetected('direct');
    } else {
      setDetected('unknown');
    }
  }, [url]);

  const handlePaste = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const clipText = await navigator.clipboard.readText();
        if (clipText) {
          setUrl(clipText.trim());
          onFetch(clipText.trim());
        }
      }
    } catch (err) {
      console.warn('Clipboard read error:', err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && url.trim() && !isLoading) {
      onFetch();
    }
  };

  const sampleLinks = [
    {
      label: isHindi ? 'यूट्यूब वीडियो / रील्स' : 'YouTube 1080p Video',
      icon: '🔴',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    },
    {
      label: isHindi ? 'यूट्यूब शॉर्ट्स' : 'YouTube Shorts',
      icon: '⚡',
      url: 'https://www.youtube.com/shorts/5eqzPqXW9y0',
    },
    {
      label: isHindi ? 'इंस्टाग्राम रील्स' : 'Instagram Reel',
      icon: '📸',
      url: 'https://www.instagram.com/reel/C3tQ7s1N8vx/',
    },
    {
      label: isHindi ? 'टेराबॉक्स लिंक' : 'TeraBox Cloud Link',
      icon: '📦',
      url: 'https://terabox.com/s/1xyzExampleFastLink99',
    },
  ];

  // Dynamic placeholder based on active tab
  const getPlaceholder = () => {
    if (activeTab === 'instagram') {
      return isHindi
        ? 'इंस्टाग्राम रील, फोटो या वीडियो का लिंक यहाँ पेस्ट करें (e.g. instagram.com/reel/...)'
        : 'Paste Instagram Reel, Video or Photo link here...';
    }
    if (activeTab === 'youtube') {
      return isHindi
        ? 'यूट्यूब वीडियो, शॉर्ट्स या म्यूजिक का लिंक यहाँ पेस्ट करें (e.g. youtube.com/watch?v=...)'
        : 'Paste YouTube Video, Shorts or Music link here...';
    }
    if (activeTab === 'terabox') {
      return isHindi
        ? 'टेराबॉक्स शेयर लिंक यहाँ पेस्ट करें (e.g. terabox.com/s/... ya 1024tera.com/s/...)'
        : 'Paste TeraBox share link here (e.g. terabox.com/s/...)';
    }
    return isHindi
      ? 'यहाँ Instagram, YouTube, TeraBox, TikTok या किसी भी वीडियो का लिंक पेस्ट करें...'
      : 'Paste any Instagram, YouTube, TeraBox, TikTok, or video link here...';
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Input container card */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-amber-400 to-fuchsia-500 rounded-3xl blur-xl opacity-45 group-hover:opacity-75 transition duration-500 group-focus-within:opacity-90"></div>

        <div className="relative bg-indigo-950/90 border border-indigo-500/40 rounded-3xl p-2 sm:p-3 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Input prefix icon / detected badge */}
            <div className="flex items-center gap-2 pl-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-900/80 border border-indigo-700/50 text-amber-400">
                {detected === 'instagram' && <Instagram className="w-5 h-5 text-pink-400 animate-pulse" />}
                {detected === 'youtube' && <Youtube className="w-5 h-5 text-red-400 animate-pulse" />}
                {detected === 'terabox' && <Cloud className="w-5 h-5 text-cyan-400 animate-pulse" />}
                {detected !== 'instagram' && detected !== 'youtube' && detected !== 'terabox' && (
                  <Link2 className="w-4 h-4 text-amber-400" />
                )}
              </div>
            </div>

            {/* URL Input */}
            <input
              id="media-url-input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={getPlaceholder()}
              disabled={isLoading}
              className="flex-1 bg-transparent text-white placeholder-indigo-300/60 px-3 py-3 text-sm sm:text-base focus:outline-none w-full font-medium"
            />

            {/* Clear & Paste helpers */}
            <div className="flex items-center gap-1.5 px-2">
              {url && (
                <button
                  id="clear-url-btn"
                  type="button"
                  onClick={() => setUrl('')}
                  className="p-2 rounded-xl text-indigo-300 hover:text-white hover:bg-indigo-900/60 transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                id="paste-clipboard-btn"
                type="button"
                onClick={handlePaste}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-900/80 hover:bg-indigo-800 text-indigo-100 hover:text-white border border-indigo-700/60 transition-all hover:scale-105 shadow-sm"
                title="Paste from clipboard"
              >
                <ClipboardPaste className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">{isHindi ? 'पेस्ट करें' : 'Paste'}</span>
              </button>
            </div>

            {/* Main Action Button */}
            <button
              id="fetch-download-btn"
              type="button"
              onClick={() => onFetch()}
              disabled={isLoading || !url.trim()}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-black text-sm sm:text-base shadow-xl transition-all ${
                isLoading || !url.trim()
                  ? 'bg-indigo-900/60 text-indigo-400/50 cursor-not-allowed border border-indigo-800/40'
                  : 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 shadow-amber-500/30 hover:scale-[1.03] active:scale-95'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-slate-950" />
                  <span className="text-slate-950">{isHindi ? 'विवरण ला रहे हैं...' : 'Fetching details...'}</span>
                </>
              ) : (
                <>
                  <span>{isHindi ? 'डाउनलोड करें' : 'Download Now'}</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
                </>
              )}
            </button>
          </div>

          {/* Platform detected indicator tag */}
          {detected !== 'unknown' && (
            <div className="mt-2 pt-2 border-t border-indigo-800/60 flex items-center justify-between text-xs text-indigo-200 px-2">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {isHindi ? 'पहचाना गया प्लेटफॉर्म:' : 'Detected Platform:'}{' '}
                  <strong className="text-amber-300 capitalize">{detected}</strong>
                </span>
              </div>
              <span className="text-[11px] text-emerald-300 font-bold bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                {isHindi ? '100% डायरेक्ट डाउनलोड समर्थित' : 'Fast Direct Download Ready'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Error display */}
      {errorMessage && (
        <div className="mt-3 p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs sm:text-sm flex items-start gap-2.5 backdrop-blur-md">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold text-rose-300">{isHindi ? 'त्रुटि (Error):' : 'Error:'}</p>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Quick Sample Links for 1-Click Testing */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-indigo-300/80 font-semibold mr-1">
          {isHindi ? 'टेस्ट लिंक आज़माएं:' : 'Try sample links:'}
        </span>
        {sampleLinks.map((sample, idx) => (
          <button
            key={idx}
            id={`sample-link-${idx}`}
            onClick={() => {
              setUrl(sample.url);
              onFetch(sample.url);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-100 hover:text-white border border-indigo-700/50 transition-all hover:scale-105 shadow-sm font-medium"
          >
            <span>{sample.icon}</span>
            <span>{sample.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
