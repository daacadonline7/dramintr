import React, { useState } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  isToday,
  parseISO
} from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Calendar as CalendarIcon,
  X,
  User as UserIcon,
  Activity
} from 'lucide-react';
import { Appointment } from '../../types';

interface CalendarViewProps {
  appointments: Appointment[];
  role: 'patient' | 'doctor' | 'admin' | null;
  onUpdateStatus?: (id: string, status: Appointment['status']) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ appointments, role, onUpdateStatus }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const getAppointmentsForDay = (day: Date) => {
    return appointments.filter(app => {
      try {
        return isSameDay(parseISO(app.date), day);
      } catch (e) {
        return false;
      }
    });
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="bg-white rounded-[40px] border border-blue-50 shadow-xl overflow-hidden">
      {/* Calendar Header */}
      <div className="p-8 border-b border-blue-50 flex items-center justify-between bg-blue-50/30">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
            <CalendarIcon size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-blue-950 tracking-tight">
              {format(currentMonth, 'MMMM yyyy')}
            </h3>
            <p className="text-xs text-blue-500 font-black uppercase tracking-widest">
              {appointments.length} Total Appointments
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={prevMonth}
            className="p-3 hover:bg-white rounded-xl text-blue-600 transition-all border border-transparent hover:border-blue-100 shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => setCurrentMonth(new Date())}
            className="px-6 py-3 bg-white text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest border border-blue-100 shadow-sm hover:bg-blue-50 transition-all"
          >
            Today
          </button>
          <button 
            onClick={nextMonth}
            className="p-3 hover:bg-white rounded-xl text-blue-600 transition-all border border-transparent hover:border-blue-100 shadow-sm"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 border-b border-blue-50">
        {dayNames.map(day => (
          <div key={day} className="py-4 text-center text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] border-r border-blue-50 last:border-r-0 bg-gray-50/30">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {calendarDays.map((day, i) => {
          const dayAppointments = getAppointmentsForDay(day);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isTodayDay = isToday(day);
          const isSelected = selectedDay && isSameDay(day, selectedDay);

          return (
            <div 
              key={day.toString()}
              onClick={() => setSelectedDay(day)}
              className={`min-h-[120px] p-4 border-r border-b border-blue-50 last:border-r-0 cursor-pointer transition-all relative group ${
                !isCurrentMonth ? 'bg-gray-50/20 opacity-40' : 'bg-white hover:bg-blue-50/30'
              } ${isSelected ? 'ring-2 ring-inset ring-blue-600 bg-blue-50/50' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-black ${
                  isTodayDay ? 'w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-lg shadow-blue-100' : 
                  isCurrentMonth ? 'text-blue-950' : 'text-gray-300'
                }`}>
                  {format(day, 'd')}
                </span>
                {dayAppointments.length > 0 && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                )}
              </div>

              <div className="space-y-1">
                {dayAppointments.slice(0, 2).map((app) => (
                  <div 
                    key={app.id}
                    className={`px-2 py-1 rounded-md text-[9px] font-bold truncate ${
                      app.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                      app.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                      app.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {app.scanType}
                  </div>
                ))}
                {dayAppointments.length > 2 && (
                  <div className="text-[9px] text-blue-500 font-black uppercase tracking-widest pl-1">
                    + {dayAppointments.length - 2} more
                  </div>
                )}
              </div>

              {/* Availability Indicator */}
              {isCurrentMonth && dayAppointments.length < 5 && (
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-1 text-[8px] font-black text-emerald-500 uppercase tracking-widest">
                    <Activity size={8} />
                    Available
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Appointment Details Sidebar/Modal */}
      <AnimatePresence>
        {selectedDay && (
          <div className="fixed inset-0 z-[110] flex items-center justify-end p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="absolute inset-0 bg-blue-900/40 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white h-full w-full max-w-md rounded-[40px] shadow-2xl p-10 relative z-10 border-l border-blue-50 flex flex-col"
            >
              <button 
                onClick={() => setSelectedDay(null)} 
                className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
              >
                <X size={24} />
              </button>

              <div className="mb-10">
                <h3 className="text-3xl font-black text-blue-950 tracking-tight">
                  {format(selectedDay, 'EEEE')}
                </h3>
                <p className="text-blue-500 font-black uppercase tracking-widest text-sm">
                  {format(selectedDay, 'MMMM d, yyyy')}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                {getAppointmentsForDay(selectedDay).length > 0 ? (
                  getAppointmentsForDay(selectedDay).map((app) => (
                    <div 
                      key={app.id}
                      className="p-6 bg-gray-50 rounded-[32px] border border-gray-100 space-y-4 hover:border-blue-200 transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          app.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          app.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 
                          app.status === 'Completed' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {app.status}
                        </div>
                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                          ID: #{app.id.slice(-6)}
                        </div>
                      </div>

                      <h4 className="text-xl font-black text-blue-950 tracking-tight">{app.scanType}</h4>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                          <Clock size={16} className="text-blue-600" />
                          {app.time}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                          <MapPin size={16} className="text-blue-600" />
                          {app.location.split(' - ')[0]}
                        </div>
                      </div>

                      {role === 'admin' && (
                        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                            <UserIcon size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Patient</p>
                            <p className="text-sm font-bold text-blue-950">{app.patientName}</p>
                          </div>
                        </div>
                      )}

                      {onUpdateStatus && (
                        <div className="flex items-center gap-2 pt-2">
                          {role === 'admin' && app.status === 'Pending' && (
                            <button 
                              onClick={() => onUpdateStatus(app.id, 'Confirmed')}
                              className="flex-1 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all"
                            >
                              Confirm
                            </button>
                          )}
                          {role === 'admin' && app.status === 'Confirmed' && (
                            <button 
                              onClick={() => onUpdateStatus(app.id, 'Completed')}
                              className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
                            >
                              Complete
                            </button>
                          )}
                          {app.status !== 'Cancelled' && app.status !== 'Completed' && (
                            <button 
                              onClick={() => onUpdateStatus(app.id, 'Cancelled')}
                              className="flex-1 py-3 bg-white border border-red-100 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-all"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                      <Activity size={40} />
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-blue-950">No Appointments</h4>
                      <p className="text-gray-400 font-medium">This day is currently open for bookings.</p>
                    </div>
                  </div>
                )}
              </div>

              {role === 'patient' && (
                <div className="pt-8 border-t border-gray-100">
                  <p className="text-xs text-gray-400 font-bold text-center mb-4 uppercase tracking-widest">
                    Need to schedule a scan?
                  </p>
                  <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-2xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
                    Book for this day
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CalendarView;
