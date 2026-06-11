import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Bell, LogOut, User, Menu, X } from 'lucide-react';

import Logo from './Logo';
import { useLanguage } from '../lib/LanguageContext';

interface TopNavProps {
  onLogout: () => void;
  isLoggedIn: boolean;
}

const TopNav: React.FC<TopNavProps> = ({ onLogout, isLoggedIn }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);

  const navLinks = [
    { name: t.nav.home, path: '/', isHome: true },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.services, path: '/services' },
    { name: t.nav.partnerships, path: '/partnerships' },
    { name: t.nav.blog, path: '/blog' },
    { name: t.nav.contact, path: '/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, path: string, isHome?: boolean) => {
    if (isHome && window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="header h-20 bg-white/70 backdrop-blur-md border-b border-white/20 sticky top-0 z-[60] shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
      <div className="container h-full flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link to="/" onClick={(e) => handleNavClick(e, '/', true)}>
            <Logo iconSize={22} />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path, link.isHome)}
                className={({ isActive }) => 
                  `text-sm font-bold uppercase tracking-widest transition-all relative py-2 ${
                    isActive ? 'text-blue-600' : 'text-gray-400 hover:text-blue-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 lg:gap-6">
          <div className="hidden sm:flex items-center gap-4 border-r border-gray-100 pr-6">
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all font-bold text-xs uppercase tracking-widest"
              >
                <Globe size={18} />
                {language}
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
                    <button 
                      onClick={() => { setLanguage('AR'); setIsLangOpen(false); }}
                      className={`w-full px-4 py-3 text-left text-xs font-bold hover:bg-blue-50 transition-all ${language === 'AR' ? 'text-blue-600 bg-blue-50/50' : 'text-gray-600'}`}
                    >
                      Arabic
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl relative transition-all">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
            </button>
          </div>
          
          {isLoggedIn ? (
            <div className="flex items-center gap-2 lg:gap-4">
              <Link 
                to="/portal" 
                className="flex items-center gap-2 px-4 lg:px-5 py-2.5 bg-blue-50 text-blue-600 rounded-xl font-bold text-sm hover:bg-blue-100 transition-all"
              >
                <User size={18} />
                <span className="hidden sm:inline">{t.nav.portal}</span>
              </Link>
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 font-bold text-sm transition-all px-2"
              >
                <LogOut size={20} />
                <span className="hidden md:inline">{t.nav.logout}</span>
              </button>
            </div>
          ) : (
            <Link 
              to="/auth" 
              className="px-6 lg:px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              {t.nav.getStarted}
            </Link>
          )}

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2.5 text-blue-900 bg-blue-50 rounded-xl transition-all"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-white z-50 lg:hidden flex flex-col p-8 space-y-8 animate-in slide-in-from-right duration-300">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={(e) => {
                  setIsMobileMenuOpen(false);
                  handleNavClick(e, link.path, link.isHome);
                }}
                className={({ isActive }) => 
                  `text-2xl font-black tracking-tighter transition-all ${
                    isActive ? 'text-blue-600' : 'text-blue-950'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          
          <div className="pt-8 border-t border-gray-100 space-y-6">
            <div className="flex items-center gap-4">
              <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-gray-50 rounded-2xl text-blue-900 font-bold">
                <Globe size={20} />
                {t.nav.language}
              </button>
              <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-gray-50 rounded-2xl text-blue-900 font-bold">
                <Bell size={20} />
                {t.nav.alerts}
              </button>
            </div>
            
            {!isLoggedIn && (
              <Link 
                to="/auth" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-200"
              >
                {t.nav.getStartedNow}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default TopNav;
