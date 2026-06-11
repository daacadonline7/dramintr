import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User as UserIcon, Stethoscope, ArrowRight, Loader2 } from 'lucide-react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';

import Logo from './Logo';
import { useLanguage } from '../lib/LanguageContext';

interface AuthProps {
  onLogin: (role: 'patient' | 'doctor' | 'admin') => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'patient' | 'doctor' | 'admin'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        onLogin(userData.role as any);
      } else {
        // Create new user profile with the selected role
        const userData = {
          uid: user.uid,
          name: user.displayName || 'Google User',
          email: user.email,
          role: role,
          status: role === 'doctor' ? 'Pending' : 'Active',
          joined: new Date().toISOString(),
        };
        
        await setDoc(doc(db, 'users', user.uid), userData);
        onLogin(role);
      }
    } catch (err: any) {
      console.error('Google Auth error:', err);
      setError(err.message || 'An error occurred during Google authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          onLogin(userData.role as any);
        } else {
          // Handle case where user exists in Auth but not in Firestore
          setError("User profile not found. Please contact support.");
          await auth.signOut();
        }
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: fullName });
        
        // Create user profile in Firestore
        const userData = {
          uid: userCredential.user.uid,
          name: fullName,
          email: email,
          role: role,
          status: role === 'doctor' ? 'Pending' : 'Active',
          joined: new Date().toISOString(),
        };
        
        await setDoc(doc(db, 'users', userCredential.user.uid), userData);
        onLogin(role);
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile Header (Logo only on mobile top) */}
      <div className="lg:hidden p-6 bg-[#f8faff] flex justify-center">
        <Logo iconSize={24} />
      </div>

      {/* Mobile Image Overlay (Top on mobile) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:hidden h-64 relative"
      >
        <img 
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600" 
          alt="Professional Doctor" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f8faff] to-transparent"></div>
      </motion.div>

      {/* Left Side: Text + Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-20 bg-[#f8faff] relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg space-y-10"
        >
          <div className="space-y-8">
            <div className="hidden lg:block">
              <Logo iconSize={32} />
            </div>
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl lg:text-6xl font-black text-[#1e3a8a] leading-[1.1] tracking-tight"
              >
                {t.auth.title} <br />
                <span className="text-blue-600">{t.auth.subtitle}</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg lg:text-xl text-gray-600 font-medium leading-relaxed max-w-md"
              >
                {isLogin 
                  ? t.auth.welcomeBack 
                  : t.auth.joinToday}
              </motion.p>
            </div>
          </div>

          <div className="flex gap-2 p-1 bg-blue-50/50 rounded-2xl border border-blue-100 max-w-sm">
            {(['patient', 'doctor', 'admin'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  role === r ? 'bg-white text-blue-600 shadow-lg shadow-blue-100 border border-blue-100' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {r === 'patient' ? t.auth.patient : r === 'doctor' ? t.auth.doctor : t.auth.admin}
              </button>
            ))}
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium">
              {error}
            </div>
          )}

          <form className="space-y-6 max-w-md" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{t.auth.fullName}</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe" 
                    className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium shadow-sm"
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{t.auth.email}</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium shadow-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">{t.auth.password}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium shadow-sm"
                />
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : (isLogin ? t.auth.login : t.auth.createAccount)}
              {!loading && <ArrowRight size={20} />}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#f8faff] px-4 text-gray-400 font-bold tracking-widest">{t.auth.orContinueWith}</span>
              </div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white border border-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-sm shadow-sm hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              <img src="https://www.gstatic.com/firebase/static/bin/white/google.svg" alt="Google" className="w-5 h-5" />
              {isLogin ? t.auth.signInGoogle : t.auth.signUpGoogle}
            </button>
          </form>

          <div className="max-w-md text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-blue-600 hover:underline"
            >
              {isLogin ? t.auth.noAccount : t.auth.hasAccount}
            </button>
          </div>

          {role === 'doctor' && (
            <div className="p-5 bg-blue-50 rounded-3xl flex items-center gap-4 border border-blue-100 max-w-md">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                <Stethoscope size={24} />
              </div>
              <p className="text-xs text-blue-800 font-medium leading-relaxed">
                {t.auth.doctorNotice}
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Right Side: Image (Slide-in on desktop) */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <motion.img 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200&h=1600" 
          alt="Professional Doctor" 
          className="absolute inset-0 w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div 
          className="absolute inset-0" 
          style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.9), rgba(0,0,255,0.2))' }}
        ></div>
      </div>
    </div>
  );
};

export default Auth;
