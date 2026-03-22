import React from 'react';
import { Bell, Search } from 'lucide-react';
import { format } from 'date-fns';
import { useLanguage } from '../contexts/LanguageContext';

const TopBar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40 ml-64">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-800">
          {format(new Date(), 'EEEE, MMMM do')}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-all relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          
          <div className="flex items-center bg-slate-100 p-1 rounded-full">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${language === 'en' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('zh')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${language === 'zh' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              ZH
            </button>
          </div>

          <div className="h-8 w-px bg-slate-200 mx-1"></div>

          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-all">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">Alex Johnson</p>
              <p className="text-xs text-slate-500 mt-1">{t('premiumMember')}</p>
            </div>
            <img 
              src="https://picsum.photos/seed/avatar/100/100" 
              alt="Profile" 
              className="w-10 h-10 rounded-full border-2 border-primary/20"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
