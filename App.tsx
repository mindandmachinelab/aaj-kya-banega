import React, { useState, useEffect } from 'react';
import { Ingredient, HistoryItem, AppTab } from './types';
import Inventory from './components/Inventory';
import MysteryReveal from './components/MysteryReveal';
import History from './components/History';
import NavBar from './components/NavBar';
import { v4 as uuidv4 } from 'uuid';

// Mock initial data if storage is empty
const INITIAL_INVENTORY: Ingredient[] = [];
const INITIAL_HISTORY: HistoryItem[] = [];
const INITIAL_FLAGGED: string[] = [];

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<AppTab>('mystery');
  
  // State with LocalStorage persistence logic
  const [inventory, setInventory] = useState<Ingredient[]>(() => {
    const saved = localStorage.getItem('nero_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('nero_history');
    return saved ? JSON.parse(saved) : INITIAL_HISTORY;
  });

  const [flaggedDishes, setFlaggedDishes] = useState<string[]>(() => {
    const saved = localStorage.getItem('nero_flagged');
    return saved ? JSON.parse(saved) : INITIAL_FLAGGED;
  });

  // Effects for persistence
  useEffect(() => {
    localStorage.setItem('nero_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('nero_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('nero_flagged', JSON.stringify(flaggedDishes));
  }, [flaggedDishes]);

  // Handlers
  const addToHistory = (dishName: string) => {
    const newItem: HistoryItem = {
      id: uuidv4(), // Basic ID generation
      dishName,
      timestamp: new Date().toISOString()
    };
    setHistory(prev => [newItem, ...prev]);
    // Optionally switch to history tab to show confirmation
    setCurrentTab('history');
  };

  const clearHistory = () => {
    if(confirm("Are you sure you want to clear your cooking history? NERO might suggest repeats!")) {
        setHistory([]);
    }
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const toggleFlagDish = (dishName: string) => {
    setFlaggedDishes(prev => {
        if (prev.includes(dishName)) {
            return prev.filter(d => d !== dishName);
        } else {
            return [...prev, dishName];
        }
    });
  };

  return (
    <div className="relative h-full w-full max-w-lg mx-auto bg-gradient-to-b from-orange-50 to-white flex flex-col shadow-2xl overflow-hidden sm:rounded-[40px] sm:my-8 sm:h-[90vh] sm:border-8 sm:border-gray-900">
      
      {/* Dynamic Content Area */}
      <main className="flex-1 relative overflow-hidden">
        {currentTab === 'inventory' && (
          <Inventory items={inventory} setItems={setInventory} />
        )}
        
        {currentTab === 'mystery' && (
          <MysteryReveal 
            inventory={inventory} 
            history={history} 
            flaggedDishes={flaggedDishes}
            addToHistory={addToHistory} 
            toggleFlag={toggleFlagDish}
          />
        )}
        
        {currentTab === 'history' && (
          <History 
            history={history} 
            flaggedDishes={flaggedDishes}
            clearHistory={clearHistory}
            deleteItem={deleteHistoryItem}
            toggleFlag={toggleFlagDish}
          />
        )}
      </main>

      {/* Navigation */}
      <NavBar 
        currentTab={currentTab} 
        setTab={setCurrentTab} 
        inventoryCount={inventory.length}
      />
    </div>
  );
};

export default App;
