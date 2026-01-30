import React, { useState } from 'react';
import { HistoryItem } from '../types';
import { CalendarClock, ChefHat, Trash2, Ban, Flag, Plus } from 'lucide-react';

interface HistoryProps {
  history: HistoryItem[];
  flaggedDishes: string[];
  clearHistory: () => void;
  deleteItem: (id: string) => void;
  toggleFlag: (dishName: string) => void;
}

const History: React.FC<HistoryProps> = ({ history, flaggedDishes, clearHistory, deleteItem, toggleFlag }) => {
  const [view, setView] = useState<'log' | 'flags'>('log');
  const [newFlag, setNewFlag] = useState('');

  // Sort by date descending
  const sortedHistory = [...history].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true
    }).format(date);
  };

  const handleAddFlag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFlag.trim()) {
      toggleFlag(newFlag.trim());
      setNewFlag('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-md rounded-t-3xl shadow-top p-6">
      
      {/* Header & Toggle */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-3 bg-blue-100 rounded-full">
            {view === 'log' ? <CalendarClock className="w-6 h-6 text-blue-600" /> : <Ban className="w-6 h-6 text-red-600" />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{view === 'log' ? 'Kitchen Log' : 'Red Flags'}</h2>
            <p className="text-xs text-gray-500">
              {view === 'log' ? 'Last 3 days tracked' : 'Dishes to NEVER suggest'}
            </p>
          </div>
        </div>

        <div className="flex p-1 bg-gray-100 rounded-xl">
          <button 
            onClick={() => setView('log')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'log' ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}
          >
            History
          </button>
          <button 
            onClick={() => setView('flags')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'flags' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
          >
            Red Flags ({flaggedDishes.length})
          </button>
        </div>
      </div>

      {/* VIEW: LOG */}
      {view === 'log' && (
        <>
          <div className="flex justify-end mb-2">
             {history.length > 0 && (
              <button 
                onClick={clearHistory}
                className="text-xs text-red-400 hover:text-red-600 font-medium"
              >
                Clear History
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto hide-scrollbar pb-20">
            {sortedHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                <ChefHat className="w-12 h-12 mb-2 opacity-20" />
                <p className="text-sm">No meals cooked yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sortedHistory.map((item) => {
                  const isFlagged = flaggedDishes.includes(item.dishName);
                  return (
                    <div key={item.id} className="bg-white border border-gray-100 p-4 rounded-xl shadow-sm flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                          <h3 className="font-serif font-bold text-gray-800">{item.dishName}</h3>
                          <div className="flex gap-3">
                            <button 
                              onClick={() => toggleFlag(item.dishName)}
                              className={`transition-colors ${isFlagged ? 'text-red-500' : 'text-gray-300 hover:text-red-400'}`}
                              title={isFlagged ? "Unflag dish" : "Red Flag (Block) dish"}
                            >
                              <Flag className={`w-4 h-4 ${isFlagged ? 'fill-current' : ''}`} />
                            </button>
                            <button 
                              onClick={() => deleteItem(item.id)}
                              className="text-gray-300 hover:text-gray-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                      </div>
                      <span className="text-[10px] text-blue-500 bg-blue-50 w-fit px-2 py-1 rounded-md">
                        {formatDate(item.timestamp)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* VIEW: RED FLAGS */}
      {view === 'flags' && (
        <div className="flex flex-col h-full">
          {/* Add Manual Flag */}
          <form onSubmit={handleAddFlag} className="flex gap-2 mb-4">
             <input 
               type="text" 
               value={newFlag}
               onChange={(e) => setNewFlag(e.target.value)}
               placeholder="Block a dish (e.g. Karela)"
               className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-red-300"
             />
             <button type="submit" className="p-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200">
               <Plus className="w-5 h-5" />
             </button>
          </form>

          <div className="flex-1 overflow-y-auto hide-scrollbar pb-20">
            {flaggedDishes.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-gray-400 text-center">
                <Ban className="w-12 h-12 mb-2 opacity-20" />
                <p className="text-sm">No flagged dishes.</p>
                <p className="text-xs mt-1">Add dishes you hate here to stop NERO from suggesting them.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {flaggedDishes.map((dish) => (
                  <div key={dish} className="flex items-center justify-between bg-red-50 border border-red-100 p-3 rounded-xl">
                    <span className="font-medium text-red-900">{dish}</span>
                    <button 
                      onClick={() => toggleFlag(dish)}
                      className="text-red-400 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
