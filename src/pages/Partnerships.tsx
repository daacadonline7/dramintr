import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, Users, ArrowRight, CheckCircle2, Globe, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext';

const hospitals = [
  {
    name: "Hargeisa Group Hospital",
    desc: "Leading public healthcare institution providing specialized medical services and emergency care.",
    img: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    name: "Gargaar Multispecialty & Teaching Hospital",
    desc: "A premier teaching hospital dedicated to excellence in clinical care and medical education.",
    img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    name: "Nasrudin Hospital",
    desc: "Modern healthcare facility focused on precision diagnostics and patient-centered treatment.",
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800&h=600",
  },
  {
    name: "Edna Adan Hospital",
    desc: "World-renowned institution providing high-quality maternal and general healthcare services.",
    img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800&h=600",
  },
];

const Partnerships: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-[#0a1f44] overflow-hidden selection:bg-[#00eaff]/30 selection:text-white">
      {/* Premium Hero Section */}
      <section className="relative pt-40 pb-32 px-8 lg:px-20 overflow-hidden">
        {/* Futuristic Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#00eaff]/10 via-transparent to-transparent opacity-40 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00eaff]/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#00eaff]/20 to-transparent"></div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-[#00eaff]/10 text-[#00eaff] rounded-full text-xs font-black uppercase tracking-[0.4em] border border-[#00eaff]/20 shadow-[0_0_20px_rgba(0,234,255,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00eaff] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00eaff]"></span>
              </span>
              {t.partnerships.globalNetwork}
            </div>

            <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.85] text-white">
              {t.hero.partneringWith} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00eaff] to-blue-400 drop-shadow-[0_0_30px_rgba(0,234,255,0.3)]">
                {t.hero.theBest}
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-blue-100/60 max-w-3xl mx-auto font-medium leading-relaxed">
              {t.hero.trustedHealthcare} {t.hero.hours24}.
            </p>

            {/* Animated ECG Heartbeat Line */}
            <div className="relative py-12 overflow-hidden">
              <div className="absolute top-1/2 left-0 w-full h-px bg-white/5 -translate-y-1/2"></div>
              <div className="ecg-container !mt-0 !mb-0 h-24">
                <div className="ecg-dot !bg-[#00eaff] !shadow-[0_0_20px_#00eaff]"></div>
                <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="ecg">
                  <path 
                    d="M0,50 L400,50 L420,20 L440,80 L460,50 L540,50 L560,30 L580,70 L600,50 L1000,50" 
                    className="!stroke-[#00eaff] !stroke-[3] !filter-none drop-shadow-[0_0_15px_rgba(0,234,255,0.8)]"
                  />
                </svg>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <Link to="/contact" className="w-full sm:w-auto bg-[#00eaff] text-[#0a1f44] px-12 py-6 rounded-2xl font-black text-xl shadow-[0_0_40px_rgba(0,234,255,0.3)] hover:scale-105 hover:shadow-[0_0_60px_rgba(0,234,255,0.5)] transition-all active:scale-95 flex items-center justify-center gap-3">
                {t.partnerships.becomePartner}
                <ArrowRight size={24} />
              </Link>
              <div className="flex items-center gap-4 px-8 py-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a1f44] bg-blue-100 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=doc${i}`} alt="Doctor" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-bold text-blue-100/80">{t.hero.trustedBy500}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premium Hospital Cards Grid */}
      <section className="py-32 px-8 lg:px-20 bg-white rounded-t-[100px]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-xs font-black text-blue-500 uppercase tracking-[0.4em]"
            >
              {t.partnerships.ourNetwork}
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl lg:text-6xl font-black text-blue-950 tracking-tighter"
            >
              {t.partnerships.leadingInstitutions}
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hospitals.map((hospital, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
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
                      {hospital.desc}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-gray-50 flex items-center justify-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-[#00eaff] group-hover:text-[#0a1f44] transition-all duration-500">
                      <Shield size={18} />
                    </div>
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] group-hover:text-blue-600 transition-colors">{t.common.verifiedPartner}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="py-32 bg-[#f8faff] px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Zap, label: t.services.teleradiology, value: "2-4 Hours", desc: t.services.howItWorksDesc },
              { icon: Shield, label: t.about.accuracyRate, value: "99.9%", desc: t.about.precisionDesc },
              { icon: Users, label: t.about.expertRadiologists, value: "50+", desc: t.about.missionDesc }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="p-12 bg-white rounded-[50px] shadow-xl shadow-blue-100/20 border border-blue-50 text-center space-y-6 group hover:bg-[#0a1f44] transition-all duration-500"
              >
                <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto text-blue-600 group-hover:bg-[#00eaff] group-hover:text-[#0a1f44] transition-all duration-500 shadow-inner">
                  <stat.icon size={32} />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-black text-blue-400 uppercase tracking-[0.4em] group-hover:text-[#00eaff]">{stat.label}</p>
                  <p className="text-5xl font-black text-blue-950 group-hover:text-white tracking-tighter">{stat.value}</p>
                  <p className="text-gray-400 font-medium group-hover:text-blue-100/60">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 px-8 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto bg-[#0a1f44] rounded-[80px] p-16 lg:p-32 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00eaff]/10 via-transparent to-transparent opacity-40"></div>
          
          <div className="relative z-10 space-y-12">
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-tight">
              {t.partnerships.readyToUpgrade} <br />
              <span className="text-[#00eaff]">{t.partnerships.diagnosticCapabilities}</span>
            </h2>
            <p className="text-xl text-blue-100/60 max-w-2xl mx-auto font-medium">
              {t.partnerships.joinNetwork}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/contact" className="w-full sm:w-auto bg-[#00eaff] text-[#0a1f44] px-16 py-8 rounded-3xl font-black text-2xl shadow-[0_0_50px_rgba(0,234,255,0.3)] hover:scale-105 transition-all active:scale-95">
                {t.nav.contact}
              </Link>
              <Link to="/services" className="w-full sm:w-auto bg-white/5 text-white px-16 py-8 rounded-3xl font-black text-2xl border border-white/10 hover:bg-white/10 transition-all">
                {t.nav.services}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
