import React, { useState, useEffect } from 'react';
import { CreditCard, Plus, Download, CheckCircle2, AlertCircle, ShieldCheck, Smartphone, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { useFirebase } from './FirebaseProvider';
import { useLanguage } from '../lib/LanguageContext';

interface Invoice {
  id: string;
  date: string;
  amount: string;
  status: string;
  type: string;
}

const Billing: React.FC = () => {
  const { t, language } = useLanguage();
  const { user, userProfile } = useFirebase();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    let q;
    if (userProfile?.role === 'admin') {
      q = query(collection(db, 'payments'), orderBy('date', 'desc'));
    } else {
      q = query(collection(db, 'payments'), where('userId', '==', user.uid), orderBy('date', 'desc'));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const invoicesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Invoice[];
      setInvoices(invoicesData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching invoices:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, userProfile]);

  return (
    <div className="space-y-12 p-8 lg:p-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-blue-900 tracking-tight">{t.billing.title}</h2>
          <p className="text-gray-400 font-medium mt-1">{t.billing.subtitle}</p>
        </div>
        <button className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2">
          <Plus size={18} />
          {t.billing.addPaymentMethod}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-sm overflow-hidden">
            <h3 className="text-xl font-bold text-blue-900 mb-6">{t.billing.recentInvoices}</h3>
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <Loader2 className="animate-spin text-blue-600" size={32} />
                <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{t.billing.loadingInvoices}</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-blue-50/30 border-b border-blue-50">
                      <th className="px-6 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.billing.invoiceId}</th>
                      <th className="px-6 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.billing.date}</th>
                      <th className="px-6 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.billing.amount}</th>
                      <th className="px-6 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.billing.status}</th>
                      <th className="px-6 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest text-right">{t.billing.action}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50">
                    {invoices.length > 0 ? (
                      invoices.map((invoice) => (
                        <tr key={invoice.id} className="hover:bg-blue-50/20 transition-colors">
                          <td className="px-6 py-4">
                            <span className="font-bold text-gray-800">#{invoice.id.slice(-6).toUpperCase()}</span>
                            <p className="text-xs text-gray-400">{invoice.type || t.billing.servicePayment}</p>
                          </td>
                          <td className="px-6 py-4 text-gray-500 font-medium text-sm">
                            {new Date(invoice.date).toLocaleDateString(language === 'EN' ? 'en-US' : 'so-SO', { month: 'short', day: '2-digit', year: 'numeric' })}
                          </td>
                          <td className="px-6 py-4 font-bold text-blue-900">{invoice.amount}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${invoice.status === 'Success' || invoice.status === 'Paid' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                              <span className={`text-sm font-bold ${invoice.status === 'Success' || invoice.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>{invoice.status}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                              <Download size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400 font-medium">
                          {t.billing.noInvoices}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[40px] p-8 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <CreditCard size={32} />
                <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">{t.billing.primaryCard}</span>
              </div>
              <div>
                <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">{t.billing.cardNumber}</p>
                <p className="text-2xl font-mono tracking-widest">**** **** **** 4242</p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">{t.billing.cardHolder}</p>
                  <p className="font-bold">{userProfile?.name || 'User Account'}</p>
                </div>
                <div>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">{t.billing.expires}</p>
                  <p className="font-bold">12/26</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-blue-900">{t.billing.paymentMethods}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-800">{t.billing.stripePayment}</p>
                    <p className="text-xs text-gray-400">{t.billing.defaultMethod}</p>
                  </div>
                </div>
                <CheckCircle2 size={20} className="text-emerald-500" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-blue-200 transition-all cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-blue-50 transition-all">
                    <Smartphone size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-gray-800">{t.billing.mobileMoney}</p>
                    <p className="text-xs text-gray-400">{t.billing.mobileMoneyDesc}</p>
                  </div>
                </div>
              </div>
            </div>
            <button className="w-full bg-blue-50 text-blue-600 py-4 rounded-2xl font-bold text-sm hover:bg-blue-100 transition-all flex items-center justify-center gap-2">
              <ShieldCheck size={18} />
              {t.billing.upgradePaymentMethod}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;
