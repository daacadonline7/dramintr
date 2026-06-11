import React from 'react';
import { Wallet, CheckCircle2, ShieldCheck } from 'lucide-react';

const PremierWalletCard: React.FC = () => {
  const qrData = "PREMIER:00252634004385:AliMohamedAhmed:10USD";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;

  return (
    <div className="flex justify-center items-center min-h-[600px] p-4 bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 animate-fadeIn">
        
        {/* Header */}
        <div className="bg-[#00a859] p-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl shadow-lg">
              <Wallet className="text-[#00a859]" size={24} />
            </div>
            <h2 className="text-white font-black text-xl tracking-tight">Premier Wallet</h2>
          </div>
          <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
            <ShieldCheck className="text-white" size={20} />
          </div>
        </div>

        {/* Profile Section */}
        <div className="p-8 text-center border-b border-gray-50">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-[#00a859]/20 p-1">
              <img 
                src="https://picsum.photos/seed/ali/200/200" 
                alt="Ali Mohamed Ahmed" 
                className="w-full h-full rounded-full object-cover shadow-md"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#00a859] p-1.5 rounded-full border-4 border-white shadow-lg">
              <CheckCircle2 className="text-white" size={14} />
            </div>
          </div>
          
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">Ali Mohamed Ahmed</h3>
          <p className="text-[#00a859] font-bold text-sm mt-1 tracking-widest">00252634004385</p>
        </div>

        {/* QR Code Section */}
        <div className="p-10 flex flex-col items-center justify-center bg-gray-50/50">
          <div className="bg-white p-6 rounded-[32px] shadow-xl border border-gray-100 relative group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-[#00a859]/10 to-transparent rounded-[40px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img 
              src={qrUrl} 
              alt="Payment QR Code" 
              className="relative w-64 h-64 lg:w-72 lg:h-72 object-contain"
            />
          </div>
          
          <div className="mt-8 text-center space-y-2">
            <p className="text-gray-400 font-black text-[10px] uppercase tracking-[0.3em]">Scan to pay</p>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#00a859]/10 rounded-full border border-[#00a859]/20">
              <span className="text-[#00a859] font-black text-xs tracking-tight">Amount: $10.00 USD</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-white text-center">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
            Powered by Premier Bank
          </p>
        </div>

      </div>
    </div>
  );
};

export default PremierWalletCard;
