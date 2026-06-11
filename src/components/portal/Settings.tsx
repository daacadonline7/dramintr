import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Bell, 
  Shield, 
  Lock, 
  Mail, 
  Smartphone,
  Eye,
  CreditCard,
  HelpCircle,
  ArrowRight,
  FileText,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { useFirebase, handleFirestoreError, OperationType } from '../FirebaseProvider';

interface UserSettings {
  language: string;
  timezone: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  reportReadiness: boolean;
  privacyMode: boolean;
  twoFactorAuth: boolean;
}

const Settings: React.FC = () => {
  const { user } = useFirebase();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [settings, setSettings] = useState<UserSettings>({
    language: 'English (US)',
    timezone: '(GMT+03:00) Mogadishu',
    emailNotifications: true,
    pushNotifications: false,
    reportReadiness: true,
    privacyMode: false,
    twoFactorAuth: false,
  });

  useEffect(() => {
    const loadSettings = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, 'settings', user.uid);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setSettings(snap.data() as UserSettings);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `settings/${user.uid}`);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, [user]);

  const handleChange = (key: keyof UserSettings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setSaveSuccess(false);
  };

  const saveSettings = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', user.uid), settings);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `settings/${user.uid}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="animate-spin text-blue-600" size={40} />
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Settings...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 lg:p-12 space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-blue-900">System Settings</h2>
          <p className="text-gray-400 font-medium">Configure platform preferences and global parameters.</p>
        </div>
        <button 
          onClick={saveSettings}
          disabled={saving}
          className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? (
            <Loader2 size={18} className="animate-spin" />
          ) : saveSuccess ? (
            <CheckCircle2 size={18} />
          ) : (
            <SettingsIcon size={18} />
          )}
          {saving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Apply Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white rounded-[40px] p-10 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-8">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-3">
              <Globe size={24} className="text-blue-600" />
              General Preferences
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-blue-900">Language</h4>
                  <p className="text-xs text-gray-400 font-medium">Select your preferred display language.</p>
                </div>
                <select 
                  value={settings.language}
                  onChange={(e) => handleChange('language', e.target.value)}
                  className="bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>English (US)</option>
                  <option>Somali</option>
                  <option>Arabic</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-blue-900">Timezone</h4>
                  <p className="text-xs text-gray-400 font-medium">Set your local timezone for reports.</p>
                </div>
                <select 
                  value={settings.timezone}
                  onChange={(e) => handleChange('timezone', e.target.value)}
                  className="bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl text-sm font-bold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option>(GMT+03:00) Mogadishu</option>
                  <option>(GMT+00:00) London</option>
                  <option>(GMT-05:00) New York</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-10 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-8">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-3">
              <Bell size={24} className="text-amber-500" />
              Notification Settings
            </h3>
            <div className="space-y-6">
              {[
                { label: 'Email Notifications', desc: 'Receive updates via your registered email.', icon: Mail, key: 'emailNotifications' },
                { label: 'Push Notifications', desc: 'Get real-time alerts on your browser.', icon: Smartphone, key: 'pushNotifications' },
                { label: 'Report Readiness', desc: 'Notify when a report is ready for viewing.', icon: Eye, key: 'reportReadiness' }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900">{item.label}</h4>
                      <p className="text-[10px] text-gray-400 font-medium">{item.desc}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={settings[item.key as keyof UserSettings] as boolean}
                      onChange={(e) => handleChange(item.key as keyof UserSettings, e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-[40px] p-10 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-8">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-3">
              <Shield size={24} className="text-emerald-500" />
              Security & Privacy
            </h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                    <Lock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">Two-Factor Auth</h4>
                    <p className="text-xs text-gray-400 font-medium">{settings.twoFactorAuth ? 'Currently Enabled' : 'Currently Disabled'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleChange('twoFactorAuth', !settings.twoFactorAuth)}
                  className={`px-6 py-2 ${settings.twoFactorAuth ? 'bg-red-500' : 'bg-blue-600'} text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-200 hover:opacity-90 transition-all`}
                >
                  {settings.twoFactorAuth ? 'Disable' : 'Enable'}
                </button>
              </div>
              <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                    <Eye size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">Privacy Mode</h4>
                    <p className="text-xs text-gray-400 font-medium">Hide sensitive data in public.</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={settings.privacyMode}
                    onChange={(e) => handleChange('privacyMode', e.target.checked)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-10 border border-blue-50 shadow-xl shadow-blue-100/20 space-y-8">
            <h3 className="text-xl font-bold text-blue-900 flex items-center gap-3">
              <HelpCircle size={24} className="text-indigo-600" />
              Support & Help
            </h3>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-6 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 shadow-sm transition-all">
                    <Mail size={20} />
                  </div>
                  <span className="font-bold text-blue-900">Contact Support</span>
                </div>
                <ArrowRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-all" />
              </button>
              <button className="w-full flex items-center justify-between p-6 bg-gray-50 rounded-3xl hover:bg-gray-100 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 group-hover:text-blue-600 shadow-sm transition-all">
                    <FileText size={20} />
                  </div>
                  <span className="font-bold text-blue-900">Documentation</span>
                </div>
                <ArrowRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;
