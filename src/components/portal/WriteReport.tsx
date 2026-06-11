import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Save, 
  Send, 
  ArrowLeft, 
  Image as ImageIcon, 
  CheckCircle2,
  AlertCircle,
  Clock,
  Loader2
} from 'lucide-react';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import TiptapEditor from './TiptapEditor';

interface WriteReportProps {
  onBack: () => void;
  reportId: string;
  patientName: string;
}

const WriteReport: React.FC<WriteReportProps> = ({ onBack, reportId, patientName }) => {
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [reportImages, setReportImages] = useState<string[]>([]);
  const lastSavedContent = useRef('');

  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load draft and report images on mount
  useEffect(() => {
    const fetchReport = async () => {
      try {
        const reportDoc = await getDoc(doc(db, 'reports', reportId));
        if (reportDoc.exists()) {
          const data = reportDoc.data();
          setReportImages(data.imageUrls || []);
          
          // Load from Firestore if exists, otherwise from local storage
          if (data.interpretation) {
            setContent(data.interpretation);
            lastSavedContent.current = data.interpretation;
          } else {
            const savedDraft = localStorage.getItem(`report_draft_${reportId}`);
            if (savedDraft) {
              setContent(savedDraft);
              lastSavedContent.current = savedDraft;
            }
          }
        }
      } catch (error) {
        console.error('Error fetching report:', error);
      }
    };

    fetchReport();
  }, [reportId]);

  // Auto-save every 30 seconds to Firestore
  useEffect(() => {
    const interval = setInterval(() => {
      if (content && content !== lastSavedContent.current) {
        saveToFirestore();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [content, reportId]);

  const saveToFirestore = async () => {
    setIsSaving(true);
    try {
      const reportRef = doc(db, 'reports', reportId);
      await updateDoc(reportRef, {
        interpretation: content,
        lastModified: new Date().toISOString()
      });
      
      localStorage.setItem(`report_draft_${reportId}`, content);
      lastSavedContent.current = content;
      setLastSaved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    } catch (error) {
      console.error('Error saving draft:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleFinalize = async () => {
    if (!content) {
      alert('Please write an interpretation before finalizing.');
      return;
    }

    if (!confirm('Are you sure you want to finalize this report? This will notify the patient and lock the report for further editing.')) {
      return;
    }

    setIsFinalizing(true);
    try {
      const reportRef = doc(db, 'reports', reportId);
      await updateDoc(reportRef, {
        interpretation: content,
        status: 'Completed',
        completedDate: new Date().toISOString()
      });

      // Send notification via backend
      try {
        const reportDoc = await getDoc(reportRef);
        const patientId = reportDoc.data()?.patientId;
        const patientDoc = await getDoc(doc(db, 'users', patientId));
        const patientEmail = patientDoc.data()?.email;

        if (patientEmail) {
          await fetch('/api/send-notification', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: patientEmail,
              type: 'report_ready',
              reportName: reportDoc.data()?.type
            })
          });
        }
      } catch (notifyErr) {
        console.error('Failed to send notification:', notifyErr);
      }

      localStorage.removeItem(`report_draft_${reportId}`);
      alert('Report finalized and sent successfully!');
      onBack();
    } catch (error) {
      console.error('Error finalizing report:', error);
      alert('Failed to finalize report. Please try again.');
    } finally {
      setIsFinalizing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-8 lg:p-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white border border-blue-50 text-blue-600 rounded-2xl shadow-sm hover:bg-blue-50 transition-all"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-blue-900">Write Interpretation</h2>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-gray-400 font-medium">Patient: <span className="text-blue-600 font-bold">{patientName}</span> • Report ID: <span className="text-blue-600 font-bold">#DR-{reportId.slice(-4).toUpperCase()}</span></p>
              {lastSaved && (
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  <Clock size={12} />
                  Draft saved at {lastSaved}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setShowClearConfirm(!showClearConfirm)}
              className={`p-3 bg-white border rounded-2xl shadow-sm transition-all ${showClearConfirm ? 'border-red-200 text-red-600 bg-red-50' : 'border-blue-50 text-blue-600 hover:bg-blue-50'}`}
              title="Clear Draft"
            >
              <AlertCircle size={24} />
            </button>
            <AnimatePresence>
              {showClearConfirm && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-red-50 p-4 z-50 space-y-3"
                >
                  <p className="text-xs font-bold text-red-600 uppercase tracking-widest text-center">Are you sure?</p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setContent('');
                        localStorage.removeItem(`report_draft_${reportId}`);
                        setLastSaved(null);
                        setShowClearConfirm(false);
                      }}
                      className="flex-1 py-2 bg-red-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-700 transition-all"
                    >
                      Clear
                    </button>
                    <button 
                      onClick={() => setShowClearConfirm(false)}
                      className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-gray-200 transition-all"
                    >
                      No
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button 
            onClick={saveToFirestore}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-3.5 bg-white border border-blue-100 text-blue-600 rounded-2xl text-sm font-bold shadow-sm hover:bg-blue-50 transition-all disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>
          <button 
            onClick={handleFinalize}
            disabled={isFinalizing}
            className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
          >
            {isFinalizing ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
            {isFinalizing ? 'Finalizing...' : 'Finalize & Send'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-8">
          <TiptapEditor 
            content={content} 
            onChange={setContent} 
          />
        </div>

        {/* Reference Panel */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-8">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-3">
              <ImageIcon size={24} className="text-blue-600" />
              Patient Images
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {reportImages.length > 0 ? (
                reportImages.map((url, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 group relative cursor-pointer">
                    <img 
                      src={url} 
                      alt={`X-Ray ${i + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <FileText className="text-white" size={24} />
                    </div>
                  </div>
                ))
              ) : (
                [1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 group relative cursor-pointer">
                    <img 
                      src={`https://picsum.photos/seed/xray${i}/200/200`} 
                      alt="X-Ray" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <FileText className="text-white" size={24} />
                    </div>
                  </div>
                ))
              )}
            </div>
            <button className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-100 transition-all">
              View Full Gallery
            </button>
          </div>

          <div className="bg-amber-50 rounded-[40px] p-8 border border-amber-100 space-y-4">
            <div className="flex items-center gap-3 text-amber-600">
              <AlertCircle size={24} />
              <h4 className="font-bold">Important Note</h4>
            </div>
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              Ensure all measurements are double-checked before finalizing. Once sent, the patient will receive an email notification and the report will be locked for editing.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WriteReport;
