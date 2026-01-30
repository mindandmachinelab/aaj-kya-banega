import React from 'react';
import { ChefHat, List, History as HistoryIcon } from 'lucide-react';
import { AppTab } from '../types';

interface NavBarProps {
  currentTab: AppTab;
  setTab: (tab: AppTab) => void;
  inventoryCount: number;
}

const NavBar: React.FC<NavBarProps> = ({ currentTab, setTab, inventoryCount }) => {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-8 z-50">
      <button 
        onClick={() => setTab('inventory')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentTab === 'inventory' ? 'text-orange-400' : 'text-gray-400 hover:text-white'}`}
      >
        <div className="relative">
            <List className="w-6 h-6" />
            {inventoryCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-gray-900"></span>
            )}
        </div>
        <span className="text-[10px] font-medium tracking-wide">Pantry</span>
      </button>

      <button 
        onClick={() => setTab('mystery')}
        className={`flex flex-col items-center gap-1 transition-all ${currentTab === 'mystery' ? 'text-orange-400 scale-110' : 'text-gray-400 hover:text-white'}`}
      >
        <div className={`p-3 rounded-full ${currentTab === 'mystery' ? 'bg-orange-500 text-white -mt-8 shadow-lg shadow-orange-500/40' : 'bg-transparent'}`}>
            <ChefHat className={`w-6 h-6 ${currentTab === 'mystery' ? 'text-white' : 'text-gray-400'}`} />
        </div>
        {currentTab !== 'mystery' && <span className="text-[10px] font-medium tracking-wide">Decide</span>}
      </button>

      <button 
        onClick={() => setTab('history')}
        className={`flex flex-col items-center gap-1 transition-colors ${currentTab === 'history' ? 'text-orange-400' : 'text-gray-400 hover:text-white'}`}
      >
        <HistoryIcon className="w-6 h-6" />
        <span className="text-[10px] font-medium tracking-wide">Log</span>
      </button>
    </div>
  );
};

export default NavBar;
