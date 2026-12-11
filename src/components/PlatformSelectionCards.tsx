import React from 'react';
import {
  Youtube,
  Film,
  HardDrive,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Zap,
  Image as ImageIcon,
  User,
  Clock,
  Layers,
  ShieldCheck,
  Video,
  FileText,
} from 'lucide-react';
import { PageView, Language } from '../types';

interface PlatformSelectionCardsProps {
  onSelectPlatform: (platform: PageView, path?: string) => void;
  language: Language;
}

export const PlatformSelectionCards: React.FC<PlatformSelectionCardsProps> = ({
  onSelectPlatform,
  language,
}) => {
  const isHindi = language === 'hi';
  const isGujarati = language === 'gu';

  const platforms = [
    {
      id: 'youtube' as PageView,
      defaultPath: '/youtube/video-downloader',
      title: 'YouTube',
      subtitle: isHindi
        ? 'वीडियो • शॉर्ट्स • थंबनेल • MP3'
        : isGujarati
        ? 'વિડીયો • શોર્ટ્સ • થમ્બનેલ • MP3'
        : 'Videos • Shorts • Thumbnails',
      badge: '1080p Full HD & MP3',
      description: isHindi
        ? 'यूट्यूब के फुल एचडी 1080p/720p वीडियो, शॉर्ट्स, एचडी थंबनेल और 320kbps MP3 ऑडियो आसानी से डाउनलोड करें।'
        : isGujarati
        ? 'યુટ્યુબના 1080p ફૂલ એચડી વિડીયો, શોર્ટ્સ, એચડી થમ્બનેલ અને 320kbps MP3 ઓડિયો ડાઉનલોડ કરો.'
        : 'Download YouTube videos in 1080p Full HD, vertical Shorts, crisp thumbnails, and crystal clear 320kbps MP3 audio.',
      subtools: [
        { id: 'youtube' as PageView, path: '/youtube/video-downloader', label: 'Video Downloader (1080p/4K)', icon: Video },
        { id: 'shorts' as PageView, path: '/youtube/shorts-downloader', label: 'Shorts Downloader (Vertical)', icon: Film },
        { id: 'thumbnail' as PageView, path: '/youtube/thumbnail-downloader', label: 'Thumbnail Downloader (4K JPG)', icon: ImageIcon },
      ],
      icon: Youtube,
      accentColor: 'from-red-500 via-rose-500 to-amber-500',
      borderGlow: 'border-red-500/40 hover:border-red-400 group-hover:shadow-red-500/20',
      bgGradient: 'from-red-950/40 via-[#0d0f22]/90 to-[#070814]',
      badgeBg: 'bg-red-500/20 text-red-300 border-red-500/40',
      buttonBg: 'bg-gradient-to-r from-red-600 via-rose-600 to-red-500 text-white shadow-red-600/30',
      btnText: isHindi ? 'यूट्यूब डाउनलोडर खोलें' : isGujarati ? 'યુટ્યુબ ડાઉનલોડર ખોલો' : 'Open YouTube Downloader',
    },
    {
      id: 'instagram' as PageView,
      defaultPath: '/instagram/video-downloader',
      title: 'Instagram',
      subtitle: isHindi
        ? 'रील्स • वीडियो • फोटो • DP • स्टोरीज • हाइलाइट्स'
        : isGujarati
        ? 'રીલ્સ • વિડીયો • ફોટો • DP • સ્ટોરીઝ • હાઇલાઇટ્સ'
        : 'Reels • Videos • Photos • DP • Stories • Highlights',
      badge: 'Reels & HD Media',
      description: isHindi
        ? 'पब्लिक इंस्टाग्राम रील्स, वीडियो, फोटोज, कैरोसेल एल्बम, फुल-साइज प्रोफाइल DP और स्टोरीज डाउनलोड करें।'
        : isGujarati
        ? 'પબ્લિક ઇન્સ્ટાગ્રામ રીલ્સ, વિડીયો, ફોટા, કેરોસેલ, પ્રોફાઇલ DP અને સ્ટોરીઝ સરળતાથી ડાઉનલોડ કરો.'
        : 'Save public Instagram Reels in original 1080p, videos, photo carousels, full-size DP avatars, stories, and highlights.',
      subtools: [
        { id: 'reels' as PageView, path: '/instagram/reels-downloader', label: 'Reels Downloader (HD Audio)', icon: Film },
        { id: 'video' as PageView, path: '/instagram/video-downloader', label: 'Video Downloader (1080p)', icon: Video },
        { id: 'photo' as PageView, path: '/instagram/photo-downloader', label: 'Photo & Carousel (JPG)', icon: Layers },
        { id: 'dp' as PageView, path: '/instagram/dp-downloader', label: 'DP Downloader (Full HD Zoom)', icon: User },
        { id: 'stories' as PageView, path: '/instagram/stories-downloader', label: 'Stories Downloader (Anonymous)', icon: Clock },
        { id: 'highlights' as PageView, path: '/instagram/highlights-downloader', label: 'Highlights Downloader', icon: Sparkles },
      ],
      icon: Film,
      accentColor: 'from-pink-500 via-purple-600 to-amber-400',
      borderGlow: 'border-pink-500/40 hover:border-pink-400 group-hover:shadow-pink-500/20',
      bgGradient: 'from-pink-950/40 via-[#100d28]/90 to-[#070814]',
      badgeBg: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
      buttonBg: 'bg-gradient-to-r from-pink-600 via-purple-600 to-amber-500 text-white shadow-pink-600/30',
      btnText: isHindi ? 'इंस्टाग्राम डाउनलोडर खोलें' : isGujarati ? 'ઇન્સ્ટાગ્રામ ડાઉનલોડર ખોલો' : 'Open Instagram Downloader',
    },
    {
      id: 'terabox' as PageView,
      defaultPath: '/terabox/video-downloader',
      title: 'TeraBox',
      subtitle: isHindi
        ? 'वीडियो • फाइल्स'
        : isGujarati
        ? 'વિડીયો • ફાઇલ્સ'
        : 'Videos • Files',
      badge: 'Fast Link Bypass',
      description: isHindi
        ? 'TeraBox और 1024Tera फाइल्स को बिना ऐप डाउनलोड किए और बिना लॉगिन किए डायरेक्ट लिंक से डाउनलोड करें।'
        : isGujarati
        ? 'TeraBox અને 1024Tera ફાઇલોને કોઈપણ એપ્લિકેશન ઇન્સ્ટોલ કર્યા વગર ડાયરેક્ટ ડાઉનલોડ કરો.'
        : 'Direct CDN link extraction and high-speed download bypass for TeraBox & 1024Tera without installing the app.',
      subtools: [
        { id: 'terabox' as PageView, path: '/terabox/video-downloader', label: 'TeraBox Video Downloader', icon: Video },
        { id: 'file' as PageView, path: '/terabox/file-downloader', label: 'TeraBox File & ZIP Downloader', icon: FileText },
      ],
      icon: HardDrive,
      accentColor: 'from-sky-500 via-blue-600 to-cyan-400',
      borderGlow: 'border-sky-500/40 hover:border-sky-400 group-hover:shadow-sky-500/20',
      bgGradient: 'from-sky-950/40 via-[#0a1228]/90 to-[#070814]',
      badgeBg: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      buttonBg: 'bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 text-white shadow-sky-600/30',
      btnText: isHindi ? 'TeraBox डाउनलोडर खोलें' : isGujarati ? 'TeraBox ડાઉનલોડર ખોલો' : 'Open TeraBox Downloader',
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto my-6 sm:my-10 px-2 sm:px-4">
      {/* Selection Subtitle Header */}
      <div className="text-center mb-8 sm:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-900/60 border border-indigo-700/60 text-amber-300 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{isHindi ? 'प्लेटफ़ॉर्म चुनें' : isGujarati ? 'પ્લેટફોર્મ પસંદ કરો' : 'Choose Supported Platform'}</span>
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-white mt-3 tracking-tight">
          {isHindi
            ? 'आप किस प्लेटफ़ॉर्म से डाउनलोड करना चाहते हैं?'
            : isGujarati
            ? 'તમે કયા પ્લેટફોર્મ પરથી ડાઉનલોડ કરવા માંગો છો?'
            : 'Select a Platform to Start Downloading'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-300/80 mt-2 max-w-xl mx-auto">
          {isHindi
            ? 'नीचे दिए गए किसी भी कार्ड या स्पेसिफिक टूल पर क्लिक करें और तुरंत डाउनलोड शुरू करें।'
            : isGujarati
            ? 'નીચે આપેલા કાર્ડમાંથી પસંદ કરો અને તરત જ ડાઉનલોડ શરૂ કરો.'
            : 'Click any platform card or sub-tool below to access direct, high-speed downloads.'}
        </p>
      </div>

      {/* Grid / Horizontal Scroll of the 3 main platform options */}
      <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-5 sm:gap-8 items-stretch pb-6 md:pb-0 snap-x snap-mandatory hide-scrollbar">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.id}
              id={`platform-card-${p.id}`}
              className={`snap-center shrink-0 w-[85vw] sm:w-[340px] md:w-auto group relative rounded-3xl p-6 sm:p-7 border bg-gradient-to-b ${p.bgGradient} ${p.borderGlow} transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl flex flex-col justify-between overflow-hidden cursor-pointer`}
              onClick={() => onSelectPlatform(p.id, p.defaultPath)}
            >
              {/* Background Glow */}
              <div
                className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${p.accentColor} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none`}
              />

              {/* Card Header & Content */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.accentColor} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 stroke-[2.2]" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${p.badgeBg}`}
                  >
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white group-hover:text-amber-300 transition-colors tracking-tight mb-1">
                  {p.title}
                </h3>
                <div className="text-xs font-bold text-slate-400 mb-3">
                  {p.subtitle}
                </div>

                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-5">
                  {p.description}
                </p>

                {/* Sub-tools Direct Landing Page Links */}
                <div className="space-y-1.5 pt-3 border-t border-slate-700/50 mb-6">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                    {isHindi ? 'सीधे टूल पर जाएँ' : 'Direct Search Landing Tools'}:
                  </div>
                  {p.subtools.map((sub, idx) => {
                    const SubIcon = sub.icon;
                    return (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPlatform(sub.id, sub.path);
                        }}
                        className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-600 text-xs font-semibold text-slate-200 hover:text-white transition-all text-left group/sub"
                      >
                        <div className="flex items-center gap-2">
                          <SubIcon className="w-3.5 h-3.5 text-amber-400 group-hover/sub:scale-110 transition-transform" />
                          <span className="line-clamp-1">{sub.label}</span>
                        </div>
                        <ArrowRight className="w-3 h-3 text-slate-400 group-hover/sub:text-amber-300 group-hover/sub:translate-x-0.5 transition-all" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Main Action Button */}
              <button
                id={`btn-open-${p.id}`}
                onClick={() => onSelectPlatform(p.id, p.defaultPath)}
                className={`w-full py-3.5 px-5 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${p.buttonBg} hover:brightness-110 active:scale-95`}
              >
                <span>{p.btnText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
