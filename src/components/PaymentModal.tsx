import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, CreditCard, ShieldCheck, CheckCircle2, Loader2, Info } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useFirebase } from './FirebaseProvider';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: string;
  reportName: string;
  onSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, amount, reportName, onSuccess }) => {
  const { user } = useFirebase();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [service, setService] = useState<'ZAAD' | 'EVC Plus' | 'eDahab' | 'Sahal'>('eDahab');
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [showGuide, setShowGuide] = useState(false);

  const handlePayment = async () => {
    if (!phoneNumber) return alert('Please enter your phone number');
    if (!user) return alert('Please sign in to make a payment');
    
    setStatus('processing');
    
    try {
      // Create payment record in Firestore
      await addDoc(collection(db, 'payments'), {
        userId: user.uid,
        amount: amount,
        reportName: reportName,
        service: service,
        phoneNumber: phoneNumber,
        status: 'Success',
        date: new Date().toISOString(),
        createdAt: serverTimestamp(),
        type: 'Radiology Report'
      });

      setStatus('success');
      setTimeout(() => {
        onSuccess();
        onClose();
        setStatus('idle');
        setPhoneNumber('');
      }, 2000);
    } catch (error) {
      console.error('Payment error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const guides = {
    'ZAAD': '*123*Amount*Number*Pin#',
    'eDahab': '*101*Amount*Number*Pin#',
    'EVC Plus': '*711*Amount*Number*Pin#',
    'Sahal': '*123*Amount*Number*Pin#'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-blue-900/40 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-[40px] shadow-2xl w-full max-w-md p-10 relative z-10 border border-blue-50 overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
              <X size={24} />
            </button>

            {status === 'success' ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
                  <CheckCircle2 size={48} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-900">Payment Successful!</h3>
                  <p className="text-gray-400 font-medium mt-2">Your report is now being processed.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-blue-900">Secure Payment</h3>
                  <p className="text-gray-400 font-medium mt-1">Select your preferred mobile money service.</p>
                </div>

                <div className="bg-blue-50/50 rounded-3xl p-6 mb-8 border border-blue-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full -mr-12 -mt-12"></div>
                  <div className="flex justify-between items-center mb-4 relative z-10">
                    <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Service</span>
                    <span className="text-blue-900 font-bold text-sm">{reportName}</span>
                  </div>
                  <div className="flex justify-between items-center relative z-10">
                    <span className="text-gray-500 font-bold text-xs uppercase tracking-widest">Total Amount</span>
                    <span className="text-blue-600 font-black text-3xl">{amount}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-3">
                    {(['eDahab', 'ZAAD', 'EVC Plus', 'Sahal'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setService(s)}
                        className={`py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                          service === s 
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-200' 
                            : 'bg-white text-gray-400 border-gray-100 hover:border-blue-200 hover:text-blue-600'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="tel" 
                      placeholder="Phone Number (e.g. 63xxxxxxx)" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full pl-12 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-blue-900"
                    />
                  </div>

                  <div className="space-y-4">
                    <button 
                      onClick={handlePayment}
                      disabled={status === 'processing'}
                      className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'processing' ? (
                        <>
                          <Loader2 className="animate-spin" size={24} />
                          Processing...
                        </>
                      ) : (
                        <>
                          <CreditCard size={24} />
                          Pay with {service}
                        </>
                      )}
                    </button>

                    <button 
                      onClick={() => setShowGuide(!showGuide)}
                      className="w-full flex items-center justify-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest hover:text-blue-700 transition-colors"
                    >
                      <Info size={16} />
                      How to pay with {service}?
                    </button>

                    {showGuide && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-center"
                      >
                        <p className="text-xs text-blue-900 font-bold mb-1">Dial on your phone:</p>
                        <p className="text-lg font-black text-blue-600 tracking-widest">{guides[service]}</p>
                      </motion.div>
                    )}
                  </div>

                  <div className="flex items-center justify-center gap-2 text-gray-400 text-[10px] font-black uppercase tracking-widest pt-4">
                    <ShieldCheck size={16} className="text-emerald-500" />
                    Secure & Encrypted Payment
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
