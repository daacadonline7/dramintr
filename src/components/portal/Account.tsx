import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Camera, 
  Save,
  Lock,
  Bell,
  CreditCard,
  Loader2
} from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useFirebase } from '../FirebaseProvider';

interface AccountProps {
  role: 'patient' | 'doctor' | 'admin';
}

const Account: React.FC<AccountProps> = ({ role }) => {
  const { user, userProfile } = useFirebase();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    specialty: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setFormData({
        name: userProfile.name || '',
        email: userProfile.email || '',
        phone: userProfile.phone || '',
        location: userProfile.location || '',
        specialty: userProfile.specialty || ''
      });
    }
  }, [userProfile]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        ...formData,
        lastUpdated: new Date().toISOString()
      });
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">Account Settings</h2>
          <p className="text-gray-400 font-medium">Manage your personal information and security preferences.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
        >
          {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-[40px] p-10 border border-blue-50 shadow-xl shadow-blue-100/20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-blue-600/5"></div>
            <div className="relative z-10">
              <div className="relative inline-block mb-6">
                <div className="w-32 h-32 bg-blue-100 rounded-[40px] border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                  {userProfile?.avatar ? (
                    <img src={userProfile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User size={64} className="text-blue-600" />
                  )}
                </div>
                <button className="absolute bottom-0 right-0 p-3 bg-blue-600 text-white rounded-2xl shadow-lg hover:bg-blue-700 transition-all border-4 border-white">
                  <Camera size={20} />
                </button>
              </div>
              <h3 className="text-2xl font-bold text-blue-900">{formData.name || 'User Account'}</h3>
              <p className="text-gray-400 font-medium capitalize">{role} Account</p>
              <div className="mt-8 pt-8 border-t border-gray-50 flex justify-center gap-4">
                <div className="text-center px-4">
                  <p className="text-xl font-bold text-blue-900">0</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Reports</p>
                </div>
                <div className="w-px h-10 bg-gray-100"></div>
                <div className="text-center px-4">
                  <p className="text-xl font-bold text-blue-900">0</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Pending</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-8 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-4">
            {[
              { icon: User, label: 'Personal Info', active: true },
              { icon: Lock, label: 'Security & Password', active: false },
              { icon: Bell, label: 'Notifications', active: false },
              { icon: CreditCard, label: 'Billing Details', active: false },
              { icon: Shield, label: 'Privacy Settings', active: false }
            ].map((item, i) => (
              <button 
                key={i}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all font-bold text-sm ${
                  item.active ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:bg-blue-50/50 hover:text-gray-600'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Form */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[40px] p-12 border border-blue-50 shadow-xl shadow-blue-100/20">
            <h3 className="text-2xl font-bold text-blue-900 mb-10">Personal Information</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full Name" 
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="email" 
                      value={formData.email}
                      disabled
                      placeholder="Email Address" 
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none transition-all font-medium opacity-60 cursor-not-allowed"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+252 63XXXXXXX" 
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Location / Address</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Hargeisa, Somaliland" 
                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>
              </div>

              {role === 'doctor' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-4">Specialty</label>
                  <div className="relative">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      placeholder="e.g. Neuroradiology" 
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="bg-white rounded-[40px] p-12 border border-blue-50 shadow-xl shadow-blue-100/20">
            <h3 className="text-2xl font-bold text-blue-900 mb-10">Security Settings</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">Two-Factor Authentication</h4>
                    <p className="text-xs text-gray-400 font-medium">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                  Enable
                </button>
              </div>
              
              <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                    <Lock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">Change Password</h4>
                    <p className="text-xs text-gray-400 font-medium">Last changed 3 months ago.</p>
                  </div>
                </div>
                <button className="px-6 py-2 bg-white border border-blue-100 text-blue-600 rounded-xl text-xs font-bold shadow-sm hover:bg-blue-50 transition-all">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Account;
