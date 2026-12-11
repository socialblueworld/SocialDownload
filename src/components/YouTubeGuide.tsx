import React from 'react';
import { Youtube, Film, Music, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Language } from '../types';

interface YouTubeGuideProps {
  language: Language;
  onUseSample: (url: string) => void;
}

export const YouTubeGuide: React.FC<YouTubeGuideProps> = ({ language, onUseSample }) => {
  const isHindi = language === 'hi';

  const features = isHindi
    ? [
        {
          title: 'यूट्यूब रील्स और शॉर्ट्स (Shorts HD)',
          desc: 'यूट्यूब के सभी शॉर्ट्स वीडियो हाई-स्पीड और 1080p में सेव करें।',
          icon: <Film className="w-4 h-4 text-red-400" />,
        },
        {
          title: 'हाई क्वालिटी वीडियो (1080p / 720p)',
          desc: 'लंबी वीडियो को 1080p 60fps तक फुल एचडी में डाउनलोड करें।',
          icon: <Youtube className="w-4 h-4 text-red-500" />,
        },
        {
          title: 'हाई बिटरेट MP3 ऑडियो (320kbps)',
          desc: 'यूट्यूब गानों व पोडकास्ट को सुपर-क्लीन 320kbps MP3 ऑडियो में बदलें।',
          icon: <Music className="w-4 h-4 text-amber-400" />,
        },
      ]
    : [
        {
          title: 'YouTube Shorts & Reels (Full HD)',
          desc: 'Save viral YouTube Shorts in pristine 1080p resolution.',
          icon: <Film className="w-4 h-4 text-red-400" />,
        },
        {
          title: 'Full Length High Quality Videos (1080p)',
          desc: 'Download videos up to 1080p 60fps with embedded crystal clear audio.',
          icon: <Youtube className="w-4 h-4 text-red-500" />,
        },
        {
          title: 'High Bitrate 320kbps MP3 Audio',
          desc: 'Convert songs, podcasts, and sound clips directly to 320kbps MP3.',
          icon: <Music className="w-4 h-4 text-amber-400" />,
        },
      ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-10">
      <div className="rounded-3xl bg-gradient-to-b from-red-950/40 via-indigo-950/80 to-[#100e30] border border-red-500/35 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-indigo-800/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 via-rose-600 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-red-500/25">
              <Youtube className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {isHindi ? 'यूट्यूब वीडियो, रील्स (शॉर्ट्स) और MP3 डाउनलोडर' : 'YouTube Video, Shorts & MP3 Downloader'}
              </h3>
              <p className="text-xs sm:text-sm text-indigo-200/80">
                {isHindi
                  ? 'यूट्यूब की वीडियो 1080p फुल एचडी और MP3 ऑडियो में आसानी से डाउनलोड करें'
                  : 'Fast 1080p Full HD video, Shorts, and 320kbps MP3 audio downloads'}
              </p>
            </div>
          </div>

          <button
            id="yt-demo-btn"
            onClick={() => onUseSample('https://www.youtube.com/watch?v=dQw4w9WgXcQ')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-red-200 text-xs font-bold transition-all hover:scale-105 self-start sm:self-auto shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{isHindi ? 'यूट्यूब टेस्ट करें' : 'Try YouTube Demo'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[#131138]/80 border border-indigo-800/70 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-indigo-900/80 border border-indigo-700/60 shadow-sm">{f.icon}</div>
                <h4 className="font-bold text-white text-xs sm:text-sm">{f.title}</h4>
              </div>
              <p className="text-xs text-indigo-200/80 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
