import React, { useState, useEffect } from 'react';
import { Copy, Search, Download, CheckCircle2, ShieldCheck, Film, Image as ImageIcon, User, Sparkles, ChevronDown } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../locales';

interface HowToDownloadProps {
  language: Language;
}

export const HowToDownload: React.FC<HowToDownloadProps> = ({ language }) => {
  const t = getTranslation(language);
  const [isOpen, setIsOpen] = useState(false);

  // Close on scroll behavior
  useEffect(() => {
    let scrollStartY = 0;

    const handleScroll = () => {
      if (!isOpen) return;
      if (scrollStartY === 0) scrollStartY = window.scrollY;

      // Close if scrolled more than 150px away from when it was opened
      if (Math.abs(window.scrollY - scrollStartY) > 150) {
        setIsOpen(false);
        scrollStartY = 0;
      }
    };

    if (isOpen) {
      scrollStartY = window.scrollY;
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  const steps = [
    {
      step: '1',
      title: t.howTo.step1Title,
      desc: t.howTo.step1Desc,
      icon: Copy,
      badge: 'Step 1',
      badgeColor: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    },
    {
      step: '2',
      title: t.howTo.step2Title,
      desc: t.howTo.step2Desc,
      icon: Search,
      badge: 'Step 2',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    },
    {
      step: '3',
      title: t.howTo.step3Title,
      desc: t.howTo.step3Desc,
      icon: Download,
      badge: 'Step 3',
      badgeColor: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
    },
  ];

  const features = [
    {
      title: 'Instagram Reels & Video',
      desc: 'Download high-definition 1080p MP4 videos with crystal clear original audio directly to your device storage.',
      icon: Film,
    },
    {
      title: 'Full Resolution Photos',
      desc: 'Save single photos or full multi-slide carousel albums in their original uncompressed resolution.',
      icon: ImageIcon,
    },
    {
      title: 'Public DP & Profile Zoom',
      desc: 'View and save full-size high-resolution profile avatars for any public creator account by username.',
      icon: User,
    },
    {
      title: '100% Free & No App Needed',
      desc: 'Works directly in Chrome, Safari, and Firefox. No app installation, no login credentials required.',
      icon: Sparkles,
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto my-12 px-4 sm:px-6">
      {/* Title / Toggle Button */}
      <div 
        className="text-center max-w-2xl mx-auto mb-6 cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
          Fast & Easy Guide
        </span>
        <div className="flex items-center justify-center gap-2 mt-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-amber-300 transition-colors">
            {t.howTo.title}
          </h2>
          <ChevronDown className={`w-6 h-6 sm:w-8 sm:h-8 text-amber-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
        <p className="text-indigo-200/80 text-sm mt-2 group-hover:text-indigo-100 transition-colors">
          {isOpen ? 'Scroll down to close or click to hide' : 'Click to view 3 simple steps'}
        </p>
      </div>

      {/* Expandable 3 Steps Wrapper */}
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[2500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 pb-8">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-3xl p-6 bg-[#0e0c2f]/90 border border-indigo-700/60 shadow-xl flex flex-col justify-between hover:border-amber-400/50 transition-all hover:scale-[1.02]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-black border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                    <span className="text-4xl font-black text-indigo-800/80 font-mono">
                      0{item.step}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-indigo-900/60 border border-indigo-700/60 text-amber-400 flex items-center justify-center mb-4 shadow-sm">
                    <Icon className="w-6 h-6 stroke-[2.5]" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-indigo-200/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-indigo-800/50 flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Instant & Secure</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feat, i) => {
          const FeatIcon = feat.icon;
          return (
            <div
              key={i}
              className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/50 hover:border-indigo-700 transition-colors"
            >
              <FeatIcon className="w-5 h-5 text-amber-400 mb-2.5" />
              <h4 className="text-sm font-bold text-white mb-1">{feat.title}</h4>
              <p className="text-xs text-indigo-200/70 leading-relaxed">{feat.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Public Content Policy Box */}
      <div className="mt-10 p-5 rounded-3xl bg-indigo-900/30 border border-indigo-700/60 flex flex-col sm:flex-row items-center gap-4 text-xs sm:text-sm text-indigo-200">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-1 text-center sm:text-left">
          <div className="font-bold text-white text-sm">
            Ethical & Public Content Guarantee
          </div>
          <p className="text-indigo-200/80 text-xs leading-relaxed">
            InstaGrabber exclusively processes publicly viewable media on Instagram. We strictly respect creator privacy, never bypass private accounts, never require user passwords, and never store personal user data.
          </p>
        </div>
      </div>
    </section>
  );
};
