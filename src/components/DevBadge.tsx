import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

const DevBadge: React.FC = () => {
  const whatsappUrl = "https://wa.me/252634004385";

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-[9999] pointer-events-auto"
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center gap-3 bg-[#0a192f] hover:bg-[#112240] border border-blue-500/20 hover:border-blue-500/40 p-2 pr-4 rounded-full shadow-2xl shadow-blue-900/40 backdrop-blur-md transition-all duration-300 overflow-hidden max-w-[50px] hover:max-w-[250px]"
      >
        <div className="w-9 h-9 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shrink-0">
          <MessageCircle size={18} />
        </div>
        
        <div className="flex flex-col whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <span className="text-white font-black text-[11px] tracking-tight leading-none">Ali Mohamed</span>
          <span className="text-blue-400 text-[9px] font-black uppercase tracking-widest mt-1">Contact Developer</span>
        </div>

        {/* Subtle Glow */}
        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
      </motion.a>
    </motion.div>
  );
};

export default DevBadge;
