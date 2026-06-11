import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Using Formspree for reliable form submission without a custom backend
      // Replace 'xanypwyb' with your actual Formspree form ID
      const response = await fetch('https://formspree.io/f/xanypwyb', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await response.json();
        console.error('Formspree error:', data);
        setStatus('error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faff] py-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold text-blue-950 mb-6">{t.contact.title}</h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-blue-900">{t.contact.info}</h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                {t.contact.infoDesc}
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Mail, title: t.contact.emailUs, value: 'info@dramin.com', color: 'bg-blue-50 text-blue-600' },
                { 
                  icon: MessageCircle, 
                  title: t.contact.whatsappSupport, 
                  value: '+252 639003990', 
                  color: 'bg-emerald-50 text-emerald-600',
                  link: 'https://wa.me/252639003990',
                  isWhatsApp: true
                },
                { icon: MapPin, title: t.contact.visitUs, value: 'Hargeisa, Somaliland', color: 'bg-indigo-50 text-indigo-600' }
              ].map((item, i) => (
                <div key={i} className={`flex items-center gap-6 p-8 bg-white rounded-[30px] border shadow-lg transition-all group ${
                  item.isWhatsApp ? 'border-emerald-100 shadow-emerald-100/20 hover:border-emerald-300' : 'border-blue-50 shadow-blue-100/20 hover:border-blue-200'
                }`}>
                  <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                    <item.icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{item.title}</h4>
                    <div className="flex flex-col">
                      {item.isWhatsApp ? (
                        <div className="space-y-3">
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-2xl font-black text-blue-950 hover:text-emerald-600 transition-colors flex items-center gap-2"
                          >
                            {item.value}
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                          </a>
                          <a 
                            href={item.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                          >
                            <MessageCircle size={18} />
                            {t.contact.chatOnWhatsapp}
                          </a>
                        </div>
                      ) : item.title === 'Email Us' ? (
                        <a href={`mailto:${item.value}`} className="text-xl font-bold text-blue-900 hover:text-blue-600 transition-colors">{item.value}</a>
                      ) : (
                        <p className="text-xl font-bold text-blue-900">{item.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-10 bg-blue-600 rounded-[40px] text-white shadow-2xl shadow-blue-200 flex items-center gap-8">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle size={40} />
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-2">{t.contact.liveChat}</h4>
                <p className="text-blue-100">{t.contact.liveChatDesc}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[50px] p-12 shadow-2xl shadow-blue-100/50 border border-blue-50"
          >
            <h3 className="text-3xl font-bold text-blue-900 mb-10">{t.contact.sendMessage}</h3>
            
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-6"
              >
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={48} />
                </div>
                <h4 className="text-2xl font-bold text-blue-900">{t.contact.messageSent}</h4>
                <p className="text-gray-500">{t.contact.thankYou}</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-blue-600 font-bold hover:underline"
                >
                  {t.contact.sendAnother}
                </button>
              </motion.div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-2">{t.contact.fullName}</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.contact.placeholderName} 
                      className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-2">{t.contact.emailAddress}</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.contact.placeholderEmail} 
                      className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-2">{t.contact.subject}</label>
                  <input 
                    type="text" 
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={t.contact.placeholderSubject} 
                    className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-2">{t.contact.message}</label>
                  <textarea 
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.contact.placeholderMessage} 
                    className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium resize-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold">
                    <AlertCircle size={20} />
                    {t.contact.failedToSend}
                  </div>
                )}

                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Send size={24} />
                      {t.contact.sendButton}
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Google Map Placeholder */}
        <div className="mt-32 h-[500px] bg-gray-200 rounded-[60px] overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 flex items-center justify-center bg-blue-900/10 backdrop-blur-sm">
            <div className="text-center p-12 bg-white rounded-[40px] shadow-2xl border border-blue-50 max-w-md">
              <MapPin className="text-blue-600 mx-auto mb-6" size={64} />
              <h4 className="text-2xl font-bold text-blue-900 mb-4">{t.contact.ourLocation}</h4>
              <p className="text-gray-500 font-medium">{t.contact.locationDesc}</p>
              <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all">
                {t.contact.getDirections}
              </button>
            </div>
          </div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126044.123456789!2d44.0647!3d9.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1638190000000000%3A0x0000000000000000!2sHargeisa%2C%20Somaliland!5e0!3m2!1sen!2sus!4v1713635400000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
