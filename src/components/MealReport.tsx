import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Sun, Moon, Apple, Trash2, ChevronRight, Utensils } from 'lucide-react';
import { LogEntry, MealType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface MealReportProps {
  logs: LogEntry[];
  onDelete: (id: string) => void;
}

const MealReport: React.FC<MealReportProps> = ({ logs, onDelete }) => {
  const { t } = useLanguage();

  const mealTypes: { type: MealType; icon: any; color: string; label: string }[] = [
    { type: 'Breakfast', icon: Coffee, color: 'text-amber-500 bg-amber-50', label: t('breakfast') },
    { type: 'Lunch', icon: Sun, color: 'text-blue-500 bg-blue-50', label: t('lunch') },
    { type: 'Dinner', icon: Moon, color: 'text-indigo-500 bg-indigo-50', label: t('dinner') },
    { type: 'Snacks', icon: Apple, color: 'text-rose-500 bg-rose-50', label: t('snacks') },
  ];

  const todayLogs = logs.filter(log => {
    const logDate = new Date(log.timestamp).toDateString();
    const today = new Date().toDateString();
    return logDate === today;
  });

  return (
    <div className="p-8 ml-64 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">{t('dailyMealReport')}</h1>
        <p className="text-slate-500 mt-1">{t('detailedBreakdown')}</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {mealTypes.map((meal) => {
          const mealLogs = todayLogs.filter(log => log.mealType === meal.type);
          const totalCals = mealLogs.reduce((acc, log) => acc + log.calories, 0);

          return (
            <motion.div 
              key={meal.type}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card overflow-hidden"
            >
              <div className="p-6 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${meal.color}`}>
                    <meal.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{meal.label}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('items', { count: mealLogs.length })}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-slate-900">{totalCals}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('calories')}</p>
                </div>
              </div>

              <div className="divide-y divide-slate-50">
                {mealLogs.length > 0 ? (
                  mealLogs.map((log) => (
                    <div key={log.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-all group">
                      <div className="flex items-center gap-4">
                        {log.image ? (
                          <img 
                            src={log.image} 
                            alt={log.name} 
                            className="w-10 h-10 rounded-xl object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-white transition-all">
                            <Utensils className="w-5 h-5" />
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-slate-800">{log.name}</p>
                          <p className="text-xs text-slate-400">{log.amount} {log.unit || 'units'} • {log.protein}g {t('protein').charAt(0)} • {log.carbs}g {t('carbs').charAt(0)} • {log.fat}g {t('fat').charAt(0)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <p className="font-black text-slate-700">{log.calories} kcal</p>
                        <button 
                          onClick={() => onDelete(log.id)}
                          className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-400 italic">
                    {t('noItemsLogged', { meal: meal.label.toLowerCase() })}
                  </div>
                )}
              </div>

              {mealLogs.length > 0 && (
                <div className="p-4 bg-slate-50/50 flex justify-center">
                  <button className="text-sm font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
                    {t('viewNutrition')} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MealReport;
