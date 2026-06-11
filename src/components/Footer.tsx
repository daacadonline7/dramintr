import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone, ShieldCheck, Star, Globe, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import SubscribeSection from './SubscribeSection';
import PaymentMethods from './PaymentMethods';
import AppDownload from './AppDownload';
import { motion } from 'motion/react';

const Footer: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="bg-[#07111b] text-white relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* PRE-FOOTER CTA */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group overflow-hidden rounded-[40px] bg-gradient-to-br from-blue-600 to-indigo-700 p-8 lg:p-16 text-center shadow-2xl shadow-blue-900/20"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-black mb-6 tracking-tight">
              {t.footer.ctaTitle}
            </h2>
            <p className="text-blue-100 text-lg mb-10 opacity-90">
              {t.hero.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/portal" 
                className="w-full sm:w-auto px-10 py-5 bg-white text-blue-600 font-black rounded-2xl hover:bg-blue-50 transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-xl"
              >
                {t.footer.ctaButton}
                <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto px-10 py-5 bg-blue-500/20 backdrop-blur-md border border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-all"
              >
                {t.footer.contactUs}
              </Link>
            </div>
            
            {/* Trust markers under CTA */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-blue-100/60 text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2"><CheckCircle2 size={14} /> No Credit Card Required</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={14} /> 24/7 Expert Support</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={14} /> Cancel Anytime</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SOCIAL PROOF & TRUST BADGES */}
      <div className="max-w-7xl mx-auto px-6 py-10 border-b border-white/5">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          {/* Social Proof */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="flex items-center gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              <span className="ml-2 text-white font-black text-lg">{t.footer.ratings}</span>
            </div>
            <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">
              {t.footer.socialProof}
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all duration-500">
                <Lock size={20} className="text-blue-400" />
              </div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">{t.footer.secure}</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/10 transition-all duration-500">
                <Globe size={20} className="text-emerald-400" />
              </div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">{t.footer.global}</span>
            </div>
            <div className="flex flex-col items-center gap-2 group cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all duration-500">
                <ShieldCheck size={20} className="text-purple-400" />
              </div>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">{t.footer.protected}</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* BRAND COLUMN */}
          <div className="space-y-8">
            <Link to="/" className="text-3xl font-black tracking-tighter hover:opacity-80 transition-opacity">
              DRAMIN<span className="text-blue-500">.</span>
            </Link>
            <p className="text-gray-400 text-base leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* SERVICES COLUMN */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">{t.footer.services}</h4>
            <ul className="space-y-4">
              {['Teleradiology', 'Ultrasound', 'Second Opinion', 'Expert Consultation'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-gray-400 hover:text-white hover:translate-x-2 transition-all inline-block font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS COLUMN */}
          <div>
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              {[
                { name: t.nav.home, path: '/' },
                { name: t.nav.about, path: '/about' },
                { name: t.nav.blog, path: '/blog' },
                { name: t.nav.contact, path: '/contact' },
                { name: t.nav.portal, path: '/portal' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white hover:translate-x-2 transition-all inline-block font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT COLUMN */}
          <div className="space-y-8">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">{t.footer.contactUs}</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="mt-1 p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <MapPin size={16} />
                </div>
                <p className="text-gray-400 text-sm font-medium">Hargeisa, Somaliland<br/>Main Medical District</p>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="mt-1 p-2 bg-emerald-500/10 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Phone size={16} />
                </div>
                <p className="text-gray-400 text-sm font-medium">+252 639003990<br/>Available 24/7</p>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="mt-1 p-2 bg-purple-500/10 rounded-lg text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                  <Mail size={16} />
                </div>
                <p className="text-gray-400 text-sm font-medium">info@dramin.com<br/>Support Desk</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* NEWSLETTER SECTION */}
      <div className="border-t border-white/5">
        <SubscribeSection />
      </div>

      {/* APP DOWNLOAD & PAYMENT SECTION */}
      <div className="bg-white/[0.02] border-y border-white/5">
        <AppDownload />
        <PaymentMethods />
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          {/* Copyright */}
          <div className="text-center lg:text-left space-y-2">
            <p className="text-gray-500 text-sm font-medium">
              © 2026 <span className="text-white">Dramin Teleradiology</span>. {t.footer.rights}
            </p>
            <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
              {t.footer.designedBy}
            </p>
          </div>

          {/* Language Switcher */}
          <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
            {['EN', 'SO'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang as any)}
                className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${
                  language === lang 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'text-gray-500 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-8 text-xs font-black text-gray-500 uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-white transition-colors">{t.footer.privacy}</Link>
            <Link to="/terms" className="hover:text-white transition-colors">{t.footer.terms}</Link>
            <Link to="/refund" className="hover:text-white transition-colors">{t.footer.refund}</Link>
          </div>
        </div>

        {/* Final Trust Marker */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-6 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-[0.3em]">
            <ShieldCheck size={14} className="text-blue-500" />
            HIPAA COMPLIANT
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-[0.3em]">
            <ShieldCheck size={14} className="text-emerald-500" />
            ISO 9001 CERTIFIED
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase tracking-[0.3em]">
            <ShieldCheck size={14} className="text-purple-500" />
            GDPR PROTECTED
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
