import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, 
  Activity, 
  Shield, 
  Heart, 
  Zap, 
  FileText, 
  Search, 
  Clock, 
  CheckCircle2,
  ArrowRight,
  Microscope,
  Brain,
  Bone
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();
  const services = [
    { 
      icon: Bone, 
      title: t.services.generalRadiology, 
      desc: t.services.generalRadiologyDesc,
      features: ['Bone Density', 'Chest X-Ray', 'Joint Imaging'],
      color: 'blue'
    },
    { 
      icon: Brain, 
      title: t.services.neuroradiology, 
      desc: t.services.neuroradiologyDesc,
      features: ['Brain MRI', 'Spine CT', 'Stroke Analysis'],
      color: 'indigo'
    },
    { 
      icon: Heart, 
      title: t.services.cardiovascular, 
      desc: t.services.cardiovascularDesc,
      features: ['Cardiac CT', 'Vascular MRI', 'Heart Function'],
      color: 'red'
    },
    { 
      icon: Shield, 
      title: t.services.emergencyCare, 
      desc: t.services.emergencyCareDesc,
      features: ['Trauma Scans', 'Acute Care', '24/7 Support'],
      color: 'emerald'
    },
    { 
      icon: Zap, 
      title: t.services.secondOpinion, 
      desc: t.services.secondOpinionDesc,
      features: ['Report Review', 'Scan Analysis', 'Expert Consultation'],
      color: 'amber'
    },
    { 
      icon: Microscope, 
      title: t.services.teleradiology, 
      desc: t.services.teleradiologyDesc,
      features: ['Cloud Integration', 'Fast Reporting', 'Facility Support'],
      color: 'purple'
    }
  ];

  const steps = [
    { icon: Search, title: t.hero.uploadScan, desc: t.hero.uploadScanDesc },
    { icon: Clock, title: t.hero.expertAnalysis, desc: t.hero.expertAnalysisDesc },
    { icon: FileText, title: t.hero.receiveReport, desc: t.hero.receiveReportDesc }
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
              <Activity size={14} />
              {t.services.ourExpertise}
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none">
              {t.services.comprehensive} <br />
              <span className="text-blue-500">{t.services.radiologyServices}</span>
            </h1>
            <p className="text-xl text-blue-100/60 max-w-3xl mx-auto font-medium leading-relaxed">
              {t.services.expertiseDesc}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 lg:px-20 -mt-20 relative z-20">
        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white rounded-[50px] shadow-2xl shadow-blue-100/50 border border-blue-50 hover:shadow-blue-200/50 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-16 -mt-16 group-hover:bg-blue-600 transition-all duration-500 opacity-20 group-hover:opacity-10"></div>
              
              <div className={`w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-blue-100/20 group-hover:rotate-6`}>
                <service.icon size={40} />
              </div>
              
              <h3 className="text-2xl font-black text-blue-950 mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-500 text-base leading-relaxed mb-8 font-medium">
                {service.desc}
              </p>
              
              <div className="space-y-3">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-bold text-blue-900/70">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-gray-50">
                <Link to="/contact" className="text-blue-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                  {t.common.learnMore}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How it Works */}
        <section className="mt-40">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-blue-950 tracking-tight">{t.services.howItWorks}</h2>
            <p className="text-gray-400 font-medium max-w-2xl mx-auto">{t.services.howItWorksDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-blue-100 -translate-y-1/2 z-0"></div>
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 text-center space-y-6"
              >
                <div className="w-24 h-24 bg-white border-4 border-blue-50 rounded-[35px] flex items-center justify-center mx-auto shadow-xl shadow-blue-100/50 text-blue-600 group hover:bg-blue-600 hover:text-white transition-all duration-500">
                  <step.icon size={40} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-blue-950 tracking-tight">{step.title}</h4>
                  <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="mt-40 bg-blue-600 rounded-[80px] p-16 lg:p-24 text-center text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full -mr-32 -mb-32 blur-3xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl lg:text-6xl font-black mb-8 tracking-tighter leading-tight">{t.services.needCustom}</h3>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto font-medium">
              {t.services.customDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/contact" className="w-full sm:w-auto bg-white text-blue-600 px-12 py-6 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-3">
                {t.services.contactSales}
                <ArrowRight size={24} />
              </Link>
              <Link to="/auth" className="w-full sm:w-auto bg-blue-700 text-white px-12 py-6 rounded-2xl font-black text-xl border border-blue-500/30 hover:bg-blue-800 transition-all flex items-center justify-center">
                {t.nav.getStarted}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
