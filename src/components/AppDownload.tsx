import React from 'react';
import { ShieldCheck, Zap, Clock } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

const AppDownload: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="w-full flex justify-center items-center py-8 lg:py-16 overflow-hidden">
      <div className="w-[95%] max-w-5xl p-6 lg:p-12 rounded-2xl lg:rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group">
        
        {/* Background Decorative Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-6 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest">
              <Zap size={14} className="animate-pulse" />
              {t.footer.getOurApp}
            </div>
            
            <h2 className="text-2xl lg:text-4xl font-black text-white tracking-tight leading-tight">
              {t.footer.getOurApp}
            </h2>
            
            <p className="text-gray-400 text-sm lg:text-base leading-relaxed">
              {t.footer.appDesc}
            </p>

            {/* Features List */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-[10px] font-black text-emerald-400 uppercase tracking-widest">
              <span className="flex items-center gap-1.5 bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/10">
                <Zap size={12} /> {t.footer.fast}
              </span>
              <span className="flex items-center gap-1.5 bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/10">
                <ShieldCheck size={12} /> {t.footer.secure}
              </span>
              <span className="flex items-center gap-1.5 bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/10">
                <Clock size={12} /> {t.footer.available247Short}
              </span>
            </div>

            {/* Download Buttons */}
            <div className="space-y-4 pt-4">
              <p className="text-white font-black text-[10px] uppercase tracking-[0.3em] opacity-60">
                {t.footer.downloadNow}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="#" 
                  className="w-full sm:w-auto transition-all duration-300 hover:scale-105 active:scale-95 group/btn"
                >
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                    alt="Get it on Google Play" 
                    className="h-12 lg:h-14 w-auto shadow-xl rounded-lg group-hover/btn:shadow-blue-500/20 transition-shadow"
                    loading="lazy"
                  />
                </a>
                <a 
                  href="#" 
                  className="w-full sm:w-auto transition-all duration-300 hover:scale-105 active:scale-95 group/btn"
                >
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                    alt="Download on the App Store" 
                    className="h-12 lg:h-14 w-auto shadow-xl rounded-lg group-hover/btn:shadow-blue-500/20 transition-shadow"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="relative group/qr">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-emerald-500/20 rounded-[32px] blur-2xl opacity-50 group-hover/qr:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-[32px] shadow-2xl flex flex-col items-center gap-4 animate-float">
              <div className="bg-white p-3 rounded-2xl shadow-inner">
                {/* Placeholder QR Code */}
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://dramin.com" 
                  alt="Scan to Download" 
                  className="w-32 h-32 lg:w-40 lg:h-40"
                  loading="lazy"
                />
              </div>
              <div className="text-center">
                <p className="text-white font-black text-[10px] uppercase tracking-widest">Scan to Download</p>
                <p className="text-gray-500 text-[8px] uppercase tracking-widest mt-1">Available for iOS & Android</p>
              </div>
            </div>
          </div>

        </div>

        {/* Subtle inner gradient */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default AppDownload;
