import React from 'react';
import { Instagram, Film, Image as ImageIcon, Music, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface InstagramGuideProps {
  language: Language;
  onUseSample: (url: string) => void;
}

export const InstagramGuide: React.FC<InstagramGuideProps> = ({ language, onUseSample }) => {
  const isHindi = language === 'hi';

  const features = isHindi
    ? [
        {
          title: 'इंस्टाग्राम रील्स (Reels 1080p)',
          desc: 'बिना वाटरमार्क के फुल एचडी 1080p में रील्स सेव करें।',
          icon: <Film className="w-4 h-4 text-pink-400" />,
        },
        {
          title: 'मल्टीपल फोटोज व कैरोसेल (Photos/Carousel)',
          desc: 'पोस्ट की सभी एचडी तस्वीरें एक साथ डाउनलोड करें।',
          icon: <ImageIcon className="w-4 h-4 text-purple-400" />,
        },
        {
          title: 'बैकग्राउंड ऑडियो व म्यूजिक (MP3)',
          desc: 'रील का ट्रेंडिंग ऑडियो सीधे MP3 में अलग से निकालें।',
          icon: <Music className="w-4 h-4 text-rose-400" />,
        },
      ]
    : [
        {
          title: 'Instagram Reels (1080p Full HD)',
          desc: 'Save trending Reels in original 1080p quality without watermark.',
          icon: <Film className="w-4 h-4 text-pink-400" />,
        },
        {
          title: 'Multi-Photo Carousels & Posts',
          desc: 'Download all carousel slides and high-res image albums at once.',
          icon: <ImageIcon className="w-4 h-4 text-purple-400" />,
        },
        {
          title: 'Extract Background Audio (MP3)',
          desc: 'Extract and save reel background audio as clean 320kbps MP3 tracks.',
          icon: <Music className="w-4 h-4 text-rose-400" />,
        },
      ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-10">
      <div className="rounded-3xl bg-gradient-to-b from-pink-950/40 via-indigo-950/80 to-[#100e30] border border-pink-500/35 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-indigo-800/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-pink-500/25">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                {isHindi ? 'इंस्टाग्राम रील्स, फोटो व वीडियो डाउनलोडर' : 'Instagram Reels, Photos & Video Downloader'}
              </h3>
              <p className="text-xs sm:text-sm text-indigo-200/80">
                {isHindi
                  ? 'Reels, Posts, Carousel Photos और Audio को 1-Click में आसानी से गैलरी में सेव करें'
                  : 'Easily save Reels, Posts, Carousel Photos, and Audio directly to your device'}
              </p>
            </div>
          </div>

          <button
            id="ig-demo-btn"
            onClick={() => onUseSample('https://www.instagram.com/reel/C3tQ7s1N8vx/')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-pink-200 text-xs font-bold transition-all hover:scale-105 self-start sm:self-auto shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            <span>{isHindi ? 'रील टेस्ट करें' : 'Try Reel Sample'}</span>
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
