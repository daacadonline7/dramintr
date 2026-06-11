import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, ShieldCheck, HelpCircle, Send, ArrowLeft, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

const RefundPolicy: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="refund-policy-page"
      className="pt-32 pb-24 px-8 min-h-screen bg-[#f8faff]"
    >
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/" 
          id="back-home-link"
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
                <RefreshCw size={32} className="animate-spin-slow" />
              </div>
              <div>
                <h1 className="text-4xl font-black text-blue-900 tracking-tight" id="refund-policy-title">Refund Policy</h1>
                <p className="text-blue-600/60 font-bold uppercase tracking-widest text-sm mt-1">Dramin Teleradiology • Last Updated: June 2026</p>
              </div>
            </div>

            <p className="text-blue-900/70 text-lg mb-12 font-medium leading-relaxed">
              At Dramin Teleradiology, we strive to deliver medical diagnostic and reporting services of the highest healthcare standards. This Refund Policy describes the conditions under which you are eligible for refunds, the exceptions, and the process for requesting a refund across our payment options (Zaad, Edahab, Premier Bank, PayPal, and Credit/Debit Cards).
            </p>

            <div className="prose prose-blue max-w-none space-y-12 text-blue-900/80 leading-relaxed font-medium">
              
              {/* SECTION 1: ELIGIBILITY */}
              <section className="space-y-6" id="section-eligibility">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">01</span>
                  Eligibility for Refunds
                </h2>
                <p>
                  We strive to ensure complete accuracy. You may request a refund under the following eligible conditions:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                  <li className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/70 flex items-start gap-3">
                    <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full shrink-0"></div>
                    <div>
                      <span className="font-bold text-blue-950 block">Technical Failures</span>
                      If the uploaded scans cannot be parsed or visualized due to our platform errors and no diagnostics can be run.
                    </div>
                  </li>
                  <li className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/70 flex items-start gap-3">
                    <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full shrink-0"></div>
                    <div>
                      <span className="font-bold text-blue-950 block">Delay Beyond Commitment</span>
                      If the reporting standard turnaround time (TAT) is exceeded by more than 48 hours without prior medical justification.
                    </div>
                  </li>
                  <li className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/70 flex items-start gap-3">
                    <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full shrink-0"></div>
                    <div>
                      <span className="font-bold text-blue-950 block">Double Transactions</span>
                      Accidental duplicate payments processed via mobile wallets or credit cards for the same radiological scan session.
                    </div>
                  </li>
                  <li className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/70 flex items-start gap-3">
                    <div className="w-2 h-2 mt-2 bg-blue-600 rounded-full shrink-0"></div>
                    <div>
                      <span className="font-bold text-blue-950 block">Cancellation Prior to Assignment</span>
                      If the patient cancels the order before indeed being assigned to any specialist radiologist.
                    </div>
                  </li>
                </ul>
              </section>

              {/* SECTION 2: NON-REFUNDABLE */}
              <section className="space-y-6" id="section-non-refundable">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">02</span>
                  Non-Refundable Services
                </h2>
                <p>
                  Due to the nature of professional medical specialist services, we cannot offer refunds under the following circumstances:
                </p>
                <div className="bg-amber-50/60 p-6 rounded-3xl border border-amber-200/60 space-y-4">
                  <div className="flex gap-3 items-start">
                    <HelpCircle className="text-amber-600 shrink-0 mt-1" size={20} />
                    <p className="text-amber-950 font-bold text-sm">
                      Completed Diagnostic Reviews: Once our licensed radiologist reviews the uploaded scan image and submits the signed report, the professional fee is non-refundable.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <HelpCircle className="text-amber-600 shrink-0 mt-1" size={20} />
                    <p className="text-amber-950 font-bold text-sm">
                      Substandard Scan Uploads: Refunds will not be granted if the report results are inconclusive or delayed because the user uploaded low-resolution or corrupted scan files. File specifications must be verified prior to uploading.
                    </p>
                  </div>
                </div>
              </section>

              {/* SECTION 3: REQUST PROCESS */}
              <section className="space-y-6" id="section-refund-process">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">03</span>
                  Refund Request Process
                </h2>
                <p>
                  To request a refund officially, please follow these steps to guarantee safe and secure processing:
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">1</div>
                    <div>
                      <p className="font-bold text-blue-950">Gather Documentation</p>
                      <p className="text-sm text-blue-900/70">Prepare your payment receipt, transaction ID, scan referral code, and exact amount paid.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm shrink-0">2</div>
                    <div>
                      <p className="font-bold text-blue-950">Submit Request Page</p>
                      <p className="text-sm text-blue-900/70">Email our support office or initiate a support request via the patient portal billing settings, providing the reason for the refund.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* SECTION 4: PROCESSING TIME */}
              <section className="space-y-6" id="section-processing-time">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">04</span>
                  Processing and Pay-out Times
                </h2>
                <p>
                  Once approved, funds are returned directly to the payment source used during checkout to maintain tracking conformity. Estimated refund completion times are:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 list-none p-0">
                  <li className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 text-center">
                    <span className="font-black text-emerald-800 block text-lg">1 - 2 Days</span>
                    <span className="text-xs text-emerald-950 font-bold uppercase tracking-wider">Zaad & Edahab</span>
                  </li>
                  <li className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 text-center">
                    <span className="font-black text-blue-800 block text-lg">3 - 5 Days</span>
                    <span className="text-xs text-blue-950 font-bold uppercase tracking-wider">Premier Wallet</span>
                  </li>
                  <li className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 text-center">
                    <span className="font-black text-indigo-800 block text-lg">5 - 10 Days</span>
                    <span className="text-xs text-indigo-950 font-bold uppercase tracking-wider">PayPal and Cards</span>
                  </li>
                </ul>
              </section>

              {/* SECTION 5: CONTACT INFORMATION */}
              <section className="space-y-6 pt-8 border-t border-blue-50" id="section-contact">
                <h2 className="text-2xl font-black text-blue-900 flex items-center gap-3">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">05</span>
                  Contact Information
                </h2>
                <p>
                  If you have questions about your billing, duplicates, or to check on an ongoing refund status, our finance compliance desk is here 24 hours a day to assist you:
                </p>
                <div className="bg-blue-900 text-white rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
                  <div className="space-y-1">
                    <p className="font-bold text-lg">Finance & Compliance Desk</p>
                    <p className="text-blue-200 text-sm">Email: refunds@dramin.com</p>
                    <p className="text-blue-200 text-sm">Hargeisa Support: +252 639003990</p>
                  </div>
                  <a 
                    href="mailto:refunds@dramin.com" 
                    className="px-6 py-4 bg-white text-blue-900 font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center gap-2"
                  >
                    <Send size={18} />
                    Send Inquiry
                  </a>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RefundPolicy;
