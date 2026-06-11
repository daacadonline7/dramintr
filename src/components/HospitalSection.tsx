import React from 'react';
import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

const hospitals = [
  {
    id: 'hargeisa',
    name: "Hargeisa Group Hospital",
    img: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: 'gargaar',
    name: "Gargaar Multispecialty & Teaching Hospital",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: 'nasrudin',
    name: "Nasrudin Hospital",
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    id: 'edna',
    name: "Edna Adan Hospital",
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800&h=600",
  },
];

const HospitalSection: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-32 px-8 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 space-y-4"
        >
          <p className="text-xs font-black text-blue-500 uppercase tracking-[0.4em]">{t.hero.trustedBy}</p>
          <h2 className="text-5xl lg:text-7xl font-black text-blue-950 tracking-tighter">
            {t.hero.partneringWithTheBest}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {hospitals.map((hospital, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden group cursor-pointer border border-blue-50 transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,234,255,0.15)] flex flex-col h-full"
            >
              <div className="h-64 overflow-hidden relative shrink-0">
                <motion.img
                  src={hospital.img}
                  alt={hospital.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Floating Interaction Badge */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-xl p-3 rounded-2xl shadow-2xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <Activity size={20} className="text-[#00eaff] animate-pulse" />
                </div>
              </div>

              <div className="p-10 flex flex-col flex-1 text-center space-y-6">
                <div className="space-y-4 flex-1">
                  <h3 className="text-2xl font-black text-blue-950 tracking-tight group-hover:text-blue-600 transition-colors leading-tight">
                    {hospital.name}
                  </h3>
                  <p className="text-gray-500 font-medium leading-relaxed line-clamp-3">
                    {t.hospitals[hospital.id as keyof typeof t.hospitals].desc}
                  </p>
                </div>
                
                <div className="pt-6 border-t border-gray-50 flex items-center justify-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-[#00eaff] group-hover:text-[#0a1f44] transition-all duration-500">
                    <Activity size={18} />
                  </div>
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] group-hover:text-blue-600 transition-colors">{t.common.verifiedPartner}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HospitalSection;
