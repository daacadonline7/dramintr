import React, { useState } from 'react';
import { useLanguage } from '../lib/LanguageContext';

const SubscribeSection: React.FC = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xanypwyb', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Newsletter error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 pb-12 text-center">
      <h4 className="mb-6 font-semibold text-white text-lg tracking-tight">
        {t.footer.subscribe}
      </h4>
      
      <form 
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-0"
      >
        <div className="relative w-full max-w-sm group">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.footer.email}
            className="w-full px-6 py-4 rounded-xl sm:rounded-l-2xl sm:rounded-r-none bg-white/5 backdrop-blur-md border border-white/10 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none text-sm transition-all placeholder:text-gray-500 text-white"
          />
          {/* Subtle inner glow for glassmorphism */}
          <div className="absolute inset-0 rounded-xl sm:rounded-l-2xl sm:rounded-r-none pointer-events-none bg-gradient-to-tr from-white/5 to-transparent opacity-50"></div>
        </div>

        <button 
          type="submit"
          disabled={status === 'loading'}
          className="w-full sm:w-auto px-10 py-4 rounded-xl sm:rounded-r-2xl sm:rounded-l-none bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 animate-gradient-move animate-pulse-glow hover:scale-105 active:scale-95 transition-all duration-300 font-black text-sm text-white shadow-xl disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
        >
          <span className="relative z-10">
            {status === 'loading' ? '...' : t.footer.join}
          </span>
          
          {/* Extra hover glow layer */}
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </form>

      {/* Status Messages */}
      <div className="h-6 mt-3">
        {status === 'success' && (
          <p className="text-emerald-400 text-xs font-bold animate-fadeIn">
            {t.footer.subscribed}
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-400 text-xs font-bold animate-fadeIn">
            {t.footer.error}
          </p>
        )}
      </div>
    </div>
  );
};

export default SubscribeSection;
