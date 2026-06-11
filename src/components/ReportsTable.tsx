import React, { useState, useMemo, useEffect } from 'react';
import { FileText, Eye, Download, CheckCircle2, Edit3, Share2, ChevronUp, ChevronDown, UserPlus, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Report } from '../types';
import ConfirmationModal from './ConfirmationModal';
import AssignDoctorModal from './AssignDoctorModal';
import { useLanguage } from '../lib/LanguageContext';

interface ReportsTableProps {
  reports: Report[];
  role?: 'patient' | 'doctor' | 'admin' | null;
  onWriteReport?: (reportId: string) => void;
  onShare?: (report: Report) => void;
  onAssignDoctor?: (reportId: string, doctorId: string, doctorName: string) => void;
}

const ReportsSkeleton: React.FC = () => {
  return (
    <div className="skeleton-table">
      {[1, 2, 3, 4, 5, 6].map((row) => (
        <div className="skeleton-row" key={row}>
          <div className="skeleton-cell w-12"></div>
          <div className="skeleton-cell flex-1"></div>
          <div className="skeleton-cell flex-1"></div>
          <div className="skeleton-cell flex-1"></div>
          <div className="skeleton-cell flex-1"></div>
          <div className="skeleton-cell flex-1"></div>
          <div className="skeleton-cell w-24"></div>
        </div>
      ))}
    </div>
  );
};

