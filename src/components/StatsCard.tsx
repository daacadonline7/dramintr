import React from 'react';
import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  subtext?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon: Icon, color, subtext }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex flex-col items-center text-center gap-4 group transition-all hover:shadow-xl hover:shadow-blue-100/50"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} bg-opacity-10 transition-all group-hover:scale-110`}>
        <Icon className={color.replace('bg-', 'text-')} size={28} />
      </div>
      <div>
        <h3 className="text-gray-400 text-sm font-medium mb-1">{label}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-3xl font-bold text-gray-800">{value}</span>
          {subtext && <span className="text-sm text-gray-400 font-medium">{subtext}</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
