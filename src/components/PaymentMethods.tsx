import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, X, Phone, User, CheckCircle2, Clock, AlertCircle, Download, Loader2, CreditCard } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import QRCode from "react-qr-code";
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from "jspdf";

type PaymentStatus = 'idle' | 'pending' | 'success' | 'expired';

const PaymentMethods: React.FC = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [amount, setAmount] = useState<string>("");
  const [status, setStatus] = useState<PaymentStatus>('idle');
  const [timeLeft, setTimeLeft] = useState(120);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const payments = [
    { 
      name: "Zaad", 
      logo: "https://zaad.so/wp-content/uploads/2021/04/ZAAD-Logo-1.png",
      alt: "Zaad Service Logo",
      phone: "00252634004385",
      recipient: "Ali Mohamed Ahmed",
      color: "#1d4ed8"
    },
    { 
      name: "Edahab", 
      logo: "https://edahab.com/assets/images/logo.png",
      alt: "E-Dahab Logo",
      phone: "00252634004385",
      recipient: "Ali Mohamed Ahmed",
      color: "#059669"
    },
    { 
      name: "Premier", 
      logo: "https://premierbank.so/wp-content/uploads/2020/06/Premier-Bank-Logo.png",
      alt: "Premier Bank Logo",
      phone: "00252634004385",
      recipient: "Ali Mohamed Ahmed",
      color: "#00a859"
    },
    { 
      name: "PayPal", 
      logo: "https://www.vectorlogo.zone/logos/paypal/paypal-ar21.svg",
      alt: "PayPal Logo",
      phone: "00252634004385",
      recipient: "Ali Mohamed Ahmed",
      color: "#003087"
    },
  ];

  useEffect(() => {
    if (selectedPayment) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % payments.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [payments.length, selectedPayment]);

  // Timer Logic
  useEffect(() => {
    if (status === 'pending' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && status === 'pending') {
      setStatus('expired');
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, timeLeft]);

  // Fake API Checker
  useEffect(() => {
    if (status === 'pending') {
      const successTimeout = setTimeout(() => {
        // Simulate random success after 5-15 seconds
        if (status === 'pending') {
          setStatus('success');
        }
      }, Math.random() * 10000 + 5000);

      return () => clearTimeout(successTimeout);
    }
  }, [status]);

  const handleImageError = (index: number) => {
    setImageError(prev => ({ ...prev, [index]: true }));
  };

  const startPayment = (name: string) => {
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount first.");
      return;
    }
    setSelectedPayment(name);
    setStatus('pending');
    setTimeLeft(120);
  };

  const resetModal = () => {
    setSelectedPayment(null);
    setStatus('idle');
    setTimeLeft(120);
    setAmount("");
  };

  const generateReceipt = () => {
    const doc = new jsPDF();
    const currentMethod = payments.find(p => p.name === selectedPayment);
    
    doc.setFontSize(22);
    doc.text("Payment Receipt", 20, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleString()}`, 20, 30);
    doc.text(`Transaction ID: TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`, 20, 40);
    doc.line(20, 45, 190, 45);
    
    doc.text(`Payment Method: ${selectedPayment}`, 20, 55);
    doc.text(`Amount: $${amount} USD`, 20, 65);
    doc.text(`Recipient: ${currentMethod?.recipient}`, 20, 75);
    doc.text(`Phone: ${currentMethod?.phone}`, 20, 85);
    
    doc.line(20, 95, 190, 95);
    doc.text("Status: SUCCESSFUL", 20, 105);
    
    doc.save(`receipt-${selectedPayment}-${Date.now()}.pdf`);
  };

  const currentMethod = payments.find(p => p.name === selectedPayment);

  return (
    <div className="w-full flex flex-col justify-center items-center py-8 lg:py-16 overflow-hidden">
      
      {/* Amount Input Section */}
      <div className="w-[95%] max-w-md mb-8 animate-fadeIn">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl">
          <label className="block text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-3 ml-1">
            Payment Amount (USD)
          </label>
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative flex items-center">
              <span className="absolute left-5 text-2xl font-black text-white/50">$</span>
              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-2xl py-5 pl-12 pr-6 text-2xl font-black text-white outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all placeholder:text-white/20"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="w-[95%] max-w-5xl p-6 lg:p-12 rounded-2xl lg:rounded-[40px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group">
        
        {/* Background Decorative Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Title Section */}
        <div className="mb-8 lg:mb-12 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
            <ShieldCheck size={14} />
            {t.footer.securePayments}
          </div>
          <h2 className="text-xl lg:text-4xl font-black text-white tracking-tight">
            {t.payment.title}
          </h2>
          <p className="text-gray-400 mt-3 text-sm lg:text-base max-w-xl mx-auto lg:mx-0">
            {t.payment.desc}
          </p>
        </div>

        {/* Logos Grid */}
        <div className="flex justify-center items-center gap-4 lg:gap-8 flex-wrap">
          {payments.map((item, index) => (
            <div
              key={index}
              className={`relative w-36 h-28 lg:w-40 lg:h-28 flex items-center justify-center rounded-2xl lg:rounded-3xl transition-all duration-700 cursor-pointer overflow-hidden group/logo
              ${
                active === index
                  ? "scale-110 bg-white/10 shadow-[0_0_40px_rgba(0,150,255,0.4)] border border-blue-400/30 z-10"
                  : "opacity-0 scale-90 grayscale lg:opacity-30 lg:flex hidden hover:opacity-100 hover:grayscale-0"
              }`}
              onClick={() => startPayment(item.name)}
            >
              {imageError[index] ? (
                <span className="text-white font-black text-xs uppercase tracking-widest text-center px-2">
                  {item.name}
                </span>
              ) : (
                <img
                  src={item.logo}
                  alt={item.alt}
                  className="max-h-12 lg:max-h-12 w-auto object-contain transition-all duration-700 px-4"
                  onError={() => handleImageError(index)}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              )}

              {/* Click to pay overlay */}
              <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-black text-[8px] uppercase tracking-widest bg-blue-600 px-3 py-1.5 rounded-full shadow-lg">Pay Now</span>
              </div>

              {/* Glow animation border */}
              {active === index && (
                <div className="absolute inset-0 rounded-2xl lg:rounded-3xl border-2 border-blue-400/50 animate-pulse blur-[2px] opacity-60"></div>
              )}
            </div>
          ))}
        </div>

        {/* Indicators & Trust Badges */}
        <div className="mt-8 lg:mt-12 flex flex-col items-center gap-6">
          <div className="flex justify-center gap-3">
            {payments.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? "w-10 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" : "w-2 bg-gray-600 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6 text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] opacity-80">
            <span className="flex items-center gap-1.5">✔ SSL SECURED</span>
            <span className="flex items-center gap-1.5">✔ FAST PROCESSING</span>
            <span className="flex items-center gap-1.5">✔ TRUSTED WORLDWIDE</span>
          </div>
        </div>

      </div>

      {/* FINTECH MODAL */}
      <AnimatePresence>
        {selectedPayment && currentMethod && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              className="bg-white rounded-[40px] w-full max-w-sm relative shadow-[0_0_80px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-8 pb-0 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100">
                    <img src={currentMethod.logo} alt={currentMethod.name} className="max-h-5 w-auto object-contain" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 tracking-tight leading-none">{currentMethod.name}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Payment Portal</p>
                  </div>
                </div>
                <button
                  onClick={resetModal}
                  className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-900 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8">
                <AnimatePresence mode="wait">
                  {status === 'pending' && (
                    <motion.div
                      key="pending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      {/* Timer & Amount */}
                      <div className="flex justify-between items-end">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount Due</p>
                          <p className="text-3xl font-black text-gray-900 tracking-tight">${amount}</p>
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${timeLeft < 30 ? 'bg-red-50 border-red-100 text-red-500' : 'bg-blue-50 border-blue-100 text-blue-500'}`}>
                          <Clock size={14} className={timeLeft < 30 ? 'animate-pulse' : ''} />
                          <span className="text-xs font-black tabular-nums">
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* QR Code */}
                      <div className="relative group">
                        <div className="absolute -inset-4 bg-gray-50 rounded-[40px] border border-gray-100"></div>
                        <div className="relative bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex flex-col items-center">
                          <QRCode
                            value={`PAY:${selectedPayment}:${amount}:${currentMethod.phone}:${currentMethod.recipient}`}
                            size={180}
                            className="w-full h-auto"
                          />
                          <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest animate-pulse">
                            <Loader2 size={12} className="animate-spin" />
                            Waiting for payment...
                          </div>
                        </div>
                      </div>

                      {/* Recipient Info */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <div className="flex items-center gap-3">
                            <User size={16} className="text-gray-400" />
                            <span className="text-xs font-bold text-gray-600">{currentMethod.recipient}</span>
                          </div>
                          <ShieldCheck size={16} className="text-emerald-500" />
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <Phone size={16} className="text-gray-400" />
                          <span className="text-xs font-bold text-gray-600">{currentMethod.phone}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {status === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6"
                    >
                      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
                        <CheckCircle2 size={48} className="text-emerald-600" />
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Payment Verified</h3>
                      <p className="text-gray-500 text-sm font-medium mb-8">
                        Transaction completed successfully. You can now download your receipt.
                      </p>
                      
                      <div className="space-y-3">
                        <button
                          onClick={generateReceipt}
                          className="w-full py-4 bg-gray-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-2 shadow-xl"
                        >
                          <Download size={16} />
                          Download Receipt (PDF)
                        </button>
                        <button
                          onClick={resetModal}
                          className="w-full py-4 bg-gray-100 text-gray-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all"
                        >
                          Back to Home
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {status === 'expired' && (
                    <motion.div
                      key="expired"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-6"
                    >
                      <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-500/20">
                        <AlertCircle size={48} className="text-red-600" />
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Session Expired</h3>
                      <p className="text-gray-500 text-sm font-medium mb-8">
                        The payment window has closed. Please try initiating the payment again.
                      </p>
                      <button
                        onClick={resetModal}
                        className="w-full py-4 bg-gray-900 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-black transition-all shadow-xl"
                      >
                        Try Again
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Secure Footer */}
              <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-4">
                <div className="flex items-center gap-1.5 text-[8px] font-black text-gray-400 uppercase tracking-widest">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  PCI-DSS COMPLIANT
                </div>
                <div className="w-px h-3 bg-gray-200"></div>
                <div className="flex items-center gap-1.5 text-[8px] font-black text-gray-400 uppercase tracking-widest">
                  <CreditCard size={12} className="text-blue-500" />
                  ENCRYPTED
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PaymentMethods;