const ReportsTable: React.FC<ReportsTableProps> = ({ reports, role, onWriteReport, onShare, onAssignDoctor }) => {
  const { t } = useLanguage();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isAssignConfirmOpen, setIsAssignConfirmOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [pendingDoctor, setPendingDoctor] = useState<{ id: string, name: string } | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Report; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 10;

  // Reset to first page when reports change (e.g. filtering)
  useEffect(() => {
    setCurrentPage(1);
    // Simulate a brief loading state when reports change or initially load
    if (reports.length > 0) {
      setIsLoading(false);
    } else {
      const timer = setTimeout(() => setIsLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [reports.length]);

  const sortedReports = useMemo(() => {
    let sortableReports = [...reports];
    if (sortConfig !== null) {
      sortableReports.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (aValue === undefined || bValue === undefined) return 0;

        // Special handling for date sorting
        if (sortConfig.key === 'uploadedDate') {
          const aDate = new Date(aValue as string).getTime();
          const bDate = new Date(bValue as string).getTime();
          if (aDate < bDate) return sortConfig.direction === 'asc' ? -1 : 1;
          if (aDate > bDate) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableReports;
  }, [reports, sortConfig]);

  const totalPages = Math.ceil(sortedReports.length / reportsPerPage);
  const paginatedReports = useMemo(() => {
    const startIndex = (currentPage - 1) * reportsPerPage;
    return sortedReports.slice(startIndex, startIndex + reportsPerPage);
  }, [sortedReports, currentPage]);

  const requestSort = (key: keyof Report) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleNotifyReady = async (reportType: string) => {
    try {
      const response = await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'patient@example.com',
          type: 'report_ready',
          reportName: reportType
        })
      });
      const data = await response.json();
      console.log('Notification sent:', data);
      alert(`Notification sent: ${reportType} is ready! - Dramin Teleradiology`);
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };

  const initiateDownload = (report: Report) => {
    setSelectedReport(report);
    setIsConfirmOpen(true);
  };

  const initiateAssign = (report: Report) => {
    setSelectedReport(report);
    setIsAssignOpen(true);
  };

  const toggleSelect = (id: string) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selected.length === paginatedReports.length) {
      setSelected([]);
    } else {
      setSelected(paginatedReports.map(r => r.id));
    }
  };

  const bulkDownload = async () => {
    if (selected.length === 0) return;
    try {
      const res = await fetch("/api/reports/bulk-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selected })
      });

      if (!res.ok) throw new Error('Bulk download failed');

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "reports_bulk.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Bulk download error:', error);
      alert('Failed to download reports in bulk.');
    }
  };

  const bulkUpdateStatus = async (status: string) => {
    if (selected.length === 0) return;
    try {
      const res = await fetch("/api/reports/bulk-update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selected, status })
      });

      if (res.ok) {
        alert(`Status updated to ${status} for ${selected.length} reports!`);
        setSelected([]);
      } else {
        throw new Error('Bulk update failed');
      }
    } catch (error) {
      console.error('Bulk update error:', error);
      alert('Failed to update status in bulk.');
    }
  };

  const handleAssign = (doctorId: string, doctorName: string) => {
    setPendingDoctor({ id: doctorId, name: doctorName });
    setIsAssignConfirmOpen(true);
    setIsAssignOpen(false);
  };

  const processAssign = async () => {
    if (!selectedReport || !pendingDoctor) return;
    
    try {
      const reportRef = doc(db, 'reports', selectedReport.id);
      await updateDoc(reportRef, {
        assignedDoctorId: pendingDoctor.id,
        assignedDoctorName: pendingDoctor.name
      });
      
      onAssignDoctor?.(selectedReport.id, pendingDoctor.id, pendingDoctor.name);
      alert(`Assigned ${pendingDoctor.name} to the ${selectedReport.type} report.`);
      setPendingDoctor(null);
      setIsAssignOpen(false);
    } catch (error) {
      console.error('Error assigning doctor:', error);
      alert('Failed to assign doctor. Please try again.');
    }
  };

  const handleDownload = async () => {
    if (!selectedReport) return;
    
    try {
      // 1. Download Interpretation as Text if available
      if (selectedReport.interpretation) {
        const interpretationText = `
Dramin Teleradiology - MEDICAL REPORT
----------------------------------
Report ID: ${selectedReport.id}
Type: ${selectedReport.type}
Date: ${new Date(selectedReport.uploadedDate).toLocaleDateString()}
Patient: ${selectedReport.patientName || 'N/A'}
Doctor: ${selectedReport.assignedDoctorName || 'N/A'}
Status: ${selectedReport.status}

INTERPRETATION:
---------------
${selectedReport.interpretation}

----------------------------------
This is a digitally generated report.
        `.trim();

        const blob = new Blob([interpretationText], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Report_${selectedReport.id}_Interpretation.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }

      // 2. Download Images if available
      if (selectedReport.imageUrls && selectedReport.imageUrls.length > 0) {
        for (let i = 0; i < selectedReport.imageUrls.length; i++) {
          const imageUrl = selectedReport.imageUrls[i];
          try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Report_${selectedReport.id}_Image_${i + 1}.jpg`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
          } catch (err) {
            console.error(`Failed to download image ${i + 1}:`, err);
            // Fallback for CORS: open in new tab
            window.open(imageUrl, '_blank');
          }
        }
      }

      // 3. Fallback: If no interpretation and no images, download basic info
      if (!selectedReport.interpretation && (!selectedReport.imageUrls || selectedReport.imageUrls.length === 0)) {
        const basicInfo = `
Dramin Teleradiology - REPORT INFO
--------------------------------
Report ID: ${selectedReport.id}
Type: ${selectedReport.type}
Date: ${new Date(selectedReport.uploadedDate).toLocaleDateString()}
Status: ${selectedReport.status}
        `.trim();

        const blob = new Blob([basicInfo], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Report_${selectedReport.id}_Info.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }

      console.log(`Downloading report: ${selectedReport.type} (#${selectedReport.id})`);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download report. Please try again.');
    }
  };

  const SortIcon = ({ column }: { column: keyof Report }) => {
    const isActive = sortConfig?.key === column;
    if (!isActive) return <ChevronUp size={16} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={16} className="text-blue-600" /> : <ChevronDown size={16} className="text-blue-600" />;
  };

  if (isLoading && reports.length === 0) {
    return <ReportsSkeleton />;
  }

  return (
    <div className="space-y-4">
      {selected.length > 0 && (
        <div className="bulk-bar">
          <div className="count-badge">{selected.length} {t.reports.selected}</div>
          <div className="h-6 w-px bg-white/10 mx-2"></div>
          <button onClick={bulkDownload}>
            <Download size={16} />
            {t.reports.bulkDownload}
          </button>
          {role === 'admin' && (
            <>
              <button onClick={() => bulkUpdateStatus('Completed')}>
                <CheckCircle2 size={16} />
                {t.reports.markCompleted}
              </button>
              <button onClick={() => bulkUpdateStatus('In Progress')} className="!bg-amber-500 hover:!bg-amber-400">
                <Clock size={16} />
                {t.reports.markInProgress}
              </button>
            </>
          )}
          <button onClick={() => setSelected([])} className="ml-auto !bg-transparent hover:!bg-white/10 !text-white/60">
            {t.reports.cancel}
          </button>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-blue-50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-blue-50/30 border-b border-blue-50">
              <th className="px-8 py-5 w-10">
                <input 
                  type="checkbox" 
                  checked={selected.length === paginatedReports.length && paginatedReports.length > 0}
                  onChange={selectAll}
                  className="w-5 h-5 rounded border-blue-200 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
                />
              </th>
              <th 
                onClick={() => requestSort('type')}
                className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-100/50 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {t.reports.type}
                  <SortIcon column="type" />
                </div>
              </th>
              <th 
                onClick={() => requestSort('patientName')}
                className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-100/50 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {t.reports.patient}
                  <SortIcon column="patientName" />
                </div>
              </th>
              <th 
                onClick={() => requestSort('assignedDoctorName')}
                className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-100/50 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {t.reports.doctor}
                  <SortIcon column="assignedDoctorName" />
                </div>
              </th>
              <th 
                onClick={() => requestSort('uploadedDate')}
                className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-100/50 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {t.reports.uploadedDate}
                  <SortIcon column="uploadedDate" />
                </div>
              </th>
              <th 
                onClick={() => requestSort('status')}
                className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer hover:bg-blue-100/50 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  {t.reports.status}
                  <SortIcon column="status" />
                </div>
              </th>
              <th className="px-8 py-5 text-sm font-semibold text-blue-900 uppercase tracking-wider text-right">{t.reports.action}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-50">
            {paginatedReports.map((report) => (
              <tr key={report.id} className={`hover:bg-blue-50/20 transition-colors group ${selected.includes(report.id) ? 'bg-blue-50/40' : ''}`}>
                <td className="px-8 py-5">
                  <input 
                    type="checkbox" 
                    checked={selected.includes(report.id)}
                    onChange={() => toggleSelect(report.id)}
                    className="w-5 h-5 rounded border-blue-200 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
                  />
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      report.type === 'X-Ray' ? 'bg-blue-100 text-blue-600' :
                      report.type === 'CT Scan' ? 'bg-indigo-100 text-indigo-600' :
                      report.type === 'Ultrasound' ? 'bg-purple-100 text-purple-600' :
                      'bg-emerald-100 text-emerald-600'
                    }`}>
                      <FileText size={20} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800">{report.type}</span>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-gray-700 font-semibold">{report.patientName || 'N/A'}</span>
                </td>
                <td className="px-8 py-5">
                  {report.assignedDoctorName ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-[10px] font-bold">
                        {report.assignedDoctorName.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-700">Dr. {report.assignedDoctorName}</span>
                    </div>
                  ) : (
                    <span className="text-gray-400 text-xs italic">{t.reports.notAssigned}</span>
                  )}
                </td>
                <td className="px-8 py-5">
                  <span className="text-gray-500 font-medium">{new Date(report.uploadedDate).toLocaleDateString()}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      report.status === 'Completed' ? 'bg-emerald-500' :
                      report.status === 'In Progress' ? 'bg-amber-500' :
                      'bg-red-500'
                    }`}></span>
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      report.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                      report.status === 'In Progress' ? 'bg-amber-50 text-amber-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {report.status === 'Completed' ? t.reports.completed : 
                       report.status === 'In Progress' ? t.reports.inProgress : 
                       t.reports.cancel}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex items-center justify-end gap-3 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                    {role === 'admin' && (
                      <button 
                        onClick={() => initiateAssign(report)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title={t.reports.assignDoctor}
                      >
                        <UserPlus size={18} />
                      </button>
                    )}
                    {report.status === 'Completed' && role === 'admin' && (
                      <button 
                        onClick={() => handleNotifyReady(report.type)}
                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                        title={t.reports.notifyPatient}
                      >
                        <CheckCircle2 size={18} />
                      </button>
                    )}
                    {role === 'patient' && report.status === 'Completed' && (
                      <button 
                        onClick={() => onShare?.(report)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title={t.reports.shareReport}
                      >
                        <Share2 size={18} />
                      </button>
                    )}
                    <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <Eye size={18} />
                    </button>
                    <button 
                      onClick={() => initiateDownload(report)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title={t.reports.downloadTitle}
                    >
                      <Download size={18} />
                    </button>
                    {role === 'doctor' && report.status === 'In Progress' ? (
                      <button 
                        onClick={() => onWriteReport?.(report.id)}
                        className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2"
                      >
                        <Edit3 size={16} />
                        {t.reports.writeReport}
                      </button>
                    ) : (
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
                        {t.reports.view}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="px-8 py-4 bg-white border-t border-blue-50 flex items-center justify-between">
          <div className="text-sm text-gray-500 font-medium">
            {t.reports.showing} <span className="text-blue-900 font-bold">{(currentPage - 1) * reportsPerPage + 1}</span> {t.reports.to} <span className="text-blue-900 font-bold">{Math.min(currentPage * reportsPerPage, sortedReports.length)}</span> {t.reports.of} <span className="text-blue-900 font-bold">{sortedReports.length}</span> {t.reports.of}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-xl border border-blue-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                    currentPage === page
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-xl border border-blue-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
      </div>

      <ConfirmationModal 
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDownload}
        title={t.reports.downloadTitle}
        message={t.reports.downloadMessage.replace('{type}', selectedReport?.type || '')}
        confirmText={t.reports.downloadNow}
        cancelText={t.reports.cancel}
      />

      <AssignDoctorModal 
        isOpen={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        report={selectedReport}
        onAssign={handleAssign}
      />

      <ConfirmationModal 
        isOpen={isAssignConfirmOpen}
        onClose={() => {
          setIsAssignConfirmOpen(false);
          setIsAssignOpen(true);
        }}
        onConfirm={processAssign}
        title={t.assignDoctor.confirmTitle}
        message={t.assignDoctor.confirmMessage
          .replace('{doctor}', pendingDoctor?.name || '')
          .replace('{type}', selectedReport?.type || '')}
        confirmText={t.assignDoctor.assign}
        cancelText={t.reports.cancel}
      />
    </div>
  );
};

export default ReportsTable;
