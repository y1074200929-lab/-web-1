import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, Target, Zap, Droplets, Flame, Check, User, Scale, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useSettings } from '../contexts/SettingsContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const { settings, updateSettings } = useSettings();
  
  const [formData, setFormData] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData(settings);
      setShowSuccess(false);
      setIsSaving(false);
    }
  }, [isOpen, settings]);

  const handleRecommend = () => {
    const { gender, weight } = formData;
    let recommendedCalories = 0;
    let recommendedProtein = 0;
    let recommendedFat = 0;
    let recommendedCarbs = 0;

    if (gender === 'male') {
      recommendedCalories = Math.round(weight * 32);
      recommendedProtein = Math.round(weight * 2.0);
      recommendedFat = Math.round(weight * 1.0);
    } else {
      recommendedCalories = Math.round(weight * 28);
      recommendedProtein = Math.round(weight * 1.8);
      recommendedFat = Math.round(weight * 0.9);
    }

    // Carbs = (Total Calories - Protein*4 - Fat*9) / 4
    recommendedCarbs = Math.round((recommendedCalories - (recommendedProtein * 4) - (recommendedFat * 9)) / 4);

    const recommendedWater = Math.round(weight * 33); // ~33ml per kg

    setFormData({
      ...formData,
      calories: recommendedCalories,
      protein: recommendedProtein,
      fat: recommendedFat,
      carbs: recommendedCarbs,
      waterTarget: recommendedWater
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate a small delay for better UX feedback
    await new Promise(resolve => setTimeout(resolve, 600));
    
    updateSettings(formData);
    setIsSaving(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-primary text-white">
              <h2 className="text-xl font-bold">{t('settings')}</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
              <div className="space-y-6">
                {/* Profile Section for Recommendations */}
                <div className="bg-slate-50 p-4 rounded-2xl space-y-4 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-primary" /> {t('recommend')}
                    </h3>
                    <button 
                      onClick={handleRecommend}
                      className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1"
                    >
                      {t('recommend')}
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <User className="w-3 h-3" /> {t('gender')}
                      </label>
                      <div className="flex bg-white p-1 rounded-xl border border-slate-200">
                        <button 
                          onClick={() => setFormData({ ...formData, gender: 'male' })}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${formData.gender === 'male' ? 'bg-primary text-white shadow-sm' : 'text-slate-400'}`}
                        >
                          {t('male')}
                        </button>
                        <button 
                          onClick={() => setFormData({ ...formData, gender: 'female' })}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${formData.gender === 'female' ? 'bg-primary text-white shadow-sm' : 'text-slate-400'}`}
                        >
                          {t('female')}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Scale className="w-3 h-3" /> {t('weight')}
                      </label>
                      <input 
                        type="number" 
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-bold"
                      />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">{t('recommendDesc')}</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Flame className="w-3 h-3" /> {t('dailyCalorieTarget')}
                      </label>
                      <input 
                        type="number" 
                        value={formData.calories}
                        onChange={(e) => setFormData({ ...formData, calories: Number(e.target.value) })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold text-lg"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Droplets className="w-3 h-3 text-blue-500" /> {t('waterTarget') || 'Water Target (ml)'}
                      </label>
                      <input 
                        type="number" 
                        value={formData.waterTarget}
                        onChange={(e) => setFormData({ ...formData, waterTarget: Number(e.target.value) })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold text-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Target className="w-3 h-3" /> {t('protein')}
                      </label>
                      <input 
                        type="number" 
                        value={formData.protein}
                        onChange={(e) => setFormData({ ...formData, protein: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Zap className="w-3 h-3" /> {t('carbs')}
                      </label>
                      <input 
                        type="number" 
                        value={formData.carbs}
                        onChange={(e) => setFormData({ ...formData, carbs: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Droplets className="w-3 h-3" /> {t('fat')}
                      </label>
                      <input 
                        type="number" 
                        value={formData.fat}
                        onChange={(e) => setFormData({ ...formData, fat: Number(e.target.value) })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm font-bold"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleSave}
                disabled={isSaving}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${
                  showSuccess 
                    ? 'bg-emerald-500 text-white shadow-emerald-200' 
                    : 'bg-primary text-white shadow-primary/20'
                } ${isSaving ? 'opacity-80 cursor-not-allowed' : ''}`}
              >
                {isSaving ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : showSuccess ? (
                  <>
                    <Check className="w-5 h-5" />
                    {t('settingsUpdated')}
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    {t('saveSettings')}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
