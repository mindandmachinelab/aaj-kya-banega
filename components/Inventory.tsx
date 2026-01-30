import React, { useState } from 'react';
import { Plus, X, Carrot, Search } from 'lucide-react';
import { Ingredient } from '../types';

interface InventoryProps {
  items: Ingredient[];
  setItems: (items: Ingredient[]) => void;
}

const COMMON_INGREDIENTS = [
  "Aloo (Potato)", "Pyaz (Onion)", "Tamatar (Tomato)", 
  "Bhindi (Okra)", "Paneer", "Lauki (Bottle Gourd)", 
  "Palak (Spinach)", "Gobi (Cauliflower)", "Shimla Mirch (Capsicum)", 
  "Mushroom", "Matar (Peas)", "Baingan (Eggplant)", "Dal",
  "Gajar (Carrot)", "Karela (Bitter Gourd)", "Rajma (Kidney Beans)"
];

const Inventory: React.FC<InventoryProps> = ({ items, setItems }) => {
  const [query, setQuery] = useState('');

  const addIngredient = (ing: string) => {
    if (!items.includes(ing)) {
      setItems([...items, ing]);
    }
    setQuery('');
  };

  const removeIngredient = (ing: string) => {
    setItems(items.filter(i => i !== ing));
  };

  const handleCustomAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      addIngredient(query.trim());
    }
  };

  const filteredCommon = COMMON_INGREDIENTS.filter(
    ing => ing.toLowerCase().includes(query.toLowerCase()) && !items.includes(ing)
  );

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-md rounded-t-3xl shadow-top p-6 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-3 bg-orange-100 rounded-full">
          <Carrot className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Your Pantry</h2>
          <p className="text-xs text-gray-500">What sabzi did you buy today?</p>
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleCustomAdd} className="relative mb-6">
        <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search or add (e.g. Mushroom)"
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm transition-all"
        />
        {query && (
          <button 
            type="submit"
            className="absolute right-2 top-2 p-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </form>

      {/* Current Inventory Chips */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">In Stock ({items.length})</h3>
        <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto hide-scrollbar">
          {items.length === 0 && (
            <p className="text-gray-400 italic text-sm">Empty fridge? Add something!</p>
          )}
          {items.map((item) => (
            <span key={item} className="inline-flex items-center px-3 py-1.5 rounded-full bg-orange-100 text-orange-800 text-sm font-medium shadow-sm border border-orange-200">
              {item}
              <button 
                onClick={() => removeIngredient(item)}
                className="ml-2 focus:outline-none"
              >
                <X className="w-3 h-3 text-orange-600" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Add</h3>
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          <div className="grid grid-cols-2 gap-3 pb-20">
            {filteredCommon.map((ing) => (
              <button
                key={ing}
                onClick={() => addIngredient(ing)}
                className="flex items-center justify-between px-4 py-3 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-orange-300 hover:shadow-md transition-all text-left"
              >
                <span className="text-gray-700">{ing}</span>
                <Plus className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
