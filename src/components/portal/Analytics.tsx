import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  CreditCard, 
  Activity,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Loader2
} from 'lucide-react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { useLanguage } from '../../lib/LanguageContext';

const Analytics: React.FC = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalReports: 0,
    completedReports: 0,
    totalRevenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersSnap = await getDocs(collection(db, 'users'));
        const reportsSnap = await getDocs(collection(db, 'reports'));
        const completedReportsSnap = await getDocs(query(collection(db, 'reports'), where('status', '==', 'Completed')));
        const paymentsSnap = await getDocs(collection(db, 'payments'));

        let revenue = 0;
        paymentsSnap.forEach(doc => {
          const amount = parseFloat(doc.data().amount.replace('$', ''));
          if (!isNaN(amount)) revenue += amount;
        });

        setStats({
          totalUsers: usersSnap.size,
          totalReports: reportsSnap.size,
          completedReports: completedReportsSnap.size,
          totalRevenue: revenue
        });
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const metrics = [
    { label: t.analytics.totalRevenue, value: `$${stats.totalRevenue.toLocaleString()}`, trend: '+12.5%', isUp: true, icon: CreditCard, color: 'bg-blue-600' },
    { label: t.analytics.activeUsers, value: stats.totalUsers.toString(), trend: '+8.2%', isUp: true, icon: Users, color: 'bg-emerald-500' },
    { label: t.analytics.completed, value: stats.completedReports.toString(), trend: '+15.4%', isUp: true, icon: Activity, color: 'bg-indigo-600' },
    { label: t.dashboard.totalReports, value: stats.totalReports.toString(), trend: '+10.1%', isUp: true, icon: Calendar, color: 'bg-amber-500' },
  ];

  if (loading) {
    return (
      <div className="p-8 lg:p-12 flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="animate-spin text-blue-600" size={40} />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{t.common.loading}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">{t.analytics.title}</h2>
          <p className="text-gray-400 font-medium">{t.analytics.desc}</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-6 py-3 bg-white border border-blue-50 text-gray-600 rounded-xl text-sm font-bold shadow-sm hover:bg-blue-50 transition-all">
            {t.analytics.lastDays}
          </button>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
            {t.analytics.export}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((metric, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[40px] border border-blue-50 shadow-xl shadow-blue-100/20 space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className={`w-14 h-14 ${metric.color} text-white rounded-2xl flex items-center justify-center shadow-lg`}>
                <metric.icon size={28} />
              </div>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                metric.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              }`}>
                {metric.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {metric.trend}
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{metric.label}</p>
              <h3 className="text-3xl font-black text-blue-900 mt-1">{metric.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-10 rounded-[50px] border border-blue-50 shadow-xl shadow-blue-100/20">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold text-blue-900">{t.analytics.growth}</h3>
            <TrendingUp className="text-blue-600" size={24} />
          </div>
          <div className="h-64 flex items-end justify-between gap-4">
            {[40, 60, 45, 80, 55, 90, 70, 85, 100, 75, 95, 110].map((height, i) => (
              <div key={i} className="flex-1 space-y-2 group">
                <div 
                  className="w-full bg-blue-100 rounded-t-xl group-hover:bg-blue-600 transition-all cursor-pointer relative"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-blue-900 text-white px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    ${height}k
                  </div>
                </div>
                <p className="text-[10px] text-gray-400 font-bold text-center uppercase tracking-tighter">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 rounded-[50px] border border-blue-50 shadow-xl shadow-blue-100/20">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl font-bold text-blue-900">{t.analytics.distribution}</h3>
            <BarChart3 className="text-indigo-600" size={24} />
          </div>
          <div className="space-y-8">
            {[
              { label: 'X-Ray', value: 45, color: 'bg-blue-600' },
              { label: 'CT Scan', value: 30, color: 'bg-emerald-500' },
              { label: 'MRI', value: 15, color: 'bg-indigo-600' },
              { label: 'Ultrasound', value: 10, color: 'bg-amber-500' }
            ].map((item, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-blue-900">{item.label}</span>
                  <span className="text-gray-400">{item.value}%</span>
                </div>
                <div className="h-3 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, delay: i * 0.2 }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
