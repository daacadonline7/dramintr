import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  CreditCard,
  Plus,
  FileText,
  CalendarDays,
  Clock,
  MapPin
} from 'lucide-react';
import StatsCard from '../StatsCard';
import ReportsTable from '../ReportsTable';
import ShareReportModal from '../ShareReportModal';
import { Report } from '../../types';
import { useLanguage } from '../../lib/LanguageContext';

interface DashboardProps {
  role: 'patient' | 'doctor' | 'admin';
  stats: any[];
  reports: Report[];
  appointments: any[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setIsPaymentOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
  onWriteReport?: (reportId: string) => void;
  onAssignDoctor?: (reportId: string, doctorId: string, doctorName: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  role, 
  stats, 
  reports, 
  appointments,
  searchQuery, 
  setSearchQuery, 
  setIsPaymentOpen,
  setActiveTab,
  onWriteReport,
  onAssignDoctor
}) => {
  const { t } = useLanguage();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleShare = (report: Report) => {
    setSelectedReport(report);
    setIsShareModalOpen(true);
  };

  const upcomingAppointments = appointments
    .filter(app => app.status !== 'Completed' && app.status !== 'Cancelled')
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 lg:p-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-blue-900 tracking-tight">
            {role === 'patient' ? t.dashboard.welcomePatient : role === 'doctor' ? t.dashboard.welcomeDoctor : t.dashboard.welcomeAdmin}
          </h2>
          <p className="text-gray-400 font-medium mt-1">
            {role === 'patient' ? t.dashboard.patientDesc : t.dashboard.adminDesc}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={t.dashboard.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-6 py-3.5 bg-white border border-blue-50 rounded-2xl w-64 lg:w-80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
            />
          </div>
          {role === 'patient' && (
            <button 
              onClick={() => setIsPaymentOpen(true)}
              className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              <CreditCard size={18} />
              {t.dashboard.quickPay}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} />
        ))}
      </div>

      {upcomingAppointments.length > 0 ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
              <CalendarDays className="text-blue-600" size={24} />
              {t.dashboard.upcomingAppointments}
            </h3>
            <button 
              onClick={() => setActiveTab('appointments')}
              className="text-blue-600 font-bold text-sm hover:underline"
            >{t.dashboard.viewAll}</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingAppointments.map((app, i) => (
              <motion.div 
                key={app.id || i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-blue-50 shadow-sm space-y-4 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    app.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {app.scanType}
                  </span>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${
                    app.status === 'Confirmed' ? 'text-emerald-600' : 'text-amber-600'
                  }`}>
                    {app.status}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <CalendarDays size={16} />
                    </div>
                    {app.date}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 font-bold">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Clock size={16} />
                    </div>
                    {app.time}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <MapPin size={14} />
                    </div>
                    {app.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-[40px] border border-blue-50 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <CalendarDays size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-900">{t.dashboard.noAppointments}</h3>
              <p className="text-gray-400 font-medium">{t.dashboard.noAppointmentsDesc}</p>
            </div>
          </div>
          {role === 'patient' && (
            <button 
              onClick={() => setActiveTab('appointments')}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
            >
              {t.dashboard.bookNow}
            </button>
          )}
        </div>
      )}

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-8 border-b border-gray-100 w-full overflow-x-auto no-scrollbar whitespace-nowrap">
            {[
              { id: 'all', label: t.dashboard.allReports },
              { id: 'pending', label: t.dashboard.pending },
              { id: 'completed', label: t.dashboard.completed },
              { id: 'canceled', label: t.dashboard.canceled }
            ].map((tab, i) => (
              <button 
                key={tab.id} 
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                  i === 0 ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab.label}
                {i === 0 && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}
              </button>
            ))}
          </div>
          {role === 'patient' && (
            <button 
              onClick={() => setActiveTab('upload')}
              className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              <Plus size={18} />
              {t.dashboard.uploadNew}
            </button>
          )}
        </div>

        <ReportsTable 
          reports={reports} 
          role={role} 
          onWriteReport={onWriteReport} 
          onShare={handleShare}
          onAssignDoctor={onAssignDoctor}
        />
      </div>

      {selectedReport && (
        <ShareReportModal 
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          reportId={selectedReport.id}
          reportType={selectedReport.type}
        />
      )}
    </motion.div>
  );
};

export default Dashboard;
