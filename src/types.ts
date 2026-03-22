export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';

export interface Food {
  id: string;
  name: string;
  nameKey: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  unit: string;
  amount: number;
  gramsPerUnit?: number;
  image: string;
  cuisine?: string;
}

export interface LogEntry {
  id: string;
  foodId: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  mealType: MealType;
  amount: number;
  unit: string;
  timestamp: string;
  image?: string;
}

export interface DailyStats {
  target: number;
  consumed: number;
  burned: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Recipe {
  id: string;
  name: string;
  nameKey: string;
  calories: number;
  time: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  image: string;
  category: string;
  ingredients: string[];
  instructions: string[];
}
