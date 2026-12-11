import React from 'react';
import { Download, ShieldCheck, Youtube, Film, HardDrive, Sparkles, ArrowRight } from 'lucide-react';
import { PageView, Language } from '../types';
import { getTranslation } from '../locales';
import { SEO_LANDING_PAGES } from '../lib/seoRoutes';

interface FooterProps {
  setActivePage: (page: PageView) => void;
  onNavigatePath?: (path: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms' | 'contact' | 'compliance') => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({
  setActivePage,
  onNavigatePath,
  onOpenLegal,
  language,
}) => {
  const t = getTranslation(language);

  const handleLinkClick = (path: string, view: PageView) => {
    if (onNavigatePath) {
      onNavigatePath(path);
    } else {
      setActivePage(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const youtubeTools = [
    { title: 'YouTube Video Downloader (1080p)', path: '/youtube/video-downloader', view: 'youtube' as PageView },
    { title: 'YouTube Shorts Downloader', path: '/youtube/shorts-downloader', view: 'shorts' as PageView },
    { title: 'YouTube Thumbnail Downloader', path: '/youtube/thumbnail-downloader', view: 'thumbnail' as PageView },
  ];

  const instagramTools = [
    { title: 'Instagram Video Downloader', path: '/instagram/video-downloader', view: 'video' as PageView },
    { title: 'Instagram Reels Downloader', path: '/instagram/reels-downloader', view: 'reels' as PageView },
    { title: 'Instagram Photo & Carousel', path: '/instagram/photo-downloader', view: 'photo' as PageView },
    { title: 'Instagram DP & Profile Downloader', path: '/instagram/dp-downloader', view: 'dp' as PageView },
    { title: 'Instagram Stories Downloader', path: '/instagram/stories-downloader', view: 'stories' as PageView },
    { title: 'Instagram Highlights Downloader', path: '/instagram/highlights-downloader', view: 'highlights' as PageView },
  ];

  const teraboxTools = [
    { title: 'TeraBox Video Downloader', path: '/terabox/video-downloader', view: 'terabox' as PageView },
    { title: 'TeraBox File & ZIP Downloader', path: '/terabox/file-downloader', view: 'file' as PageView },
  ];

  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#06070d] text-slate-300 mt-20 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div
              onClick={() => handleLinkClick('/', 'home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-amber-500 flex items-center justify-center shadow-lg shadow-purple-600/20 group-hover:scale-105 transition-transform">
                <Download className="w-5 h-5 text-white stroke-[2.5]" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-white via-slate-100 to-amber-300 bg-clip-text text-transparent">
                Social Downloads
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Social Downloads is the premier high-speed public media downloader for YouTube, Instagram, and TeraBox. Extract 1080p MP4 videos, vertical Shorts, HD Reels, photo carousels, full DP avatars, and bypass TeraBox download links.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-2 rounded-xl w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Free • No Login Needed • Public Media Only</span>
            </div>
          </div>

          {/* YouTube Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-400 flex items-center gap-1.5">
              <Youtube className="w-3.5 h-3.5" />
              <span>YouTube Tools</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              {youtubeTools.map((tool, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleLinkClick(tool.path, tool.view)}
                    className="hover:text-red-400 transition-colors text-left flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-red-400 transition-colors shrink-0" />
                    <span>{tool.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Instagram Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-pink-400 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" />
              <span>Instagram Tools</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              {instagramTools.map((tool, i) => (
                <li key={i}>
                  <button
                    onClick={() => handleLinkClick(tool.path, tool.view)}
                    className="hover:text-pink-400 transition-colors text-left flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-pink-400 transition-colors shrink-0" />
                    <span>{tool.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* TeraBox & Legal */}
          <div className="md:col-span-2 space-y-4">
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5" />
                <span>TeraBox Tools</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300 font-medium">
                {teraboxTools.map((tool, i) => (
                  <li key={i}>
                    <button
                      onClick={() => handleLinkClick(tool.path, tool.view)}
                      className="hover:text-sky-400 transition-colors text-left flex items-center gap-1.5 group"
                    >
                      <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-sky-400 transition-colors shrink-0" />
                      <span>{tool.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Legal Policies
              </h5>
              <ul className="space-y-1.5 text-xs text-slate-400 font-medium">
                <li>
                  <button
                    onClick={() => onOpenLegal('privacy')}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {t.legal.privacy}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenLegal('terms')}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {t.legal.terms}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenLegal('compliance')}
                    className="hover:text-amber-300 transition-colors"
                  >
                    Public Content Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onOpenLegal('contact')}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {t.legal.contact}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 text-[11px] text-slate-500 leading-relaxed space-y-2">
          <p>
            <strong>Disclaimer:</strong> Social Downloads is an educational utility designed for downloading public, user-owned, or copyright-free media. We do not host or store copyrighted media on our servers. All downloads are fetched directly from public third-party CDN endpoints to the user's local browser session. Users are responsible for complying with the respective platforms' terms of service and copyright laws.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-slate-600">
            <span>© {new Date().getFullYear()} Social Downloads (socialdownloads.com). All rights reserved.</span>
            <span>Fast, Secure & Anonymous Media Downloader</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
