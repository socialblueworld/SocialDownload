import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, X, Smartphone, Download, Copy, Check } from 'lucide-react';
import { Language } from '../types';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  language: Language;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({
  isOpen,
  onClose,
  url,
  title,
  language,
}) => {
  const isHindi = language === 'hi';
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen || !url) return;
    const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

    QRCode.toDataURL(fullUrl, {
      width: 280,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((dataUrl) => setQrDataUrl(dataUrl))
      .catch((err) => console.error('QR generation error:', err));
  }, [isOpen, url]);

  if (!isOpen) return null;

  const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/80 backdrop-blur-md">
      <div className="bg-[#100e30] border border-indigo-500/40 rounded-3xl w-full max-w-sm p-6 flex flex-col items-center shadow-2xl relative backdrop-blur-xl">
        <button
          id="close-qr-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-indigo-300 hover:text-white hover:bg-indigo-900/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-400/30 text-amber-400 flex items-center justify-center mb-3">
          <Smartphone className="w-5 h-5" />
        </div>

        <h3 className="font-bold text-white text-base text-center">
          {isHindi ? 'मोबाइल से स्कैन करके डाउनलोड करें' : 'Scan to Download on Mobile'}
        </h3>
        <p className="text-xs text-indigo-200/80 text-center mt-1 mb-4 line-clamp-1">
          {title}
        </p>

        {/* QR Canvas Container */}
        <div className="bg-white p-3.5 rounded-2xl shadow-inner mb-4 flex items-center justify-center border-4 border-amber-400/30">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR Code" className="w-56 h-56 rounded-lg" />
          ) : (
            <div className="w-56 h-56 flex items-center justify-center text-slate-400 text-xs">
              Generating QR...
            </div>
          )}
        </div>

        <p className="text-[11px] text-indigo-200/80 text-center mb-4 leading-relaxed">
          {isHindi
            ? 'अपने फोन का कैमरा या Google Lens खोलें और क्यूआर कोड स्कैन करके सीधे फोन में सेव करें।'
            : 'Open your phone camera or QR scanner to download the file directly to your phone gallery.'}
        </p>

        <button
          id="copy-qr-link-btn"
          onClick={handleCopy}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-md shadow-amber-400/20 transition-all hover:scale-105"
        >
          {copied ? <Check className="w-4 h-4 text-slate-950 stroke-[3]" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? (isHindi ? 'कॉपी हो गया!' : 'Copied!') : (isHindi ? 'लिंक कॉपी करें' : 'Copy Link')}</span>
        </button>
      </div>
    </div>
  );
};
