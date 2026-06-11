import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  CreditCard, 
  User, 
  LogOut,
  Users,
  BarChart3,
  Settings,
  CalendarDays
} from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'patient' | 'doctor' | 'admin' | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, onLogout }) => {
  const { t } = useLanguage();
  const patientMenu = [
    { id: 'dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard },
    { id: 'reports', label: t.sidebar.reports, icon: FileText },
    { id: 'appointments', label: t.sidebar.appointments, icon: CalendarDays },
    { id: 'upload', label: t.sidebar.upload, icon: Upload },
    { id: 'billing', label: t.sidebar.billing, icon: CreditCard },
    { id: 'account', label: t.sidebar.account, icon: User },
  ];

  const doctorMenu = [
    { id: 'dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard },
    { id: 'reports', label: t.sidebar.assignedScans, icon: FileText },
    { id: 'appointments', label: t.sidebar.appointments, icon: CalendarDays },
    { id: 'account', label: t.sidebar.profile, icon: User },
  ];

  const adminMenu = [
    { id: 'dashboard', label: t.sidebar.dashboard, icon: LayoutDashboard },
    { id: 'appointments', label: t.sidebar.appointments, icon: CalendarDays },
    { id: 'users', label: t.sidebar.manageUsers, icon: Users },
    { id: 'analytics', label: t.sidebar.analytics, icon: BarChart3 },
    { id: 'settings', label: t.sidebar.settings, icon: Settings },
  ];

  const menuItems = role === 'admin' ? adminMenu : role === 'doctor' ? doctorMenu : patientMenu;

  return (
    <aside className="hidden lg:flex w-64 bg-white/80 backdrop-blur-md border-r border-blue-50 h-[calc(100vh-80px)] sticky top-20 flex-col p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-100">
          <img 
            src={`https://picsum.photos/seed/${role || 'patient'}/100/100`} 
            alt="User" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-sm truncate w-32">
            {role === 'admin' ? t.auth.admin : role === 'doctor' ? 'Dr. Hassan' : 'Abdikarim'}
          </h3>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-widest">
            {role === 'patient' ? t.auth.patient : role === 'doctor' ? t.auth.doctor : t.auth.admin}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'text-gray-500 hover:bg-blue-50 hover:text-blue-600'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-gray-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm">{t.sidebar.logout}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
