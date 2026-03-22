import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Info
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  BarChart,
  Bar
} from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';

const Trends: React.FC = () => {
  const { t } = useLanguage();

  const weightData = [
    { date: 'Mar 01', weight: 74.2 },
    { date: 'Mar 05', weight: 73.8 },
    { date: 'Mar 10', weight: 73.5 },
    { date: 'Mar 15', weight: 73.1 },
    { date: 'Mar 20', weight: 72.8 },
    { date: 'Mar 22', weight: 72.5 },
  ];

  const nutrientData = [
    { name: t('mon'), protein: 120, carbs: 210, fat: 65 },
    { name: t('tue'), protein: 145, carbs: 180, fat: 70 },
    { name: t('wed'), protein: 130, carbs: 240, fat: 60 },
    { name: t('thu'), protein: 110, carbs: 200, fat: 55 },
    { name: t('fri'), protein: 160, carbs: 220, fat: 75 },
    { name: t('sat'), protein: 140, carbs: 250, fat: 80 },
    { name: t('sun'), protein: 150, carbs: 190, fat: 68 },
  ];

  return (
    <div className="p-8 ml-64 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">{t('trendsInsights')}</h1>
        <p className="text-slate-500 mt-1">{t('longTermAnalysis')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-slate-800">{t('weightProgress')}</h3>
              <p className="text-xs text-slate-400 font-medium">{t('last30Days')}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('current')}</p>
                <p className="text-xl font-black text-slate-900">72.5 kg</p>
              </div>
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                <TrendingDown className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  domain={['dataMin - 1', 'dataMax + 1']}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#10b981" 
                  strokeWidth={4}
                  dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 space-y-6">
          <h3 className="font-bold text-slate-800">{t('keyMetrics')}</h3>
          
          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">{t('bmi')}</span>
              <Info className="w-3 h-3 text-slate-300" />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-2xl font-black text-slate-900">22.4</p>
              <span className="text-xs font-bold text-emerald-500 mb-1">{t('normal')}</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
              <div className="h-full bg-blue-400 w-[20%]"></div>
              <div className="h-full bg-emerald-400 w-[40%]"></div>
              <div className="h-full bg-amber-400 w-[20%]"></div>
              <div className="h-full bg-rose-400 w-[20%]"></div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">{t('bodyFat')}</span>
              <Info className="w-3 h-3 text-slate-300" />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-2xl font-black text-slate-900">18.2%</p>
              <span className="text-xs font-bold text-emerald-500 mb-1">-0.5%</span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase">{t('avgSleep')}</span>
              <Info className="w-3 h-3 text-slate-300" />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-2xl font-black text-slate-900">7h 45m</p>
              <span className="text-xs font-bold text-slate-400 mb-1">{t('optimal')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="font-bold text-slate-800">{t('nutrientDistribution')}</h3>
            <p className="text-xs text-slate-400 font-medium">{t('weeklyMacroBreakdown')}</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="text-xs font-bold text-slate-500">{t('protein')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-xs font-bold text-slate-500">{t('carbs')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
              <span className="text-xs font-bold text-slate-500">{t('fat')}</span>
            </div>
          </div>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={nutrientData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                dy={10}
              />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                }}
              />
              <Bar dataKey="protein" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="carbs" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="fat" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Trends;
