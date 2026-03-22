import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Download,
  Filter,
  Search
} from 'lucide-react';
import { LogEntry } from '../types';
import { format } from 'date-fns';
import { useLanguage } from '../contexts/LanguageContext';

interface LogProps {
  logs: LogEntry[];
}

const Log: React.FC<LogProps> = ({ logs }) => {
  const { t, language } = useLanguage();

  const sortedLogs = [...logs].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="p-8 ml-64 space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t('nutritionHistory')}</h1>
          <p className="text-slate-500 mt-1">{t('reviewHistory')}</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Download className="w-4 h-4" />
            {t('exportCsv')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            <Calendar className="w-4 h-4" />
            {t('selectDate')}
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
              <ChevronLeft className="w-5 h-5 text-slate-400" />
            </button>
            <span className="font-bold text-slate-800">
              {format(new Date(), 'MMMM yyyy')}
            </span>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder={t('searchHistory')} 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <button className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-100 transition-all">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('dateTime')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('foodItem')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('meal')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('calories')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('protein')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('carbs')}</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{t('fat')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sortedLogs.length > 0 ? (
                sortedLogs.map((log, index) => (
                  <motion.tr 
                    key={log.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-slate-50/50 transition-all group"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-800">{format(new Date(log.timestamp), 'MMM dd, yyyy')}</p>
                      <p className="text-[10px] font-medium text-slate-400">{format(new Date(log.timestamp), 'hh:mm a')}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={log.image || 'https://picsum.photos/seed/food/40/40'} 
                          alt={log.name} 
                          className="w-8 h-8 rounded-lg object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-sm font-bold text-slate-800">{log.name}</p>
                          <p className="text-[10px] font-medium text-slate-400">{log.amount} {log.unit || 'units'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        log.mealType === 'Breakfast' ? 'bg-amber-50 text-amber-600' :
                        log.mealType === 'Lunch' ? 'bg-blue-50 text-blue-600' :
                        log.mealType === 'Dinner' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {t(log.mealType.toLowerCase())}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center font-black text-slate-700">{log.calories}</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-emerald-600">{log.protein}g</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-blue-600">{log.carbs}g</td>
                    <td className="px-6 py-4 text-center text-sm font-bold text-amber-600">{log.fat}g</td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 italic">
                    {t('noHistoryFound')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs font-medium text-slate-400">{t('showingEntries', { count: sortedLogs.length })}</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-400 cursor-not-allowed">{t('previous')}</button>
            <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">{t('next')}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Log;
