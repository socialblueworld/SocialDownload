import React from 'react';
import { Cloud, Zap, Shield, Smartphone, HardDrive, CheckCircle2, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface TeraBoxGuideProps {
  language: Language;
  onUseSample: (url: string) => void;
}

export const TeraBoxGuide: React.FC<TeraBoxGuideProps> = ({ language, onUseSample }) => {
  const isHindi = language === 'hi';

  const supportedDomains = [
    'terabox.com',
    'teraboxapp.com',
    '1024tera.com',
    'terasharelink.com',
    'terabox.link',
    'freeterabox.com',
    'nephobox.com',
    '4funbox.com',
    'mirrobox.com',
    'momerybox.com',
    'tibibox.com',
  ];

  const steps = isHindi
    ? [
        {
          num: '1',
          title: 'TeraBox लिंक कॉपी करें',
          desc: 'TeraBox, Telegram या WhatsApp से किसी भी TeraBox शेयर लिंक (e.g. terabox.com/s/... ya 1024tera.com/s/...) को कॉपी करें।',
        },
        {
          num: '2',
          title: 'यहाँ इनपुट बॉक्स में पेस्ट करें',
          desc: 'ऊपर दिए गए बॉक्स में लिंक पेस्ट करें या "पेस्ट करें" बटन दबाएं।',
        },
        {
          num: '3',
          title: 'बिना App के डायरेक्ट डाउनलोड करें',
          desc: '"डाउनलोड करें" पर क्लिक करें। हमारा बाईपास इंजन फाइल का डायरेक्ट वीडियो प्लेयर और हाई-स्पीड डाउनलोड लिंक तैयार कर देगा।',
        },
      ]
    : [
        {
          num: '1',
          title: 'Copy TeraBox Share Link',
          desc: 'Copy any TeraBox share link from Telegram, WhatsApp, or browser (e.g., terabox.com/s/... or 1024tera.com/s/...).',
        },
        {
          num: '2',
          title: 'Paste into Input Field',
          desc: 'Paste the link into the URL input bar above or click the Paste button.',
        },
        {
          num: '3',
          title: 'Instant Download without App',
          desc: 'Click Download. Our bypass server extracts the direct CDN link so you can stream and download without installing any app or logging in.',
        },
      ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-10">
      <div className="rounded-3xl bg-gradient-to-b from-cyan-950/40 via-indigo-950/80 to-[#100e30] border border-cyan-400/35 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-indigo-800/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-md">
              <Cloud className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-black text-white">
                  {isHindi ? 'TeraBox लिंक बाईपास डाउनलोडर' : 'TeraBox Direct Link Bypass'}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 tracking-wider">
                  NO APP NEEDED
                </span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-200/80">
                {isHindi
                  ? 'सिर्फ लिंक से किसी भी TeraBox वीडियो को बिना लॉगिन और बिना ऐप डाउनलोड करें'
                  : 'Download any TeraBox video directly from link without login or mobile app'}
              </p>
            </div>
          </div>

          <button
            id="terabox-demo-btn"
            onClick={() => onUseSample('https://terabox.com/s/1xyzExampleFastLink99')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 text-xs font-bold transition-all hover:scale-105 self-start sm:self-auto shadow-sm"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-300" />
            <span>{isHindi ? 'TeraBox टेस्ट करें' : 'Try TeraBox Demo'}</span>
          </button>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-4 rounded-2xl bg-[#131138]/80 border border-indigo-800/70 relative flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-xl bg-cyan-400/20 text-cyan-300 font-black text-sm flex items-center justify-center mb-3 border border-cyan-400/30">
                  {step.num}
                </div>
                <h4 className="font-bold text-white text-sm mb-1">{step.title}</h4>
                <p className="text-xs text-indigo-200/80 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Supported domains pills */}
        <div className="mt-6 pt-5 border-t border-indigo-800/60">
          <p className="text-xs text-indigo-300 font-semibold mb-2.5">
            {isHindi ? 'सभी TeraBox डोमेन समर्थित हैं:' : 'Supported TeraBox Domain Formats:'}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {supportedDomains.map((d) => (
              <span
                key={d}
                className="px-2.5 py-1 rounded-lg bg-[#100e30] border border-indigo-800/80 text-[11px] font-mono text-cyan-300 font-medium"
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
