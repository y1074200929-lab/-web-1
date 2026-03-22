import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Plus, Utensils, Scale } from 'lucide-react';
import { FOOD_DATABASE } from '../constants';
import { Food, MealType, LogEntry } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface QuickAddProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (entry: Omit<LogEntry, 'id' | 'timestamp'>) => void;
}

const QuickAdd: React.FC<QuickAddProps> = ({ isOpen, onClose, onAdd }) => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [amount, setAmount] = useState(1);
  const [mealType, setMealType] = useState<MealType>('Breakfast');
  const [inputUnit, setInputUnit] = useState<string>('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customFood, setCustomFood] = useState({
    name: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  });

  const [customFoods, setCustomFoods] = useState<Food[]>(() => {
    try {
      const saved = localStorage.getItem('vitality_custom_foods');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const cuisines = [
    'All', 'Sichuan', 'Cantonese', 'Shandong', 'Jiangsu', 'Hunan', 
    'Zhejiang', 'Fujian', 'Anhui', 'Home-style', 'Staples', 'Snacks', 'Custom'
  ];

  const getCuisineColor = (cuisine?: string) => {
    switch (cuisine) {
      case 'Sichuan': return 'bg-red-100 text-red-600 border-red-200';
      case 'Cantonese': return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'Shandong': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'Jiangsu': return 'bg-cyan-100 text-cyan-600 border-cyan-200';
      case 'Hunan': return 'bg-rose-100 text-rose-600 border-rose-200';
      case 'Zhejiang': return 'bg-teal-100 text-teal-600 border-teal-200';
      case 'Fujian': return 'bg-amber-100 text-amber-600 border-amber-200';
      case 'Anhui': return 'bg-stone-100 text-stone-600 border-stone-200';
      case 'Home-style': return 'bg-green-100 text-green-600 border-green-200';
      case 'Staples': return 'bg-indigo-100 text-indigo-600 border-indigo-200';
      case 'Snacks': return 'bg-pink-100 text-pink-600 border-pink-200';
      case 'Custom': return 'bg-violet-100 text-violet-600 border-violet-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const allFoods = [...FOOD_DATABASE, ...customFoods];

  const filteredFood = allFoods.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                         t(f.nameKey).toLowerCase().includes(search.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || f.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  });

  const handleSelectFood = (food: Food) => {
    setSelectedFood(food);
    setSearch(t(food.nameKey));
    setInputUnit(food.unit);
    setAmount(food.amount);
  };

  const handleAddCustomFood = () => {
    if (!customFood.name || customFood.calories <= 0) return;

    const newFood: Food = {
      id: `custom-${Date.now()}`,
      name: customFood.name,
      nameKey: customFood.name, // For custom foods, key is the name
      calories: customFood.calories,
      protein: customFood.protein,
      carbs: customFood.carbs,
      fat: customFood.fat,
      unit: 'g',
      amount: 100,
      gramsPerUnit: 1,
      image: `https://picsum.photos/seed/${customFood.name}/100/100`,
      cuisine: 'Custom'
    };

    const updatedCustomFoods = [...customFoods, newFood];
    setCustomFoods(updatedCustomFoods);
    localStorage.setItem('vitality_custom_foods', JSON.stringify(updatedCustomFoods));
    
    setShowCustomForm(false);
    setCustomFood({ name: '', calories: 0, protein: 0, carbs: 0, fat: 0 });
    handleSelectFood(newFood);
  };

  const handleAdd = () => {
    if (!selectedFood) return;

    let multiplier = 1;
    if (inputUnit === 'g') {
      if (selectedFood.unit === 'g') {
        multiplier = amount / 100;
      } else if (selectedFood.gramsPerUnit) {
        const baseUnits = amount / selectedFood.gramsPerUnit;
        multiplier = baseUnits / selectedFood.amount;
      }
    } else {
      multiplier = amount / selectedFood.amount;
    }

    onAdd({
      foodId: selectedFood.id,
      name: t(selectedFood.nameKey),
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier),
      carbs: Math.round(selectedFood.carbs * multiplier),
      fat: Math.round(selectedFood.fat * multiplier),
      mealType,
      amount,
      unit: inputUnit,
      image: selectedFood.image,
    });

    onClose();
    setSearch('');
    setSelectedFood(null);
    setAmount(1);
    setSelectedCuisine('All');
  };

  const calculateMacros = () => {
    if (!selectedFood) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    
    let multiplier = 1;
    if (inputUnit === 'g') {
      if (selectedFood.unit === 'g') {
        multiplier = amount / 100;
      } else if (selectedFood.gramsPerUnit) {
        const baseUnits = amount / selectedFood.gramsPerUnit;
        multiplier = baseUnits / selectedFood.amount;
      }
    } else {
      multiplier = amount / selectedFood.amount;
    }

    return {
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier),
      carbs: Math.round(selectedFood.carbs * multiplier),
      fat: Math.round(selectedFood.fat * multiplier),
    };
  };

  const macros = calculateMacros();

  const getKcalPer100g = (food: Food) => {
    if (food.unit === 'g') return Math.round(food.calories / (food.amount / 100));
    if (food.gramsPerUnit) {
      const totalGrams = food.amount * food.gramsPerUnit;
      return Math.round((food.calories / totalGrams) * 100);
    }
    return null;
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
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-primary text-white">
              <h2 className="text-xl font-bold">{t('addMealEntry')}</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
              {/* Cuisine Filter */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('cuisineFilter') || 'Cuisine'}</label>
                  <button 
                    onClick={() => setShowCustomForm(!showCustomForm)}
                    className="text-[10px] font-bold text-primary hover:underline"
                  >
                    {showCustomForm ? t('cancel') : t('addCustomFood')}
                  </button>
                </div>

                {showCustomForm ? (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">{t('foodName')}</label>
                        <input 
                          type="text" 
                          value={customFood.name}
                          onChange={(e) => setCustomFood({...customFood, name: e.target.value})}
                          placeholder="e.g. My Special Salad"
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">{t('calories100g')}</label>
                        <input 
                          type="number" 
                          value={customFood.calories || ''}
                          onChange={(e) => setCustomFood({...customFood, calories: Number(e.target.value)})}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">{t('protein')} (g)</label>
                        <input 
                          type="number" 
                          value={customFood.protein || ''}
                          onChange={(e) => setCustomFood({...customFood, protein: Number(e.target.value)})}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">{t('carbs')} (g)</label>
                        <input 
                          type="number" 
                          value={customFood.carbs || ''}
                          onChange={(e) => setCustomFood({...customFood, carbs: Number(e.target.value)})}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">{t('fat')} (g)</label>
                        <input 
                          type="number" 
                          value={customFood.fat || ''}
                          onChange={(e) => setCustomFood({...customFood, fat: Number(e.target.value)})}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                    </div>
                    <button 
                      onClick={handleAddCustomFood}
                      className="w-full bg-primary text-white py-2 rounded-lg font-bold text-sm shadow-md shadow-primary/10"
                    >
                      {t('save')}
                    </button>
                  </motion.div>
                ) : (
                  <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
                    {cuisines.map(cuisine => (
                      <button
                        key={cuisine}
                        onClick={() => setSelectedCuisine(cuisine)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                          selectedCuisine === cuisine 
                          ? 'bg-primary text-white border-primary shadow-md shadow-primary/20' 
                          : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-primary/30'
                        }`}
                      >
                        {cuisine === 'All' ? t('all') : t(cuisine.toLowerCase().replace('-', ''))}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('searchFood')}</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      if (selectedFood) setSelectedFood(null);
                    }}
                    placeholder={t('searchFromDb')} 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  />
                </div>
                
                {(search || selectedCuisine !== 'All') && !selectedFood && (
                  <div className="mt-2 max-h-64 overflow-y-auto border border-slate-100 rounded-xl divide-y divide-slate-50 shadow-inner no-scrollbar">
                    {filteredFood.length > 0 ? (
                      filteredFood.map(food => {
                        const kcal100g = getKcalPer100g(food);
                        return (
                          <button 
                            key={food.id}
                            onClick={() => handleSelectFood(food)}
                            className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-4 transition-all group"
                          >
                            <img 
                              src={food.image} 
                              alt={t(food.nameKey)} 
                              className="w-12 h-12 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-0.5">
                                <p className="font-bold text-slate-800">{t(food.nameKey)}</p>
                                {food.cuisine && (
                                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${getCuisineColor(food.cuisine)}`}>
                                    {t(food.cuisine.toLowerCase().replace('-', ''))}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                <span>{food.calories} kcal / {food.amount}{food.unit}</span>
                                {kcal100g && (
                                  <>
                                    <span className="w-1 h-1 rounded-full bg-slate-200" />
                                    <span className="text-primary/70 font-medium">≈ {kcal100g} kcal/100g</span>
                                  </>
                                )}
                              </div>
                            </div>
                            <Plus className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                          </button>
                        );
                      })
                    ) : (
                      <div className="p-8 text-center text-slate-400">
                        <Utensils className="w-8 h-8 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">{t('noFoodFound') || 'No food found'}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedFood && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('mealType')}</label>
                      <select 
                        value={mealType}
                        onChange={(e) => setMealType(e.target.value as MealType)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                      >
                        <option value="Breakfast">{t('breakfast')}</option>
                        <option value="Lunch">{t('lunch')}</option>
                        <option value="Dinner">{t('dinner')}</option>
                        <option value="Snacks">{t('snacks')}</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('amount')}</label>
                        {selectedFood.gramsPerUnit && (
                          <div className="flex bg-slate-100 p-0.5 rounded-lg">
                            <button 
                              onClick={() => setInputUnit(selectedFood.unit)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${inputUnit === selectedFood.unit ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}
                            >
                              {t('portion')}
                            </button>
                            <button 
                              onClick={() => setInputUnit('g')}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${inputUnit === 'g' ? 'bg-white text-primary shadow-sm' : 'text-slate-400'}`}
                            >
                              {t('grams')}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="relative">
                        <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="number" 
                          value={amount}
                          onChange={(e) => setAmount(Number(e.target.value))}
                          className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">{inputUnit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Adjust Buttons */}
                  <div className="flex gap-2">
                    {[0.5, 1, 1.5, 2].map(multiplier => (
                      <button
                        key={multiplier}
                        onClick={() => setAmount(selectedFood.amount * multiplier)}
                        className="flex-1 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 transition-all"
                      >
                        {multiplier}x
                      </button>
                    ))}
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl grid grid-cols-4 gap-4 text-center border border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('calories')}</p>
                      <p className="text-lg font-black text-primary">{macros.calories}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('protein')}</p>
                      <p className="text-lg font-black text-slate-800">{macros.protein}g</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('carbs')}</p>
                      <p className="text-lg font-black text-slate-800">{macros.carbs}g</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('fat')}</p>
                      <p className="text-lg font-black text-slate-800">{macros.fat}g</p>
                    </div>
                  </div>
                </motion.div>
              )}

              <button 
                disabled={!selectedFood}
                onClick={handleAdd}
                className="w-full bg-primary disabled:bg-slate-200 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all active:scale-95"
              >
                {t('addToLog')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickAdd;
