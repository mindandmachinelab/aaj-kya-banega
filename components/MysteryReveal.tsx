import React, { useState } from 'react';
import { Ingredient, HistoryItem, MealPreference, GeneratedDish } from '../types';
import { getMysteryDish } from '../services/geminiService';
import { Sparkles, RefreshCw, CheckCircle, Utensils, Flame, Leaf, Clock, Zap, Flag } from 'lucide-react';

interface MysteryRevealProps {
  inventory: Ingredient[];
  history: HistoryItem[];
  flaggedDishes: string[];
  addToHistory: (dishName: string) => void;
  toggleFlag: (dishName: string) => void;
}

const PREFERENCES: MealPreference[] = ['Quick', 'Comfort', 'Heavy', 'Healthy', 'Surprise Me'];

const MysteryReveal: React.FC<MysteryRevealProps> = ({ inventory, history, flaggedDishes, addToHistory, toggleFlag }) => {
  const [preference, setPreference] = useState<MealPreference>('Surprise Me');
  const [isRevealing, setIsRevealing] = useState(false);
  const [result, setResult] = useState<GeneratedDish | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleReveal = async () => {
    setIsRevealing(true);
    setResult(null);
    setShowConfetti(false);

    // Artificial delay for suspense
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const dish = await getMysteryDish(inventory, history, flaggedDishes, preference);
      setResult(dish);
      setShowConfetti(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRevealing(false);
    }
  };

  const handleCookIt = () => {
    if (result) {
      addToHistory(result.dishName);
      // Reset state essentially
      setResult(null);
      setShowConfetti(false);
    }
  };

  const handleFlagCurrent = () => {
    if (result) {
      toggleFlag(result.dishName);
      setResult(null); // Clear result as user rejected it
      // Optionally show a toast or message
      alert(`${result.dishName} has been red flagged and won't be suggested again.`);
    }
  }

  const getPreferenceIcon = (pref: MealPreference) => {
    switch(pref) {
      case 'Quick': return <Zap className="w-4 h-4" />;
      case 'Heavy': return <Utensils className="w-4 h-4" />;
      case 'Comfort': return <Flame className="w-4 h-4" />;
      case 'Healthy': return <Leaf className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full items-center p-6 pb-24 overflow-y-auto hide-scrollbar">
      {/* Header */}
      <div className="w-full text-center mt-4 mb-8">
        <h1 className="font-serif text-4xl text-gray-800 mb-1">NERO</h1>
        <p className="text-sm font-light text-gray-500 tracking-widest uppercase">Aaj Kya Banega?</p>
      </div>

      {!result && !isRevealing && (
        <div className="w-full max-w-md animate-fade-in">
          {/* Preferences */}
          <div className="mb-8">
            <p className="text-gray-500 text-sm mb-3 text-center">What's the mood?</p>
            <div className="flex flex-wrap justify-center gap-2">
              {PREFERENCES.map(pref => (
                <button
                  key={pref}
                  onClick={() => setPreference(pref)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all flex items-center gap-2 ${
                    preference === pref 
                      ? 'bg-gray-800 text-white border-gray-800 shadow-lg scale-105' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-orange-300'
                  }`}
                >
                  {getPreferenceIcon(pref)}
                  {pref}
                </button>
              ))}
            </div>
          </div>

          {/* The Big Button */}
          <div className="flex justify-center my-8">
            <button
              onClick={handleReveal}
              disabled={inventory.length === 0}
              className={`
                relative w-48 h-48 rounded-full flex flex-col items-center justify-center
                shadow-[0_20px_50px_rgba(249,115,22,0.3)] border-4 border-white
                transition-transform active:scale-95
                ${inventory.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-gradient-to-br from-orange-400 to-red-600 hover:scale-105'}
              `}
            >
              {inventory.length === 0 ? (
                 <span className="text-gray-500 font-bold text-center px-4">Add Items First</span>
              ) : (
                <>
                  <span className="text-5xl mb-2">🥘</span>
                  <span className="text-white font-bold text-xl tracking-wider">REVEAL</span>
                </>
              )}
            </button>
          </div>
          
          <p className="text-center text-gray-400 text-xs italic">
            "I'll remember what you ate last time. No repeats!"
          </p>
        </div>
      )}

      {/* Loading Animation */}
      {isRevealing && (
        <div className="flex flex-col items-center justify-center h-64">
           <div className="text-6xl mb-6 animate-shake">🍱</div>
           <h3 className="text-xl font-bold text-gray-700">Soching...</h3>
           <p className="text-gray-500 text-sm">Checking pantry & history</p>
        </div>
      )}

      {/* Result Card */}
      {result && !isRevealing && (
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-orange-100 animate-slide-up">
          {/* Confetti (CSS simplified) */}
          <div className="h-2 w-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400"></div>
          
          <div className="p-8 text-center">
            {/* Action buttons top right */}
            <div className="absolute top-4 right-4">
              <button 
                onClick={handleFlagCurrent}
                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                title="Red Flag (Never Suggest Again)"
              >
                <Flag className="w-5 h-5" />
              </button>
            </div>

            <div className="inline-block p-3 bg-orange-50 rounded-full mb-4">
              <Sparkles className="w-8 h-8 text-orange-500" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-gray-800 mb-2 leading-tight">
              {result.dishName}
            </h2>
            <div className="flex justify-center items-center gap-2 text-gray-500 text-sm mb-6">
               <Clock className="w-4 h-4" />
               <span>{result.cookingTime}</span>
            </div>

            <p className="text-gray-600 italic mb-6 bg-orange-50/50 p-4 rounded-xl text-sm leading-relaxed">
              "{result.hinglishDescription}"
            </p>

            <div className="text-left mb-6">
              <h4 className="font-bold text-xs text-gray-400 uppercase tracking-widest mb-2">Quick Recipe</h4>
              <ul className="space-y-2">
                {result.recipeShort.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0"></span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={handleReveal}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Spin Again
              </button>
              <button 
                onClick={handleCookIt}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gray-900 text-white font-medium hover:bg-black transition-colors shadow-lg"
              >
                <CheckCircle className="w-4 h-4" />
                Let's Cook
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MysteryReveal;
