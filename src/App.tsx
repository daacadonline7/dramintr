import React, { useState, useEffect, lazy, Suspense } from 'react';
import { 
  Routes, 
  Route, 
  useLocation, 
  Navigate 
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import MobilePortalNav from './components/portal/MobilePortalNav';
import Footer from './components/Footer';
import DevBadge from './components/DevBadge';
import PaymentModal from './components/PaymentModal';
import { FirebaseProvider, useFirebase, handleFirestoreError, OperationType } from './components/FirebaseProvider';
import { LanguageProvider, useLanguage } from './lib/LanguageContext';
import { auth, db } from './firebase';
import { onSnapshot, collection, query, where, orderBy } from 'firebase/firestore';
import { Report } from './types';
import { 
  Plus, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  FileText,
  Users,
  CreditCard,
  Search,
  Loader2
} from 'lucide-react';

// Lazy load pages and components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const Partnerships = lazy(() => import('./pages/Partnerships'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy'));
const Auth = lazy(() => import('./components/Auth'));
const LandingPage = lazy(() => import('./components/LandingPage'));
const PremierWalletCard = lazy(() => import('./components/PremierWalletCard'));

// Portal components
const Dashboard = lazy(() => import('./components/portal/Dashboard'));
const Reports = lazy(() => import('./components/portal/Reports'));
const Account = lazy(() => import('./components/portal/Account'));
const UsersSection = lazy(() => import('./components/portal/Users'));
const Analytics = lazy(() => import('./components/portal/Analytics'));
const Settings = lazy(() => import('./components/portal/Settings'));
const WriteReport = lazy(() => import('./components/portal/WriteReport'));
const Appointments = lazy(() => import('./components/portal/Appointments'));
const UploadSection = lazy(() => import('./components/UploadSection'));
const Billing = lazy(() => import('./components/Billing'));

const PageLoader = () => (
  <div className="min-h-[400px] flex flex-col items-center justify-center gap-4">
    <Loader2 className="animate-spin text-blue-600" size={40} />
    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading...</p>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  
  return null;
};

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const { user, userProfile, loading } = useFirebase();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [writingReportId, setWritingReportId] = useState<string | null>(null);
  const location = useLocation();

  const [reports, setReports] = useState<Report[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    if (!user || !userProfile) return;

    let q;
    if (userProfile.role === 'admin') {
      q = query(collection(db, 'reports'), orderBy('uploadedDate', 'desc'));
    } else if (userProfile.role === 'doctor') {
      q = query(collection(db, 'reports'), where('assignedDoctorId', '==', user.uid), orderBy('uploadedDate', 'desc'));
    } else {
      q = query(collection(db, 'reports'), where('patientId', '==', user.uid), orderBy('uploadedDate', 'desc'));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reportsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Report));
      setReports(reportsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reports');
    });

    // Fetch appointments
    let appQ;
    if (userProfile.role === 'admin') {
      appQ = query(collection(db, 'appointments'), orderBy('date', 'asc'));
    } else {
      appQ = query(collection(db, 'appointments'), where('patientId', '==', user.uid), orderBy('date', 'asc'));
    }

    const unsubscribeApps = onSnapshot(appQ, (snapshot) => {
      const appsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAppointments(appsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'appointments');
    });

    return () => {
      unsubscribe();
      unsubscribeApps();
    };
  }, [user, userProfile]);

  const handleAssignDoctor = (reportId: string, doctorId: string, doctorName: string) => {
    // This will be handled by updateDoc in the component
  };

  const stats = {
    patient: [
      { label: t.dashboard.totalReports, value: reports.length, icon: FileText, color: 'bg-blue-600', subtext: t.reports.reports },
      { label: t.dashboard.pendingReports, value: reports.filter(r => r.status === 'In Progress').length, icon: Clock, color: 'bg-amber-500', subtext: t.dashboard.inProgress },
      { label: t.dashboard.completedReports, value: reports.filter(r => r.status === 'Completed').length, icon: CheckCircle2, color: 'bg-emerald-500', subtext: t.dashboard.finished },
      { label: t.sidebar.secureFiles || 'Secure Files', value: reports.reduce((acc, r) => acc + (r.imageUrls?.length || 0), 0), icon: ShieldCheck, color: 'bg-indigo-600', subtext: t.dashboard.uploaded },
    ],
    doctor: [
      { label: t.sidebar.assignedScans, value: reports.filter(r => r.status === 'In Progress').length, icon: FileText, color: 'bg-blue-600', subtext: t.dashboard.pending },
      { label: t.dashboard.reportsWritten || 'Reports Written', value: reports.filter(r => r.status === 'Completed').length, icon: CheckCircle2, color: 'bg-emerald-500', subtext: t.reports.total || 'Total' },
      { label: t.dashboard.activePatients || 'Active Patients', value: new Set(reports.map(r => r.patientId)).size, icon: Users, color: 'bg-indigo-600', subtext: t.dashboard.current || 'Current' },
      { label: t.dashboard.avgTurnaround || 'Avg. Turnaround', value: '4h', icon: Clock, color: 'bg-amber-500', subtext: t.dashboard.time || 'Time' },
    ],
    admin: [
      { label: t.dashboard.totalReports, value: reports.length, icon: FileText, color: 'bg-blue-600', subtext: t.dashboard.system || 'System' },
      { label: t.dashboard.pendingReview || 'Pending Review', value: reports.filter(r => r.status === 'In Progress').length, icon: Clock, color: 'bg-amber-500', subtext: t.dashboard.active || 'Active' },
      { label: t.reports.completed, value: reports.filter(r => r.status === 'Completed').length, icon: CheckCircle2, color: 'bg-emerald-500', subtext: t.reports.total || 'Total' },
      { label: t.dashboard.systemHealth || 'System Health', value: '99.9%', icon: ShieldCheck, color: 'bg-indigo-600', subtext: t.dashboard.uptime || 'Uptime' },
    ]
  };

  const handleLogout = async () => {
    await auth.signOut();
  };

  const isPortal = location.pathname.startsWith('/portal');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faff]">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faff] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <ScrollToTop />
      {!isPortal && <TopNav onLogout={handleLogout} isLoggedIn={!!user} />}
      
      <div className={isPortal ? "flex" : ""}>
        {isPortal && <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={userProfile?.role || 'patient'} onLogout={handleLogout} />}
        {isPortal && <MobilePortalNav activeTab={activeTab} setActiveTab={setActiveTab} role={userProfile?.role || 'patient'} />}
        
        <main className={isPortal ? "flex-1 min-h-[calc(100vh-80px)] pb-20 lg:pb-0" : "min-h-[calc(100vh-160px)]"}>
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/partnerships" element={<Partnerships />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                <Route path="/refund" element={<RefundPolicy />} />
                <Route path="/test-payment" element={<PremierWalletCard />} />
                <Route path="/auth" element={user ? <Navigate to="/portal" /> : <Auth onLogin={() => {}} />} />
                
                {/* Portal Routes */}
                <Route path="/portal" element={user ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="min-h-full"
                  >
                    {activeTab === 'dashboard' && (
                      <Dashboard 
                        role={userProfile?.role || 'patient'} 
                        stats={stats[userProfile?.role as keyof typeof stats || 'patient']} 
                        reports={reports} 
                        appointments={appointments}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        setIsPaymentOpen={setIsPaymentOpen}
                        setActiveTab={setActiveTab}
                        onWriteReport={(id) => {
                          setWritingReportId(id);
                          setActiveTab('reports');
                        }}
                        onAssignDoctor={handleAssignDoctor}
                      />
                    )}

                    {activeTab === 'reports' && (
                      writingReportId ? (
                        <WriteReport 
                          reportId={writingReportId} 
                          patientName={reports.find(r => r.id === writingReportId)?.patientName || 'Patient'} 
                          onBack={() => setWritingReportId(null)} 
                        />
                      ) : (
                        <Reports 
                          reports={reports} 
                          role={userProfile?.role || 'patient'} 
                          setActiveTab={setActiveTab}
                          onWriteReport={(id) => setWritingReportId(id)}
                          onAssignDoctor={handleAssignDoctor}
                        />
                      )
                    )}

                    {activeTab === 'upload' && <UploadSection />}
                    {activeTab === 'appointments' && <Appointments />}
                    {activeTab === 'billing' && <Billing />}
                    {activeTab === 'account' && <Account role={userProfile?.role || 'patient'} />}
                    {activeTab === 'users' && <UsersSection />}
                    {activeTab === 'analytics' && <Analytics />}
                    {activeTab === 'settings' && <Settings />}
                  </motion.div>
                ) : <Navigate to="/auth" />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>

      {!isPortal && <Footer />}
      <DevBadge />

      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        amount="$150.00" 
        reportName="Chest X-Ray Analysis"
        onSuccess={() => alert('Payment confirmed! Your report is now unlocked.')}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <FirebaseProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </FirebaseProvider>
  );
};

export default App;
