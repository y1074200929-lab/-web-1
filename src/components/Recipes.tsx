import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Flame, ChevronRight, Star, X, Shuffle, Utensils, ListChecks } from 'lucide-react';
import { RECIPES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { Recipe } from '../types';

const Recipes: React.FC = () => {
  const { t } = useLanguage();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredRecipes = activeCategory === 'all' 
    ? RECIPES 
    : RECIPES.filter(r => r.category.toLowerCase() === activeCategory);

  const handleRandomRecipe = () => {
    const hour = new Date().getHours();
    let timeCategory = 'Lunch';

    if (hour >= 5 && hour < 11) timeCategory = 'Breakfast';
    else if (hour >= 11 && hour < 14) timeCategory = 'Lunch';
    else if (hour >= 14 && hour < 17) timeCategory = 'Snacks';
    else if (hour >= 17 && hour < 22) timeCategory = 'Dinner';
    else timeCategory = 'Late Night'; // Late night

    const suitableRecipes = RECIPES.filter(r => r.category.toLowerCase() === timeCategory.toLowerCase());
    const pool = suitableRecipes.length > 0 ? suitableRecipes : RECIPES;
    const randomIndex = Math.floor(Math.random() * pool.length);
    setSelectedRecipe(pool[randomIndex]);
  };

  return (
    <div className="p-8 ml-64 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">{t('healthyRecipes')}</h1>
          <p className="text-slate-500 mt-1">{t('discoverMeals')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={handleRandomRecipe}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-full text-sm font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-200"
          >
            <Shuffle className="w-4 h-4" />
            {t('randomRecommendation') || 'Random Pick'}
          </button>
          {['all', 'breakfast', 'lunch', 'dinner', 'snacks', 'latenight'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat === 'latenight' ? 'late night' : cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === (cat === 'latenight' ? 'late night' : cat) ? 'bg-primary text-white' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
            >
              {t(cat)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredRecipes.map((recipe, index) => (
          <motion.div 
            key={recipe.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedRecipe(recipe)}
            className="glass-card overflow-hidden group cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={recipe.image} 
                alt={recipe.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
                  {t(recipe.category.toLowerCase().replace(' ', ''))}
                </span>
              </div>
              <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition-all">
                <Star className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">{t(recipe.nameKey)}</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs font-bold">{recipe.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <Flame className="w-3 h-3" />
                    <span className="text-xs font-bold">{recipe.calories} kcal</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  recipe.difficulty === 'Easy' ? 'text-emerald-500' : 
                  recipe.difficulty === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                }`}>
                  {t(recipe.difficulty.toLowerCase())}
                </span>
                <button className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  {t('viewRecipe')} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-64 shrink-0">
                <img 
                  src={selectedRecipe.image} 
                  alt={selectedRecipe.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="absolute top-6 right-6 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full text-white transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-8">
                  <span className="bg-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white mb-2 inline-block">
                    {t(selectedRecipe.category.toLowerCase().replace(' ', ''))}
                  </span>
                  <h2 className="text-3xl font-black text-white">{t(selectedRecipe.nameKey)}</h2>
                </div>
              </div>

              <div className="p-8 overflow-y-auto space-y-8">
                <div className="flex items-center gap-8 bg-slate-50 p-6 rounded-3xl">
                  <div className="text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('time')}</p>
                    <p className="text-lg font-bold text-slate-800">{selectedRecipe.time}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div className="text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('calories')}</p>
                    <p className="text-lg font-bold text-slate-800">{selectedRecipe.calories} kcal</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div className="text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('difficulty')}</p>
                    <p className={`text-lg font-bold ${
                      selectedRecipe.difficulty === 'Easy' ? 'text-emerald-500' : 
                      selectedRecipe.difficulty === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                    }`}>{t(selectedRecipe.difficulty.toLowerCase())}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-primary">
                      <Utensils className="w-5 h-5" />
                      <h3 className="text-xl font-bold">{t('ingredients') || 'Ingredients'}</h3>
                    </div>
                    <ul className="space-y-3">
                      {selectedRecipe.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-3 text-slate-600 bg-slate-50/50 p-3 rounded-xl">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-primary">
                      <ListChecks className="w-5 h-5" />
                      <h3 className="text-xl font-bold">{t('instructions') || 'Instructions'}</h3>
                    </div>
                    <div className="space-y-6">
                      {selectedRecipe.instructions.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-black flex items-center justify-center">
                            {i + 1}
                          </span>
                          <p className="text-slate-600 leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Featured Section */}
      <div className="glass-card p-8 bg-gradient-to-br from-primary to-emerald-700 text-white flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{t('featuredCollection')}</span>
          <h2 className="text-4xl font-black leading-tight">{t('mediterraneanDiet')}</h2>
          <p className="text-white/80 max-w-lg">{t('mediterraneanDesc')}</p>
          <button className="bg-white text-primary px-8 py-3 rounded-xl font-bold shadow-xl shadow-black/10 hover:scale-105 transition-all">
            {t('exploreCollection')}
          </button>
        </div>
        <div className="w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src="https://picsum.photos/seed/med/600/400" 
            alt="Mediterranean" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
};

export default Recipes;
