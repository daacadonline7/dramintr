import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle2, Play, Info, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { collection, addDoc, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { useFirebase } from './FirebaseProvider';
import { useLanguage } from '../lib/LanguageContext';

const UploadSection: React.FC = () => {
  const { t } = useLanguage();
  const { user, userProfile } = useFirebase();
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [recentUploads, setRecentUploads] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'reports'),
      where('patientId', '==', user.uid),
      orderBy('uploadedDate', 'desc'),
      limit(5)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const uploads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecentUploads(uploads);
    });

    return () => unsubscribe();
  }, [user]);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFiles(files);
    }
  };

  const processFiles = async (files: FileList) => {
    if (!user || !userProfile) {
      alert(t.upload.loginToUpload);
      return;
    }

    setUploading(true);
    const reportType = prompt(t.upload.enterScanType, "X-Ray") || "X-Ray";
    
    try {
      // Simulation of file processing
      console.log('Processing files:', Array.from(files).map(f => f.name));
      
      // In a real app, we would upload files to Firebase Storage first
      const mockImageUrls = [
        `https://picsum.photos/seed/xray${Math.floor(Math.random() * 1000)}/800/600`,
        `https://picsum.photos/seed/xray${Math.floor(Math.random() * 1000)}/800/600`
      ];

      const reportData = {
        patientId: user.uid,
        patientName: userProfile.name || user.displayName || 'Anonymous',
        type: reportType,
        uploadedDate: new Date().toISOString(),
        status: 'In Progress',
        imageUrls: mockImageUrls,
        isPaid: false,
        interpretation: ''
      };

      await addDoc(collection(db, 'reports'), reportData);

      // Send notification via backend
      try {
        await fetch('/api/send-notification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: user.email,
            type: 'upload_complete',
            reportName: `${reportType} - ${new Date().toLocaleDateString()}`
          })
        });
      } catch (notifyErr) {
        console.error('Failed to send notification:', notifyErr);
      }

      alert(t.upload.uploadComplete);
    } catch (error) {
      console.error('Upload failed:', error);
      alert(t.upload.uploadFailed);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
      <div className="lg:col-span-2 space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-blue-900 mb-2">{t.upload.title}</h2>
          <p className="text-gray-500 font-medium">{t.upload.subtitle}</p>
        </div>

        <motion.div 
          onDragOver={(e) => { 
            e.preventDefault(); 
            e.stopPropagation();
            setIsDragging(true); 
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
          }}
          onDrop={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            
            const files = e.dataTransfer.files;
            if (files && files.length > 0) {
              await processFiles(files);
            }
          }}
          className={`relative border-2 border-dashed rounded-[40px] p-12 flex flex-col items-center justify-center gap-6 transition-all duration-300 ${
            isDragging 
              ? 'border-blue-600 bg-blue-50/50 scale-[1.02] shadow-2xl shadow-blue-100' 
              : 'border-blue-100 bg-white hover:border-blue-300 hover:bg-blue-50/20'
          }`}
        >
          <input 
            type="file" 
            multiple 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileSelect}
            accept=".dicom,.pdf,.jpg,.jpeg,.png"
          />
          <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
            isDragging ? 'bg-blue-600 text-white scale-110' : 'bg-blue-100 text-blue-600 shadow-inner'
          }`}>
            {uploading ? <Loader2 className="animate-spin" size={48} /> : <Upload size={48} />}
          </div>
          <div className="text-center">
            <h3 className={`text-2xl font-bold mb-2 transition-colors duration-300 ${isDragging ? 'text-blue-600' : 'text-gray-800'}`}>
              {isDragging ? t.upload.dropHere : t.upload.dragDrop}
            </h3>
            <p className="text-gray-400 font-semibold uppercase tracking-widest text-sm">DICOM | PDF | JPG</p>
          </div>
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-3 disabled:opacity-50"
          >
            {uploading ? <Loader2 className="animate-spin" size={20} /> : <Play size={20} fill="currentColor" />}
            {uploading ? t.upload.uploading : t.upload.selectFiles}
          </button>
          
          {isDragging && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-blue-600/5 rounded-[40px] pointer-events-none flex items-center justify-center"
            >
              <div className="w-full h-full border-4 border-blue-600 border-dashed rounded-[40px] animate-[pulse_2s_infinite]"></div>
            </motion.div>
          )}
        </motion.div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-blue-900">{t.upload.recentUploads}</h3>
            <div className="flex gap-4">
              <span className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider">
                <div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center text-[10px]">D</div> DICOM
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
                <div className="w-4 h-4 bg-red-100 rounded flex items-center justify-center text-[10px]">I</div> Image
              </span>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-blue-50 overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-50/30 border-b border-blue-50">
                  <th className="px-8 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.reports.type}</th>
                  <th className="px-8 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.reports.uploadedDate}</th>
                  <th className="px-8 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest">{t.reports.status}</th>
                  <th className="px-8 py-4 text-xs font-bold text-blue-900 uppercase tracking-widest text-right">{t.reports.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {recentUploads.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-8 py-12 text-center text-gray-400 font-medium">
                      {t.upload.noUploads}
                    </td>
                  </tr>
                ) : (
                  recentUploads.map((report, i) => (
                    <tr key={report.id} className="hover:bg-blue-50/20 transition-colors">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100 text-blue-600`}>
                            <FileText size={16} />
                          </div>
                          <span className="font-bold text-gray-800">{report.type}</span>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-gray-500 font-medium">
                        {new Date(report.uploadedDate).toLocaleDateString()}
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${report.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                          <span className={`font-bold text-sm ${report.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {report.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-right">
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
                          {t.reports.view}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">{t.upload.safeSecure}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-blue-100 text-blue-600 p-1 rounded-full">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-gray-600 font-medium text-sm">{t.upload.dataProtected}</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-blue-100 text-blue-600 p-1 rounded-full">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-gray-600 font-medium text-sm">{t.upload.reportsDelivered}</p>
              </li>
            </ul>
            <div className="mt-10 rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
              <img 
                src="https://picsum.photos/seed/doctor-profile/400/300" 
                alt="Doctor" 
                className="w-full h-64 object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-blue-900">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <FileText size={20} />
            </div>
            <h3 className="text-xl font-bold">{t.upload.chatWithUs}</h3>
          </div>
          
          <div className="bg-blue-50/50 rounded-2xl p-4 text-sm text-gray-600 font-medium">
            {t.upload.chatGreeting}
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold text-gray-500 hover:border-blue-600 hover:text-blue-600 transition-all">{t.upload.chatOption1}</button>
            <button className="px-4 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold text-gray-500 hover:border-blue-600 hover:text-blue-600 transition-all">{t.upload.chatOption2}</button>
            <button className="px-4 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold text-gray-500 hover:border-blue-600 hover:text-blue-600 transition-all">{t.upload.chatOption3}</button>
          </div>

          <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-blue-200 hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95">
            {t.upload.submitRequest}
          </button>

          <div className="flex items-center justify-center gap-4 pt-4 grayscale opacity-50">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-6" />
            <div className="w-px h-4 bg-gray-300"></div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;
