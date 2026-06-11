import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, MessageCircle, Globe, ChevronDown, Building2 } from 'lucide-react';
import { cn } from '../lib/utils';

import Logo from './Logo';
import { useLanguage } from '../lib/LanguageContext';

interface LandingPageProps {
  onStart: () => void;
}

const hospitals = [
  { 
    name: 'Gargaar Hospital', 
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800&h=500',
    description: 'Leading the way in advanced medical imaging and patient care in the region.'
  },
  { 
    name: 'Hargeisa General', 
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=500',
    description: 'Providing comprehensive healthcare services with a commitment to excellence.'
  },
  { 
    name: 'Edna Adan Hospital', 
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800&h=500',
    description: 'A pioneer in maternal and child health, now expanding into advanced diagnostics.'
  },
  { 
    name: 'Manhal Hospital', 
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=800&h=500',
    description: 'Dedicated to community health with state-of-the-art radiology facilities.'
  },
  { 
    name: 'Shaafi Hospital', 
    image: 'https://images.unsplash.com/photo-1538108197017-c1b4628aa913?auto=format&fit=crop&q=80&w=800&h=500',
    description: 'Modern healthcare solutions focused on accuracy and patient comfort.'
  },
];

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [currentHospital, setCurrentHospital] = useState(0);
  const { language, setLanguage, t } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHospital((prev) => (prev + 1) % hospitals.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8faff] overflow-hidden">
      {/* Header */}
      <header className="h-24 px-8 lg:px-20 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Logo iconSize={22} />

        <nav className="hidden lg:flex items-center gap-8">
          {[t.nav.home, 'Catalog', 'Booking', t.nav.services, 'Radiologist', t.nav.blog, t.nav.contact].map((item) => (
            <button key={item} className="text-gray-500 font-semibold text-sm hover:text-blue-600 transition-colors">
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1 text-gray-500 font-semibold text-sm"
            >
              <Globe size={18} />
              {language === 'EN' ? 'English' : 'Somali'}
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {isLangOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 bg-white rounded-2xl shadow-2xl border border-blue-50 overflow-hidden z-[70]"
                >
                  <button 
                    onClick={() => { setLanguage('EN'); setIsLangOpen(false); }}
                    className={`w-full px-4 py-3 text-left text-xs font-bold hover:bg-blue-50 transition-all ${language === 'EN' ? 'text-blue-600 bg-blue-50/50' : 'text-gray-600'}`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => { setLanguage('SO'); setIsLangOpen(false); }}
                    className={`w-full px-4 py-3 text-left text-xs font-bold hover:bg-blue-50 transition-all ${language === 'SO' ? 'text-blue-600 bg-blue-50/50' : 'text-gray-600'}`}
                  >
                    Somali
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button 
            onClick={onStart}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
          >
            {t.hero.bookNow}
          </button>
          <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all">
            {t.hero.viewCatalog}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero pt-20 pb-20">
        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 max-w-2xl"
          >
            <h2 className="text-6xl lg:text-7xl font-extrabold text-blue-950 leading-tight">
              {t.hero.title} <br />
              <span className="text-blue-600">{t.hero.subtitle}</span>
            </h2>
            <p className="text-xl text-gray-500 font-medium max-w-lg">
              {t.hero.description}
            </p>
            <div className="flex items-center gap-6 pt-4">
              <button 
                onClick={onStart}
                className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
              >
                {t.hero.bookNow}
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center gap-2">
                {t.hero.viewCatalog}
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="bg-blue-100/50 rounded-[60px] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/30 rounded-full -mr-32 -mt-32"></div>
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Doctor" 
                className="w-full h-auto rounded-[40px] shadow-2xl relative z-10 object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
            
            {/* Floating Chat Icon */}
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute -bottom-6 -right-6 w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-200 z-20"
            >
              <MessageCircle size={40} fill="white" />
            </motion.button>
          </motion.div>
        </div>
      </main>

      {/* Hospital Slider Section */}
      <section className="bg-white py-24 px-8 lg:px-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-black text-xs uppercase tracking-[0.3em]"
            >
              {t.hero.trustedBy}
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-black text-blue-950"
            >
              {t.hero.partnerHospitals}
            </motion.h3>
          </div>

          <div className="relative h-[500px] rounded-[40px] overflow-hidden shadow-2xl shadow-blue-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHospital}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 grid grid-cols-1 lg:grid-cols-2"
              >
                {/* Image Side */}
                <div className="relative h-full overflow-hidden">
                  <img 
                    src={hospitals[currentHospital].image} 
                    alt={hospitals[currentHospital].name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                </div>

                {/* Content Side */}
                <div className="bg-blue-950 p-12 lg:p-20 flex flex-col justify-center space-y-8 text-white">
                  <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400">
                    <Building2 size={32} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-black">{hospitals[currentHospital].name}</h4>
                    <p className="text-blue-200 text-lg font-medium leading-relaxed">
                      {hospitals[currentHospital].description}
                    </p>
                  </div>
                  <div className="pt-4">
                    <div className="flex gap-2">
                      {hospitals.map((_, idx) => (
                        <div 
                          key={idx}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-500",
                            idx === currentHospital ? "w-12 bg-blue-500" : "w-3 bg-blue-900"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
