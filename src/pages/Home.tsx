import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Zap, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Clock, 
  Globe,
  Star,
  Play,
  Plus,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import HospitalSection from '../components/HospitalSection';
import { useLanguage } from '../lib/LanguageContext';
import draminHeroDashboard from '../assets/images/dramin_hero_dashboard_1780780633140.png';

const Home: React.FC = () => {
  const { t } = useLanguage();
  const stats = [
    { label: t.common.radiologists, value: '50+', icon: Users },
    { label: t.common.hospitals, value: '20+', icon: Globe },
    { label: t.common.accuracy, value: '99.9%', icon: Shield },
    { label: t.common.turnaround, value: '4h', icon: Clock }
  ];

  const features = [
    {
      title: t.hero.subspecialty,
      desc: t.hero.subspecialtyDesc,
      icon: Activity,
      color: "blue"
    },
    {
      title: t.hero.rapidTurnaround,
      desc: t.hero.rapidTurnaroundDesc,
      icon: Zap,
      color: "amber"
    },
    {
      title: t.hero.secureCompliant,
      desc: t.hero.secureCompliantDesc,
      icon: Shield,
      color: "emerald"
    }
  ];

  const steps = [
    { number: '01', title: t.hero.uploadScan, desc: t.hero.uploadScanDesc },
    { number: '02', title: t.hero.expertAnalysis, desc: t.hero.expertAnalysisDesc },
    { number: '03', title: t.hero.receiveReport, desc: t.hero.receiveReportDesc }
  ];

  return (
    <div className="min-h-screen bg-[#f8faff] overflow-hidden">
      {/* Premium Hero Section */}
      <section id="home" className="relative pt-32 pb-40 px-8 lg:px-20 overflow-hidden bg-[#0a1f44] text-white rounded-b-[100px]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#00eaff]/15 via-[#0a1f44] to-[#0a1f44] opacity-70 pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-10"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#00eaff]/10 text-[#00eaff] rounded-full text-xs font-black uppercase tracking-[0.3em] border border-[#00eaff]/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00eaff] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00eaff]"></span>
                </span>
                {t.hero.nextGen}
              </div>
              
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-white">
                {t.hero.partneringWith} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00eaff] to-blue-400 drop-shadow-[0_0_30px_rgba(0,234,255,0.3)]">{t.hero.theBest}</span>
              </h1>
              
              <p className="text-xl text-blue-100/60 max-w-xl font-medium leading-relaxed">
                {t.hero.trustedHealthcare} <span className="text-white font-black">{t.hero.hours24}</span>.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                <Link to="/auth" className="w-full sm:w-auto bg-[#00eaff] text-[#0a1f44] px-12 py-6 rounded-2xl font-black text-xl shadow-[0_0_40px_rgba(0,234,255,0.3)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-3">
                  {t.hero.uploadNow}
                  <ArrowRight size={24} />
                </Link>
                <div className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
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

              <div className="flex items-center gap-6 pt-4">
                <p className="text-xs font-black text-blue-100/40 uppercase tracking-[0.3em]">Follow Us</p>
                <div className="flex gap-4">
                  {[
                    { Icon: Facebook, href: "https://facebook.com/dramin" },
                    { Icon: Twitter, href: "https://twitter.com/dramin" },
                    { Icon: Instagram, href: "https://instagram.com/dramin" },
                    { Icon: Linkedin, href: "https://linkedin.com/company/dramin" }
                  ].map(({ Icon, href }, i) => (
                    <a 
                      key={i} 
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/5 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10 hover:border-blue-400 group"
                    >
                      <Icon size={18} className="group-hover:rotate-[360deg] transition-transform duration-500" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 pt-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-[#0a192f] bg-blue-100 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" loading="lazy" />
                    </div>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-bold text-blue-100/60">Trusted by 500+ Medical Professionals</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block"
            >
              {/* Soft medical gradient background for the image */}
              <div className="absolute -inset-20 bg-gradient-to-tr from-blue-600/20 to-[#00eaff]/10 rounded-full blur-[120px] animate-pulse"></div>
              
              <div className="relative bg-white/5 p-4 rounded-[80px] border border-white/10 backdrop-blur-sm overflow-hidden group">
                {/* Futuristic UI Elements (Decorative) */}
                <div className="absolute inset-0 pointer-events-none z-20">
                  <div className="absolute top-10 left-10 w-32 h-32 border-l border-t border-[#00eaff]/20 rounded-tl-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-32 h-32 border-r border-b border-[#00eaff]/20 rounded-br-3xl"></div>
                  
                  {/* Scanning line effect */}
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 w-full h-px bg-[#00eaff]/30 shadow-[0_0_15px_#00eaff]"
                  />

                  {/* Data points */}
                  <div className="absolute top-1/4 right-10 space-y-2">
                    <div className="w-2 h-2 bg-[#00eaff] rounded-full animate-ping"></div>
                    <div className="w-12 h-1 bg-[#00eaff]/20 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-1/4 left-10 space-y-2">
                    <div className="w-2 h-2 bg-[#00eaff] rounded-full animate-ping [animation-delay:1s]"></div>
                    <div className="w-12 h-1 bg-[#00eaff]/20 rounded-full"></div>
                  </div>
                </div>

                <img 
                  src={draminHeroDashboard} 
                  alt="Dramin Teleradiology Dashboard Mockup" 
                  className="w-full h-[700px] rounded-[65px] object-cover shadow-2xl brightness-110 contrast-105 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Subtle blue glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/60 via-transparent to-transparent rounded-[65px] z-10"></div>
                <div className="absolute inset-0 bg-[#00eaff]/5 mix-blend-overlay rounded-[65px] z-10"></div>
                
                {/* Floating Elements */}
                <div className="absolute -left-10 top-1/4 bg-white p-6 rounded-3xl shadow-2xl border border-blue-50 text-blue-950 animate-bounce-slow z-30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Status</p>
                      <p className="text-lg font-black">Report Ready</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-10 bottom-1/4 bg-white p-6 rounded-3xl shadow-2xl border border-blue-50 text-blue-950 animate-float z-30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Turnaround</p>
                      <p className="text-lg font-black">2.4 Hours</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* ECG Animation Section */}
      <div className="ecg-container !mt-0 !mb-0 h-24 bg-[#0a1f44]">
        <div className="ecg-dot !bg-[#00eaff] !shadow-[0_0_20px_#00eaff]"></div>
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="ecg">
          <path 
            d="M0,50 L400,50 L420,20 L440,80 L460,50 L540,50 L560,30 L580,70 L600,50 L1000,50" 
            className="!stroke-[#00eaff] !stroke-[3] !filter-none drop-shadow-[0_0_15px_rgba(0,234,255,0.8)]"
          />
        </svg>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-8 lg:px-20 -mt-20 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[40px] shadow-2xl shadow-blue-100/50 border border-blue-50 text-center space-y-4 group hover:bg-blue-600 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-600 group-hover:bg-white/20 group-hover:text-white transition-all">
                <stat.icon size={28} />
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black text-blue-950 group-hover:text-white tracking-tighter">{stat.value}</p>
                <p className="text-xs font-black text-gray-400 group-hover:text-blue-100 uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <section className="py-40 px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-5xl lg:text-6xl font-black text-blue-950 tracking-tighter">{t.hero.whyChoose}</h2>
            <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
              {t.hero.whyChooseDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-12 bg-white rounded-[50px] shadow-xl shadow-blue-100/20 border border-blue-50 hover:shadow-2xl transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-16 -mt-16 group-hover:bg-blue-600 transition-all duration-500 opacity-20 group-hover:opacity-10"></div>
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-blue-100/20">
                  <feature.icon size={40} />
                </div>
                <h3 className="text-2xl font-black text-blue-950 mb-6 tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-40 bg-white rounded-[100px] px-8 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl lg:text-6xl font-black text-blue-950 tracking-tighter">{t.hero.streamlinedWorkflow}</h2>
                <p className="text-xl text-gray-500 font-medium leading-relaxed">
                  {t.hero.workflowDesc}
                </p>
              </div>

              <div className="space-y-10">
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-8 group"
                  >
                    <div className="text-5xl font-black text-blue-100 group-hover:text-blue-600 transition-colors leading-none">
                      {step.number}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-black text-blue-950 tracking-tight">{step.title}</h4>
                      <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-10 bg-blue-600/5 rounded-[100px] blur-3xl"></div>
              <div className="relative bg-blue-50 p-8 rounded-[80px] border border-blue-100">
                <div className="bg-white rounded-[60px] p-10 shadow-2xl shadow-blue-200/50 space-y-8">
                  <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                    <h5 className="text-xl font-black text-blue-950">{t.hero.patientPortal}</h5>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-6 bg-blue-50 rounded-3xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                            <Activity size={24} />
                          </div>
                          <div>
                            <p className="font-bold text-blue-950">{t.hero.analysisTitle}</p>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">ID: #DR-2026-0{i}</p>
                          </div>
                        </div>
                        <span className="px-4 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-full">{t.common.completed}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partners Section */}
      <HospitalSection />

      {/* Testimonials Section */}
      <section className="py-40 px-8 lg:px-20 bg-[#f8faff]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-5xl lg:text-6xl font-black text-blue-950 tracking-tighter">{t.hero.whatClientsSay}</h2>
            <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
              {t.hero.testimonialsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Dr. Ahmed Ali",
                role: "Chief Surgeon, Hargeisa General",
                content: "Dramin Teleradiology has revolutionized how we handle radiology reports. The speed and accuracy are unmatched in the region.",
                avatar: "https://i.pravatar.cc/150?u=ahmed"
              },
              {
                name: "Sarah Johnson",
                role: "Patient",
                content: "I needed a second opinion for my MRI scan. The report was detailed, professional, and delivered within hours. Highly recommend!",
                avatar: "https://i.pravatar.cc/150?u=sarah"
              },
              {
                name: "Dr. Mohamed Yusuf",
                role: "Neurologist",
                content: "The sub-specialty expertise provided by Dramin Teleradiology radiologists is exceptional. It's like having a world-class team in your pocket.",
                avatar: "https://i.pravatar.cc/150?u=mohamed"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-12 rounded-[50px] shadow-xl shadow-blue-100/20 border border-blue-50 space-y-8 relative"
              >
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 text-lg leading-relaxed font-medium italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4 pt-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-14 h-14 rounded-2xl object-cover" loading="lazy" />
                  <div>
                    <h4 className="font-black text-blue-950 tracking-tight">{testimonial.name}</h4>
                    <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 px-8 lg:px-20 bg-white rounded-[100px]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24 space-y-6">
            <h2 className="text-5xl lg:text-6xl font-black text-blue-950 tracking-tighter">{t.hero.faq}</h2>
            <p className="text-xl text-gray-400 font-medium leading-relaxed">
              {t.hero.faqDesc}
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "How long does it take to get a report?",
                a: "Our standard turnaround time is 24 hours. However, for emergency cases, we can provide reports in as little as 2-4 hours."
              },
              {
                q: "Is my medical data secure?",
                a: "Absolutely. We use military-grade encryption and are fully HIPAA and GDPR compliant to ensure your data remains private and secure."
              },
              {
                q: "What types of scans can I upload?",
                a: "We support all major radiological formats including X-Ray, CT, MRI, Ultrasound, and PET scans."
              },
              {
                q: "Can I get a second opinion from a specialist?",
                a: "Yes, we have a team of board-certified sub-specialty radiologists who can provide expert second opinions on complex cases."
              }
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-[#f8faff] rounded-[30px] border border-blue-50 space-y-4 group hover:bg-blue-600 transition-all duration-500"
              >
                <h4 className="text-xl font-black text-blue-950 group-hover:text-white transition-colors flex items-center justify-between">
                  {faq.q}
                  <Plus size={20} className="text-blue-600 group-hover:text-white transition-colors" />
                </h4>
                <p className="text-gray-500 font-medium leading-relaxed group-hover:text-blue-100 transition-colors">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 lg:px-20">
        <div className="max-w-7xl mx-auto bg-blue-600 rounded-[80px] p-16 lg:p-32 text-center text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mt-48 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full -mr-48 -mb-48 blur-3xl"></div>
          
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl lg:text-8xl font-black tracking-tighter leading-[0.85]">
                {t.hero.uploadScanTitle} <br />
                <span className="text-blue-200">{t.hero.getExpertReports}</span>
              </h2>
              <p className="text-2xl lg:text-3xl text-blue-100 max-w-3xl mx-auto font-black leading-tight uppercase tracking-tight">
                {t.hero.getProfessionalReport} <span className="text-white underline decoration-blue-400 underline-offset-8">{t.hero.hours24}</span>
              </p>
            </div>
            
            <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-medium leading-relaxed">
              {t.hero.ctaDesc}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
              <Link to="/auth" className="w-full sm:w-auto bg-white text-blue-600 px-16 py-8 rounded-3xl font-black text-2xl shadow-2xl hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-4">
                {t.hero.uploadNow}
                <ArrowRight size={32} />
              </Link>
              <Link to="/contact" className="w-full sm:w-auto bg-blue-700 text-white px-16 py-8 rounded-3xl font-black text-2xl border border-blue-500/30 hover:bg-blue-800 transition-all flex items-center justify-center">
                {t.common.learnMore}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
