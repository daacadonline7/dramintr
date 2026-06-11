import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, UserPlus, CheckCircle2, Loader2, Search } from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Report } from '../types';
import { useLanguage } from '../lib/LanguageContext';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
}

interface AssignDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: Report | null;
  onAssign: (doctorId: string, doctorName: string) => void;
}

const AssignDoctorModal: React.FC<AssignDoctorModalProps> = ({ isOpen, onClose, report, onAssign }) => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignedDoctorId, setAssignedDoctorId] = useState<string | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'users'), where('role', '==', 'doctor'));
        const snapshot = await getDocs(q);
        const doctorsData = snapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().name || 'Dr. Unknown',
          specialty: doc.data().specialty || 'Radiologist',
          avatar: doc.data().avatar || `https://i.pravatar.cc/150?u=${doc.id}`
        }));
        setDoctors(doctorsData);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [isOpen]);

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAssign = async (doctor: Doctor) => {
    setIsAssigning(true);
    setAssignedDoctorId(doctor.id);
    
    try {
      await onAssign(doctor.id, doctor.name);
      setIsAssigning(false);
      onClose();
      setAssignedDoctorId(null);
    } catch (error) {
      console.error('Assignment failed:', error);
      setIsAssigning(false);
      setAssignedDoctorId(null);
    }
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
            className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg p-10 relative z-10 border border-blue-50 overflow-hidden"
          >
            <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
              <X size={24} />
            </button>

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-blue-900">{t.assignDoctor.title}</h3>
              <p className="text-gray-400 font-medium mt-1">
                {t.assignDoctor.subtitle.replace('{type}', report?.type || '')}
              </p>
            </div>

            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder={t.assignDoctor.searchPlaceholder} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
              />
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                  <Loader2 className="animate-spin mb-4" size={32} />
                  <p className="font-medium">{t.assignDoctor.loading}</p>
                </div>
              ) : filteredDoctors.length === 0 ? (
                <div className="text-center py-10 text-gray-400 font-medium">
                  {t.assignDoctor.noResults}
                </div>
              ) : (
                filteredDoctors.map((doc) => (
                  <div 
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-white border border-blue-50 rounded-3xl hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/20 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-blue-50">
                        <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="font-bold text-blue-900">{doc.name}</h4>
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{doc.specialty}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleAssign(doc)}
                      disabled={isAssigning}
                      className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                        assignedDoctorId === doc.id 
                          ? 'bg-emerald-50 text-emerald-600' 
                          : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'
                      }`}
                    >
                      {isAssigning && assignedDoctorId === doc.id ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : assignedDoctorId === doc.id ? (
                        <CheckCircle2 size={18} />
                      ) : (
                        <UserPlus size={18} />
                      )}
                      {assignedDoctorId === doc.id ? t.assignDoctor.assigned : t.assignDoctor.assign}
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-widest">
              <span>{t.assignDoctor.available.replace('{count}', filteredDoctors.length.toString())}</span>
              <span className="text-emerald-500 flex items-center gap-1">
                <CheckCircle2 size={14} />
                {t.assignDoctor.verified}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AssignDoctorModal;
