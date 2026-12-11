import React, { useState } from 'react';
import { Sparkles, ExternalLink, ChevronDown, ChevronUp, ShieldCheck, X } from 'lucide-react';

export function StickyAnchorAd() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside 
      aria-label="Sponsored Advertisement"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none px-2 sm:px-4 pb-1 sm:pb-2"
    >
      <div className="w-full max-w-4xl bg-slate-900/95 border border-indigo-500/30 rounded-t-xl sm:rounded-xl shadow-2xl shadow-black/80 backdrop-blur-md overflow-hidden pointer-events-auto transition-all duration-300">
        
        {/* Top Mini Control Strip */}
        <div className="flex items-center justify-between px-3 py-1 bg-slate-950/80 border-b border-slate-800 text-[10px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 rounded text-[9px] uppercase tracking-wider">
              Ad
            </span>
            <span className="font-medium text-slate-300">Google AdSense • Anchor Banner (Test Unit)</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-0.5 px-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 flex items-center gap-1 transition-colors"
              title={isCollapsed ? 'Expand Ad' : 'Collapse Ad'}
            >
              {isCollapsed ? (
                <>
                  <span className="text-[10px]">Show</span>
                  <ChevronUp className="w-3 h-3" />
                </>
              ) : (
                <>
                  <span className="text-[10px]">Minimize</span>
                  <ChevronDown className="w-3 h-3" />
                </>
              )}
            </button>
            
            <button
              onClick={() => setIsVisible(false)}
              className="p-0.5 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-800 transition-colors ml-1"
              title="Close Banner"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Collapsible Banner Content */}
        {!isCollapsed && (
          <div className="p-2 sm:p-2.5 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left Brand / Icon */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-tr from-indigo-600 to-amber-500 flex items-center justify-center text-white shrink-0 shadow-md">
                <Sparkles className="w-5 h-5 text-amber-200" />
              </div>
              
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                    High-Speed Cloud Storage & Fast Media Converter
                  </h4>
                  <span className="hidden md:inline text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono">
                    AdChoices
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate hidden xs:block">
                  Save time with instant background conversions & 100% secure direct download links.
                </p>
              </div>
            </div>

            {/* Right Action CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <a
                href="https://developers.google.com/admob/android/banner"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all flex items-center gap-1 shadow-md shadow-amber-400/10 whitespace-nowrap"
              >
                <span>Learn More</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}

      </div>
    </aside>
  );
}
