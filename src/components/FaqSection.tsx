import React, { useState, useEffect } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck, Sparkles, Send } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../locales';

interface FaqSectionProps {
  language: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const t = getTranslation(language);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isSectionOpen, setIsSectionOpen] = useState(false);

  // Close on scroll behavior
  useEffect(() => {
    let scrollStartY = 0;

    const handleScroll = () => {
      if (!isSectionOpen) return;
      if (scrollStartY === 0) scrollStartY = window.scrollY;

      // Close if scrolled more than 150px away from when it was opened
      if (Math.abs(window.scrollY - scrollStartY) > 150) {
        setIsSectionOpen(false);
        scrollStartY = 0;
      }
    };

    if (isSectionOpen) {
      scrollStartY = window.scrollY;
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isSectionOpen]);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-4xl mx-auto my-12 px-4 sm:px-6">
      <div 
        className="text-center max-w-xl mx-auto mb-6 cursor-pointer group"
        onClick={() => setIsSectionOpen(!isSectionOpen)}
      >
        <span className="px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
          Frequently Asked Questions
        </span>
        <div className="flex items-center justify-center gap-2 mt-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-amber-300 transition-colors">
            {t.faq.title}
          </h2>
          <ChevronDown className={`w-6 h-6 sm:w-8 sm:h-8 text-amber-400 transition-transform duration-300 ${isSectionOpen ? 'rotate-180' : ''}`} />
        </div>
        <p className="text-indigo-200/80 text-sm mt-2 group-hover:text-indigo-100 transition-colors">
          {isSectionOpen ? 'Scroll down to close or click to hide' : 'Click to view frequently asked questions'}
        </p>
      </div>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isSectionOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pb-8">
          <div className="space-y-3.5">
        {t.faq.items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? 'bg-[#120f3a] border-amber-400/50 shadow-lg shadow-indigo-950/40'
                  : 'bg-indigo-950/60 border-indigo-800/60 hover:border-indigo-700'
              }`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full p-4 sm:p-5 flex items-center justify-between text-left gap-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-black ${
                      isOpen
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-indigo-900/80 text-indigo-300'
                    }`}
                  >
                    Q{index + 1}
                  </div>
                  <span className="text-sm sm:text-base font-bold text-white">
                    {item.q}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-indigo-300 transition-transform shrink-0 ${
                    isOpen ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-indigo-200/90 leading-relaxed border-t border-indigo-800/40 animate-in fade-in">
                  <p>{item.a}</p>
                </div>
              )}
            </div>
          );
        })}
          </div>
        </div>
      </div>

      {/* Telegram Join Group Box */}
      <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#0088cc]/10 border border-[#0088cc]/30 flex items-center justify-between flex-wrap gap-4 text-sm text-indigo-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0088cc]/20 flex items-center justify-center shrink-0">
            <Send className="w-5 h-5 text-[#0088cc] ml-0.5" />
          </div>
          <div>
            <h4 className="font-bold text-white mb-0.5">Join Our Telegram Community</h4>
            <span className="text-xs sm:text-sm opacity-80">Get latest updates, tips, and fast support directly from us.</span>
          </div>
        </div>
        <a
          href="https://t.me/Goearning26"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-full bg-[#0088cc] text-white font-semibold text-sm hover:bg-[#0077b5] transition-colors shadow-lg shadow-[#0088cc]/20 flex items-center gap-2 whitespace-nowrap"
        >
          Join Group →
        </a>
      </div>
    </section>
  );
};
