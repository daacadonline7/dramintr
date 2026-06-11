import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Upload, 
  CreditCard, 
  User, 
  Users,
  BarChart3,
  Settings,
  CalendarDays
} from 'lucide-react';

interface MobilePortalNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'patient' | 'doctor' | 'admin' | null;
}

const MobilePortalNav: React.FC<MobilePortalNavProps> = ({ activeTab, setActiveTab, role }) => {
  const patientMenu = [
    { id: 'dashboard', icon: LayoutDashboard },
    { id: 'reports', icon: FileText },
    { id: 'appointments', icon: CalendarDays },
    { id: 'upload', icon: Upload },
    { id: 'account', icon: User },
  ];

  const doctorMenu = [
    { id: 'dashboard', icon: LayoutDashboard },
    { id: 'reports', icon: FileText },
    { id: 'appointments', icon: CalendarDays },
    { id: 'account', icon: User },
  ];

  const adminMenu = [
    { id: 'dashboard', icon: LayoutDashboard },
    { id: 'appointments', icon: CalendarDays },
    { id: 'users', icon: Users },
    { id: 'analytics', icon: BarChart3 },
    { id: 'settings', icon: Settings },
  ];

  const menuItems = role === 'admin' ? adminMenu : role === 'doctor' ? doctorMenu : patientMenu;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-blue-50 px-4 py-2 flex justify-around items-center z-[60] shadow-lg">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`p-3 rounded-2xl transition-all ${
            activeTab === item.id 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
              : 'text-gray-400 hover:text-blue-600'
          }`}
        >
          <item.icon size={20} />
        </button>
      ))}
    </nav>
  );
};

export default MobilePortalNav;
