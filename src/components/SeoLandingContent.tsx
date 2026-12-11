import React from 'react';
import { SeoRouteConfig } from '../lib/seoRoutes';
import { Language, PageView } from '../types';
import {
  CheckCircle2,
  Sparkles,
  Zap,
  ShieldCheck,
  HelpCircle,
  ArrowRight,
  Download,
  ChevronDown,
  Layers,
  Film,
  Youtube,
  HardDrive,
  FileCheck,
} from 'lucide-react';

interface SeoLandingContentProps {
  config: SeoRouteConfig;
  language: Language;
  onNavigate: (view: PageView, path: string) => void;
}

export const SeoLandingContent: React.FC<SeoLandingContentProps> = ({
  config,
  language,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube':
        return <Youtube className="w-4 h-4 text-red-500" />;
      case 'instagram':
        return <Film className="w-4 h-4 text-pink-500" />;
      case 'terabox':
        return <HardDrive className="w-4 h-4 text-sky-400" />;
      default:
        return <Download className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12 my-10 px-2 sm:px-4">
      {/* Visual Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
        <button
          onClick={() => onNavigate('home', '/')}
          className="hover:text-amber-300 transition-colors font-medium cursor-pointer"
        >
          Social Downloads
        </button>
        {config.breadcrumbs.map((crumb, idx) => (
          <React.Fragment key={idx}>
            <span className="text-slate-600">/</span>
            {idx === config.breadcrumbs.length - 1 ? (
              <span className="text-amber-300 font-bold" aria-current="page">
                {crumb.name}
              </span>
            ) : (
              <button
                onClick={() => onNavigate(config.pageView, crumb.path)}
                className="hover:text-slate-200 transition-colors cursor-pointer"
              >
                {crumb.name}
              </button>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Hero Overview Section for SEO */}
      <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 relative z-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/40 text-indigo-300 text-xs font-black">
              {getPlatformIcon(config.platform)}
              <span className="uppercase tracking-wide">{config.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {config.h1Title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {config.h2Subtitle || config.seoDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {config.keywords.slice(0, 5).map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300 font-medium"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Stats / Highlights */}
          <div className="w-full md:w-64 shrink-0 bg-[#070914] border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Tool Highlights
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Quality:</span>
                <span className="text-emerald-400 font-bold">1080p / Original</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Speed:</span>
                <span className="text-amber-400 font-bold">Direct CDN Stream</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-800/60">
                <span className="text-slate-400">Login:</span>
                <span className="text-indigo-400 font-bold">Not Required</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400">Cost:</span>
                <span className="text-emerald-400 font-bold">100% Free Always</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="space-y-6">
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Why Choose Our Downloader
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
            Premium Features for High-Speed Downloads
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {config.features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-2.5 transition-all hover:-translate-y-1 group"
            >
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:scale-110 transition-transform">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                {feat.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Step by step How to Download */}
      <section className="bg-[#080b18] border border-slate-800/90 rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-purple-400">
            Tutorial
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
            How to Download Using Social Downloads
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Follow these 3 quick steps to save your favorite media directly to your device storage:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="text-3xl font-black text-slate-800/80 absolute top-3 right-4 select-none">
              01
            </div>
            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs">
                1
              </span>
              <h4 className="text-sm font-bold text-white">Copy Link</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Open YouTube, Instagram, or TeraBox and copy the public URL or share link to your clipboard.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="text-3xl font-black text-slate-800/80 absolute top-3 right-4 select-none">
              02
            </div>
            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs">
                2
              </span>
              <h4 className="text-sm font-bold text-white">Paste & Analyze</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Paste the URL into the input field above and click Analyze. Our CDN server resolves the raw stream.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
            <div className="text-3xl font-black text-slate-800/80 absolute top-3 right-4 select-none">
              03
            </div>
            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs">
                3
              </span>
              <h4 className="text-sm font-bold text-white">Save to Device</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Select your preferred resolution (1080p, 720p, MP3) and click Download to save directly offline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Accordion + Schema) */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-amber-400">
            Frequently Asked Questions
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
            Got Questions About {config.shortName || 'Media Downloads'}?
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Answers to common questions regarding download quality, compatibility, and safety.
          </p>
        </div>

        <div className="space-y-3">
          {config.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-bold text-slate-200">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/40">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
