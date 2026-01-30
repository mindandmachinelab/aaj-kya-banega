export type Ingredient = string;

export interface HistoryItem {
  id: string;
  dishName: string;
  timestamp: string; // ISO string
}

export type MealPreference = 'Quick' | 'Heavy' | 'Comfort' | 'Healthy' | 'Surprise Me';

export interface GeneratedDish {
  dishName: string;
  hinglishDescription: string;
  ingredientsUsed: string[];
  recipeShort: string[];
  cookingTime: string;
}

export type AppTab = 'inventory' | 'mystery' | 'history';
