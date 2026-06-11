import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  CheckCircle2, 
  X, 
  ChevronRight, 
  AlertCircle,
  Loader2,
  CalendarDays,
  Stethoscope,
  MapPin,
  User as UserIcon,
  LayoutGrid,
  List
} from 'lucide-react';
import { collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useFirebase, handleFirestoreError, OperationType } from '../FirebaseProvider';
import { User, Appointment } from '../../types';
import CalendarView from './CalendarView';

const Appointments: React.FC = () => {
  const { user, userProfile } = useFirebase();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('calendar');

  // Form state
  const [scanType, setScanType] = useState('Chest X-Ray');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('Main Clinic - Hargeisa');

  const scanTypes = [
    'Chest X-Ray',
    'CT Scan',
    'MRI Scan',
    'Ultrasound',
    'Mammography',
    'Bone Density'
  ];

  const locations = [
    'Main Clinic - Hargeisa',
    'Branch A - Mogadishu',
    'Branch B - Garowe'
  ];

  useEffect(() => {
    if (!user || !userProfile) return;

    let q;
    if (userProfile.role === 'admin') {
      q = query(collection(db, 'appointments'), orderBy('date', 'asc'));
    } else {
      q = query(collection(db, 'appointments'), where('patientId', '==', user.uid), orderBy('date', 'asc'));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
      setAppointments(apps);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'appointments');
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, userProfile]);

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !userProfile) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        patientId: user.uid,
        patientName: userProfile.name || 'Patient',
        patientEmail: user.email,
        scanType,
        date,
        time,
        location,
        status: 'Pending',
        createdAt: serverTimestamp()
      });

      // Send notification
      await fetch('/api/send-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          type: 'appointment_booked',
          scanType,
          date,
          time,
          location
        })
      });

      setIsModalOpen(false);
      // Reset form
      setDate('');
      setTime('');
    } catch (error) {
      console.error('Error booking appointment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: Appointment['status']) => {
    try {
      await updateDoc(doc(db, 'appointments', id), { status });

      if (status === 'Confirmed') {
        const app = appointments.find(a => a.id === id);
        if (app && app.patientEmail) {
          await fetch('/api/send-notification', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: app.patientEmail,
              type: 'appointment_confirmed',
              scanType: app.scanType,
              date: app.date,
              time: app.time,
              location: app.location
            })
          });
        }
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Loader2 className="animate-spin text-blue-600" size={40} />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Appointments...</p>
      </div>
    );
  }

  return (
    <div className="p-8 lg:p-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-blue-900 tracking-tight">Appointments</h2>
          <p className="text-gray-400 font-medium mt-1">
            {userProfile?.role === 'admin' 
              ? 'Manage all patient scan schedules.' 
              : 'Book and manage your radiology scan appointments.'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-white p-1.5 rounded-2xl border border-blue-50 shadow-sm">
            <button 
              onClick={() => setViewMode('calendar')}
              className={`p-3 rounded-xl transition-all flex items-center gap-2 ${
                viewMode === 'calendar' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <LayoutGrid size={20} />
              <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">Calendar</span>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-xl transition-all flex items-center gap-2 ${
                viewMode === 'list' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                  : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'
              }`}
            >
              <List size={20} />
              <span className="text-xs font-black uppercase tracking-widest hidden sm:inline">List</span>
            </button>
          </div>
          {userProfile?.role === 'patient' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2"
            >
              <Plus size={20} />
              Book New Scan
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {appointments.length > 0 ? (
          viewMode === 'calendar' ? (
            <CalendarView 
              appointments={appointments} 
              role={userProfile?.role || 'patient'} 
              onUpdateStatus={handleUpdateStatus}
            />
          ) : (
            appointments.map((app) => (
              <motion.div 
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-[32px] border border-blue-50 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    app.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' : 
                    app.status === 'Pending' ? 'bg-amber-50 text-amber-600' : 
                    app.status === 'Completed' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'
                  }`}>
                    <CalendarDays size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-blue-900 text-lg">{app.scanType}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          app.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          app.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                          app.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <CalendarIcon size={16} className="text-blue-600" />
                        {app.date}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-blue-600" />
                        {app.time}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={16} className="text-blue-600" />
                        {app.location}
                      </div>
                      {userProfile?.role === 'admin' && (
                        <div className="flex items-center gap-1.5 font-bold text-blue-900">
                          <UserIcon size={16} />
                          {app.patientName}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {userProfile?.role === 'admin' && app.status === 'Pending' && (
                    <button 
                      onClick={() => handleUpdateStatus(app.id, 'Confirmed')}
                      className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all"
                    >
                      Confirm
                    </button>
                  )}
                  {userProfile?.role === 'admin' && app.status === 'Confirmed' && (
                    <button 
                      onClick={() => handleUpdateStatus(app.id, 'Completed')}
                      className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
                    >
                      Mark Completed
                    </button>
                  )}
                  {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                    <button 
                      onClick={() => handleUpdateStatus(app.id, 'Cancelled')}
                      className="px-6 py-2.5 bg-white border border-red-100 text-red-500 rounded-xl text-xs font-bold hover:bg-red-50 transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )
        ) : (
          <div className="bg-white p-12 rounded-[40px] border border-blue-50 text-center space-y-4">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
              <CalendarIcon size={40} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-900">No Appointments Found</h3>
              <p className="text-gray-400 font-medium">You haven't booked any radiology scans yet.</p>
            </div>
            {userProfile?.role === 'patient' && (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-blue-600 font-bold text-sm hover:underline"
              >
                Book your first scan now
              </button>
            )}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-blue-900/40 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg p-10 relative z-10 border border-blue-50 overflow-hidden"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                <X size={24} />
              </button>

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-blue-900">Book Radiology Scan</h3>
                <p className="text-gray-400 font-medium mt-1">Select your preferred scan type and schedule.</p>
              </div>

              <form onSubmit={handleBookAppointment} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Scan Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {scanTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setScanType(type)}
                        className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-2 ${
                          scanType === type 
                            ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                            : 'bg-white text-gray-400 border-gray-100 hover:border-blue-200 hover:text-blue-600'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Date</label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                      <input 
                        type="date" 
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-blue-900 text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                      <input 
                        type="time" 
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-blue-900 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                    <select 
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold text-blue-900 text-sm appearance-none"
                    >
                      {locations.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={24} />
                      Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={24} />
                      Confirm Booking
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Appointments;
