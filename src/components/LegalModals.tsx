import React from 'react';
import { X, Shield, FileText, Mail, ShieldAlert } from 'lucide-react';
import { Language } from '../types';
import { getTranslation } from '../locales';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'contact' | 'compliance' | null;
  onClose: () => void;
  language: Language;
}

export const LegalModals: React.FC<LegalModalProps> = ({ type, onClose, language }) => {
  const t = getTranslation(language);
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#0e0c2f] border border-indigo-700/80 rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-indigo-800/80 bg-indigo-950/60">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' && <Shield className="w-5 h-5 text-emerald-400" />}
            {type === 'terms' && <FileText className="w-5 h-5 text-amber-400" />}
            {type === 'contact' && <Mail className="w-5 h-5 text-indigo-400" />}
            {type === 'compliance' && <ShieldAlert className="w-5 h-5 text-pink-400" />}

            <h3 className="font-black text-white text-base">
              {type === 'privacy' && 'Privacy Policy'}
              {type === 'terms' && 'Terms of Service'}
              {type === 'contact' && 'Contact Support'}
              {type === 'compliance' && 'Public Content Compliance'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-indigo-300 hover:text-white hover:bg-indigo-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 text-xs sm:text-sm text-indigo-200/90 space-y-4 leading-relaxed">
          {type === 'privacy' && (
            <>
              <p><strong>1. Anonymous & Log-Free:</strong> InstaGrabber does not collect personally identifiable information (PII). No account registration or Instagram login credentials are required to use this service.</p>
              <p><strong>2. Transient Processing:</strong> Media URLs submitted for resolution are processed in-memory for immediate download delivery and are not permanently cataloged or associated with user identities.</p>
              <p><strong>3. Local Storage:</strong> Download history and language preferences are stored strictly inside your browser’s local storage on your client device and can be cleared at any time.</p>
              <p><strong>4. Security:</strong> All requests utilize TLS/HTTPS encryption with Server-Side Request Forgery (SSRF) protections against disallowed hosts.</p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p><strong>1. Acceptance of Terms:</strong> By using InstaGrabber, you agree to comply with all applicable local and international laws regarding digital media and intellectual property.</p>
              <p><strong>2. Permitted Use:</strong> This tool is designed exclusively for personal, educational, and backup purposes of publicly accessible content. Users are responsible for respecting the copyright and intellectual property rights of original creators.</p>
              <p><strong>3. Prohibition on Private Content:</strong> InstaGrabber explicitly forbids and blocks any attempt to access, scrape, or circumvent protections around private Instagram accounts or authenticated sessions.</p>
              <p><strong>4. Disclaimer of Warranty:</strong> InstaGrabber is not affiliated with, sponsored by, or endorsed by Instagram, Meta Platforms, YouTube, or TeraBox.</p>
            </>
          )}

          {type === 'compliance' && (
            <>
              <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-400/30 text-amber-200 space-y-2">
                <div className="font-bold text-amber-300">Public-Only Policy Enforcement</div>
                <p>InstaGrabber strictly complies with digital content access ethics:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Never accesses private Instagram accounts</li>
                  <li>Never bypasses user authentication or login barriers</li>
                  <li>Never asks for user passwords or private credentials</li>
                  <li>Never stores unauthorized copies of copyrighted materials</li>
                </ul>
              </div>
              <p>If you are a copyright owner wishing to report unauthorized content, please reach out directly to our contact email below for prompt processing.</p>
            </>
          )}

          {type === 'contact' && (
            <div className="space-y-4">
              <p>For technical inquiries, copyright notices, or feature suggestions, please reach out to our team:</p>
              <div className="p-4 rounded-2xl bg-indigo-950/80 border border-indigo-800/80 space-y-2 font-mono">
                <div className="text-white font-bold">Email Support:</div>
                <div className="text-amber-300">support@instagrabber.app</div>
                <div className="text-indigo-300 text-xs">Response Time: Within 24-48 business hours</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-indigo-800/80 bg-indigo-950/40 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
