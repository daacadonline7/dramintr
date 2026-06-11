import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Target, 
  Eye, 
  Users, 
  Award, 
  Globe, 
  Zap, 
  CheckCircle2,
  Heart
} from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  const values = [
    { icon: Target, title: t.about.precision, desc: t.about.precisionDesc, color: 'blue' },
    { icon: Shield, title: t.about.integrity, desc: t.about.integrityDesc, color: 'emerald' },
    { icon: Zap, title: t.about.speed, desc: t.about.speedDesc, color: 'amber' },
    { icon: Heart, title: t.about.empathy, desc: t.about.empathyDesc, color: 'red' }
  ];

  const stats = [
    { label: t.about.expertRadiologists, value: '50+' },
    { label: t.about.hospitalsServed, value: '20+' },
    { label: t.about.reportsDelivered, value: '100k+' },
    { label: t.about.accuracyRate, value: '99.9%' }
  ];

  return (
    <div className="min-h-screen bg-[#f8faff] pb-32">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-8 overflow-hidden bg-[#0a192f] text-white rounded-b-[100px]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent opacity-40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-xs font-black uppercase tracking-[0.3em] border border-blue-500/20">
              <Users size={14} />
              {t.about.ourStory}
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none">
              {t.about.pioneering} <br />
              <span className="text-blue-500">{t.about.digitalDiagnostics}</span>
            </h1>
            <p className="text-xl text-blue-100/60 max-w-3xl mx-auto font-medium leading-relaxed">
              {t.about.storyDesc}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 lg:px-20 -mt-20 relative z-20">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[40px] shadow-2xl shadow-blue-100/50 border border-blue-50 text-center space-y-2"
            >
              <p className="text-4xl font-black text-blue-600 tracking-tighter">{stat.value}</p>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-blue-950 tracking-tight">{t.about.commitment}</h2>
              <p className="text-lg text-gray-500 font-medium leading-relaxed">
                {t.about.commitmentDesc}
              </p>
            </div>

            <div className="grid gap-8">
              <div className="p-8 bg-white rounded-[40px] shadow-xl shadow-blue-100/20 border border-blue-50 flex gap-6 items-start">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
                  <Target className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{t.about.ourMission}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    {t.about.missionDesc}
                  </p>
                </div>
              </div>

              <div className="p-8 bg-white rounded-[40px] shadow-xl shadow-blue-100/20 border border-blue-50 flex gap-6 items-start">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-emerald-200">
                  <Eye className="text-white" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-900 mb-2">{t.about.ourVision}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed">
                    {t.about.visionDesc}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-blue-600/5 rounded-[100px] blur-3xl"></div>
            <div className="relative bg-white p-4 rounded-[60px] shadow-2xl shadow-blue-100 border border-blue-50">
              <img 
                src="doctor_png_1743878940123.png" 
                alt="About Us" 
                className="w-full h-[600px] rounded-[50px] object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute top-10 -right-10 bg-white p-6 rounded-3xl shadow-xl border border-blue-50 max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                    <Award size={20} />
                  </div>
                  <span className="text-sm font-bold text-blue-950">{t.about.certified}</span>
                </div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t.about.isoCompliant}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Our Values */}
        <section className="mb-40">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-blue-950 tracking-tight">{t.about.coreValues}</h2>
            <p className="text-gray-400 font-medium max-w-2xl mx-auto">{t.about.valuesDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white rounded-[40px] border border-blue-50 shadow-xl shadow-blue-100/20 text-center space-y-6 hover:y-[-10px] transition-all"
              >
                <div className={`w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm`}>
                  <value.icon size={32} />
                </div>
                <h4 className="text-2xl font-bold text-blue-900 tracking-tight">{value.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us List */}
        <div className="bg-[#0a192f] rounded-[80px] p-16 lg:p-24 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter leading-tight">{t.about.whyHospitalsTrust} <br /> <span className="text-blue-500">Dramin Teleradiology</span></h2>
              <p className="text-xl text-blue-100/60 font-medium leading-relaxed">
                {t.about.trustDesc}
              </p>
              <div className="grid gap-4">
                {[
                  t.hero.subspecialty,
                  t.hero.secureCompliant,
                  'Seamless integration with existing PACS',
                  t.hero.hours24 + ' coverage for emergency cases',
                  'Rigorous multi-level quality assurance'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-lg font-bold text-blue-100">
                    <CheckCircle2 size={24} className="text-blue-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 rounded-[60px] p-12 border border-white/10 backdrop-blur-sm">
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-600/20">
                    <Globe size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">{t.about.regionalNetwork}</h4>
                    <p className="text-blue-100/60 font-medium">{t.about.regionalNetworkDesc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/20">
                    <Shield size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">{t.about.secureInfra}</h4>
                    <p className="text-blue-100/60 font-medium">{t.about.secureInfraDesc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center shadow-xl shadow-amber-500/20">
                    <Zap size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">{t.about.instantScaling}</h4>
                    <p className="text-blue-100/60 font-medium">{t.about.instantScalingDesc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
