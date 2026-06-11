import React from 'react';
import { motion } from 'motion/react';
import { FileText, Gavel, Scale, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfService: React.FC = () => {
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
                <FileText size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-black text-blue-900 tracking-tight">Terms of Service</h1>
                <p className="text-blue-600/60 font-bold uppercase tracking-widest text-sm mt-1">Last Updated: April 2026</p>
              </div>
            </div>

            <div className="prose prose-blue max-w-none space-y-12 text-blue-900/80 leading-relaxed font-medium">
              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">01</span>
                  Acceptance of Terms
                </h2>
                <p>
                  By accessing or using the Dramin Teleradiology platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">02</span>
                  Service Description
                </h2>
                <p>
                  Dramin Teleradiology provides a platform for medical imaging analysis and reporting. Our services are intended for use by medical professionals and patients for diagnostic purposes.
                </p>
                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex gap-4 items-start">
                  <AlertCircle className="text-amber-600 shrink-0 mt-1" size={24} />
                  <p className="text-sm text-amber-900 font-bold leading-relaxed">
                    Our reports are based on the images provided. They are intended to assist in medical diagnosis and should be reviewed by a qualified physician.
                  </p>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">03</span>
                  User Responsibilities
                </h2>
                <p>
                  You are responsible for providing accurate medical information and images. You must also maintain the confidentiality of your account credentials.
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Provide Accurate Data
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Maintain Account Security
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Comply with Local Laws
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Pay for Services Rendered
                  </li>
                </ul>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">04</span>
                  Payment and Refunds
                </h2>
                <p>
                  Payments for reports are processed securely. Refunds may be issued at our discretion in cases of technical error or service failure.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">05</span>
                  Limitation of Liability
                </h2>
                <p>
                  Dramin Teleradiology is not liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability is limited to the amount paid for the specific service in question.
                </p>
              </section>

              <section className="space-y-6">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm">06</span>
                  Governing Law
                </h2>
                <p>
                  These terms are governed by the laws of Somaliland. Any disputes will be resolved in the courts of Hargeisa.
                </p>
              </section>

              <section className="pt-12 border-t border-blue-50">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Scale size={24} />
                    </div>
                    <p className="text-sm font-bold text-blue-900">Fair and transparent terms.</p>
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

export default TermsOfService;
