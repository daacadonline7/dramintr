import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-8 min-h-screen bg-[#f8faff]"
    >
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-blue-600 font-bold mb-12 hover:gap-3 transition-all group"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="bg-white rounded-[40px] p-12 md:p-16 border border-blue-50 shadow-2xl shadow-blue-100/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                <Shield size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-black text-blue-900 tracking-tight">Privacy Policy</h1>
                <p className="text-blue-600/60 font-bold uppercase tracking-widest text-sm mt-1">Last Updated: April 2026</p>
              </div>
            </div>

            <div className="prose prose-blue max-w-none space-y-12 text-blue-900/80 leading-relaxed font-medium">
              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">01</span>
                  Introduction
                </h2>
                <p>
                  At Dramin Teleradiology, we are committed to protecting your personal and medical information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our radiological reporting platform.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">02</span>
                  Data Collection
                </h2>
                <p>
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Personal Identification (Name, Email)
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Medical Images (X-Rays, CT, MRI)
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Radiological Interpretations
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Billing and Payment Information
                  </li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">03</span>
                  How We Use Your Data
                </h2>
                <p>
                  Your data is used exclusively for providing medical diagnostic services, processing payments, and improving our platform's accuracy. We never sell your personal or medical data to third parties.
                </p>
                <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex gap-4 items-start">
                  <Lock className="text-indigo-600 shrink-0 mt-1" size={24} />
                  <p className="text-sm text-indigo-900 font-bold leading-relaxed">
                    All medical data is encrypted at rest and in transit using industry-standard AES-256 encryption protocols.
                  </p>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">04</span>
                  Data Security
                </h2>
                <p>
                  We implement a variety of security measures to maintain the safety of your personal information. Access to your medical reports is strictly limited to authorized medical personnel and yourself.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">05</span>
                  Your Rights
                </h2>
                <p>
                  You have the right to access, correct, or delete your personal information at any time. You can also request a copy of your medical reports in a portable format.
                </p>
              </section>

              <section className="pt-12 border-t border-blue-50">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                      <Shield size={24} />
                    </div>
                    <p className="text-sm font-bold text-blue-900">Your data is safe with us.</p>
                  </div>
                  <p className="text-xs text-blue-400 font-black uppercase tracking-widest">
                    Questions? info@dramin.com
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;
