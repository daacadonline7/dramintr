import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Download, 
  Eye, 
  Filter, 
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  CalendarDays
} from 'lucide-react';
import { Report } from '../../types';

import ReportsTable from '../ReportsTable';
import ShareReportModal from '../ShareReportModal';
import { useLanguage } from '../../lib/LanguageContext';

interface ReportsProps {
  reports: Report[];
  role: 'patient' | 'doctor' | 'admin';
  setActiveTab: (tab: string) => void;
  onWriteReport?: (reportId: string) => void;
  onAssignDoctor?: (reportId: string, doctorId: string, doctorName: string) => void;
}

const Reports: React.FC<ReportsProps> = ({ reports, role, setActiveTab, onWriteReport, onAssignDoctor }) => {
  const { t } = useLanguage();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const handleShare = (report: Report) => {
    setSelectedReport(report);
    setIsShareModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">{t.reports.title}</h2>
          <p className="text-gray-400 font-medium">{t.reports.desc}</p>
        </div>
        <div className="flex items-center gap-4">
          {role === 'patient' && (
            <button 
              onClick={() => setActiveTab('appointments')}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              <CalendarDays size={18} />
              {t.reports.book}
            </button>
          )}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder={t.reports.search} 
              className="pl-12 pr-6 py-3 bg-white border border-blue-50 rounded-xl w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-blue-50 text-gray-600 rounded-xl text-sm font-bold shadow-sm hover:bg-blue-50 transition-all">
            <Filter size={18} />
            {t.reports.filter}
          </button>
        </div>
      </div>

      <ReportsTable 
        reports={reports} 
        role={role} 
        onWriteReport={onWriteReport} 
        onShare={handleShare}
        onAssignDoctor={onAssignDoctor}
      />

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

export default Reports;
