import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Share2, Copy, CheckCircle2, ShieldCheck, Clock, Mail, Link as LinkIcon } from 'lucide-react';

interface ShareReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reportId: string;
  reportType: string;
}

const ShareReportModal: React.FC<ShareReportModalProps> = ({ isOpen, onClose, reportId, reportType }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [expiry, setExpiry] = useState('24h');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [usePassword, setUsePassword] = useState(false);
  const [password, setPassword] = useState('');

  const handleGenerateLink = () => {
    setIsGenerating(true);
    // Simulate secure link generation
    setTimeout(() => {
      const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      setGeneratedUrl(`https://dramin.com/view-report/${reportId}?token=${token}&exp=${expiry}`);
      setIsGenerating(false);
    }, 1000);
  };

  const handleCopy = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !generatedUrl) return;
    setIsSending(true);
    // Simulate API call
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 3000);
      setEmail('');
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-blue-900/40 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg p-10 relative z-10 border border-blue-50 overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
              <X size={24} />
            </button>

            <div className="mb-8">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Share2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-blue-900">Secure Share</h3>
              <p className="text-gray-400 font-medium mt-1">Generate a time-limited access link for <span className="text-blue-600 font-bold">{reportType}</span>.</p>
            </div>

            <div className="space-y-6">
              {/* Expiry Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <Clock size={14} />
                  Link Expiration
                </label>
                <div className="flex gap-2 p-1 bg-gray-50 rounded-2xl border border-gray-100">
                  {['1h', '24h', '7d', 'Never'].map((t) => (
                    <button
                      key={t}
                      disabled={!!generatedUrl}
                      onClick={() => setExpiry(t)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                        expiry === t ? 'bg-white text-blue-600 shadow-sm border border-blue-100' : 'text-gray-400 hover:text-gray-600'
                      } disabled:opacity-50`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Password Protection Toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={20} className={usePassword ? 'text-emerald-500' : 'text-gray-400'} />
                  <div>
                    <p className="text-sm font-bold text-blue-900">Password Protection</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Require password to view</p>
                  </div>
                </div>
                <button 
                  onClick={() => !generatedUrl && setUsePassword(!usePassword)}
                  disabled={!!generatedUrl}
                  className={`w-12 h-6 rounded-full transition-all relative ${usePassword ? 'bg-emerald-500' : 'bg-gray-200'} disabled:opacity-50`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${usePassword ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              {usePassword && !generatedUrl && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <input 
                    type="password" 
                    placeholder="Set access password..." 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-6 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                  />
                </motion.div>
              )}

              {/* Generate / Copy Link */}
              {!generatedUrl ? (
                <button 
                  onClick={handleGenerateLink}
                  disabled={isGenerating || (usePassword && !password)}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating Secure Link...
                    </>
                  ) : (
                    <>
                      <LinkIcon size={20} />
                      Generate Secure Link
                    </>
                  )}
                </button>
              ) : (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <LinkIcon size={14} />
                    Unique Access Link
                  </label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      readOnly 
                      value={generatedUrl}
                      className="w-full pl-6 pr-16 py-4 bg-blue-50 border border-blue-100 rounded-2xl focus:outline-none font-medium text-sm text-blue-600"
                    />
                    <button 
                      onClick={handleCopy}
                      className={`absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-xl transition-all ${
                        isCopied ? 'bg-emerald-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {isCopied ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      setGeneratedUrl(null);
                      setUsePassword(false);
                      setPassword('');
                    }}
                    className="text-[10px] text-red-500 font-bold uppercase tracking-widest hover:underline ml-1"
                  >
                    Revoke & Generate New Link
                  </button>
                </div>
              )}

              {/* Send to Email */}
              {generatedUrl && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3 pt-4 border-t border-gray-50"
                >
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Mail size={14} />
                    Send to Doctor's Email
                  </label>
                  <form onSubmit={handleSendEmail} className="flex gap-3">
                    <input 
                      type="email" 
                      placeholder="doctor@hospital.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
                    />
                    <button 
                      type="submit"
                      disabled={isSending || !email}
                      className="px-8 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
                    >
                      {isSending ? 'Sending...' : isSent ? 'Sent!' : 'Send'}
                    </button>
                  </form>
                </motion.div>
              )}

              <div className="pt-4 flex items-center justify-center gap-2 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">
                <ShieldCheck size={14} />
                HIPAA Compliant Secure Sharing
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ShareReportModal;
