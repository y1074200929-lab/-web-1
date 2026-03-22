import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  Target, 
  Zap, 
  Droplets,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Utensils
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { LogEntry, DailyStats } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useSettings } from '../contexts/SettingsContext';

interface DashboardProps {
  logs: LogEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ logs }) => {
  const { t } = useLanguage();
  const { settings } = useSettings();

  const todayLogs = logs.filter(log => {
    const logDate = new Date(log.timestamp).toDateString();
    const today = new Date().toDateString();
    return logDate === today;
  });

  const [waterIntake, setWaterIntake] = React.useState(() => {
    const saved = localStorage.getItem('vitality_water');
    if (saved) {
      const { date, amount } = JSON.parse(saved);
      if (date === new Date().toDateString()) return amount;
    }
    return 0;
  });

  React.useEffect(() => {
    localStorage.setItem('vitality_water', JSON.stringify({
      date: new Date().toDateString(),
      amount: waterIntake
    }));
  }, [waterIntake]);

  const addWater = (amount: number) => {
    setWaterIntake(prev => prev + amount);
  };

  const stats: DailyStats = todayLogs.reduce((acc, log) => ({
    ...acc,
    consumed: acc.consumed + log.calories,
    protein: acc.protein + log.protein,
    carbs: acc.carbs + log.carbs,
    fat: acc.fat + log.fat,
  }), {
    target: settings.calories,
    consumed: 0,
    burned: 450, // Mock burned calories
    protein: 0,
    carbs: 0,
    fat: 0,
  });

  const remaining = Math.max(0, stats.target - stats.consumed);
  const progress = Math.min(100, (stats.consumed / stats.target) * 100);

  const macroData = [
    { name: t('protein'), value: stats.protein, color: '#10b981', target: settings.protein },
    { name: t('carbs'), value: stats.carbs, color: '#3b82f6', target: settings.carbs },
    { name: t('fat'), value: stats.fat, color: '#f59e0b', target: settings.fat },
  ];

  const trendData = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 1950 },
    { day: 'Wed', calories: 2300 },
    { day: 'Thu', calories: 1800 },
    { day: 'Fri', calories: 2400 },
    { day: 'Sat', calories: 2150 },
    { day: 'Sun', calories: stats.consumed },
  ];

  return (
    <div className="p-8 ml-64 space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t('welcome')}, Alex!</h1>
          <p className="text-slate-500 mt-1">{t('consumedGoal', { percent: progress.toFixed(0) })}</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-slate-700">{t('syncing')}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Calorie Ring */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card p-8 flex flex-col md:flex-row items-center gap-12"
        >
          <div className="relative w-48 h-48">
            <svg className="w-full h-full progress-ring" viewBox="0 0 100 100">
              <circle
                className="text-slate-100"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="42"
                cx="50"
                cy="50"
              />
              <circle
                className="text-primary progress-ring__circle"
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="42"
                cx="50"
                cy="50"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-slate-900">{remaining}</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t('left')}</span>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-6 w-full">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-slate-400">
                <Target className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{t('target')}</span>
              </div>
              <p className="text-2xl font-black text-slate-900">{stats.target} <span className="text-sm font-medium text-slate-400">kcal</span></p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <Flame className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{t('consumed')}</span>
              </div>
              <p className="text-2xl font-black text-slate-900">{stats.consumed} <span className="text-sm font-medium text-slate-400">kcal</span></p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-blue-500">
                <Zap className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{t('burned')}</span>
              </div>
              <p className="text-2xl font-black text-slate-900">{stats.burned} <span className="text-sm font-medium text-slate-400">kcal</span></p>
            </div>
            <div className="space-y-1 relative group">
              <div className="flex items-center gap-2 text-cyan-500">
                <Droplets className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">{t('water')}</span>
              </div>
              <div className="flex items-end gap-2">
                <p className="text-2xl font-black text-slate-900">{(waterIntake / 1000).toFixed(1)} <span className="text-sm font-medium text-slate-400">L</span></p>
                <p className="text-xs font-bold text-slate-400 mb-1">/ {(settings.waterTarget / 1000).toFixed(1)} L</p>
                <button 
                  onClick={() => addWater(250)}
                  className="ml-2 p-1 bg-cyan-50 text-cyan-600 rounded-lg hover:bg-cyan-100 transition-colors"
                  title="+250ml"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="w-full h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                <div 
                  className="h-full bg-cyan-500 rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (waterIntake / settings.waterTarget) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Macronutrients */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">{t('nutrients')}</h3>
            <button className="text-primary text-xs font-bold hover:underline">{t('details')}</button>
          </div>
          
          <div className="flex-1 min-h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4">
            {macroData.map((macro) => (
              <div key={macro.name} className="text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">{macro.name}</p>
                <p className="text-sm font-black text-slate-800">{macro.value}g</p>
                <div className="w-full h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                  <div 
                    className="h-full rounded-full" 
                    style={{ 
                      backgroundColor: macro.color,
                      width: `${Math.min(100, (macro.value / (macro.target || 1)) * 100)}%` 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Trend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-slate-800">{t('weeklyIntake')}</h3>
              <p className="text-xs text-slate-400 font-medium">{t('calorieTrend')}</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-xs font-bold">+12%</span>
            </div>
          </div>

          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorCal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="glass-card p-6 bg-primary text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold opacity-80">{t('weightGoal')}</h3>
              <p className="text-3xl font-black mt-2">72.5 <span className="text-sm font-medium opacity-60">kg</span></p>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-lg">{t('thisWeek', { weight: '-1.2' })}</span>
              </div>
            </div>
            <TrendingUp className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-500" />
          </div>

          <div className="glass-card p-6">
            <h3 className="font-bold text-slate-800 mb-4">{t('dailyTips')}</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="text-amber-500 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t('hydrationAlert')}</p>
                  <p className="text-xs text-slate-500">{t('hydrationTip')}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Utensils className="text-blue-500 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{t('proteinBoost')}</p>
                  <p className="text-xs text-slate-500">{t('proteinTip')}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
