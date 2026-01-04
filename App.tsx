
import React, { useState, useEffect } from 'react';
import { View, TradeAnalysis } from './types';
import Header from './components/Header';
import Analyzer from './components/Analyzer';
import Dashboard from './components/Dashboard';
import History from './components/History';
import { LayoutDashboard, Target, History as HistoryIcon } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [trades, setTrades] = useState<TradeAnalysis[]>([]);

  // Load trades from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('vision_trades');
    if (saved) {
      try {
        setTrades(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load trades", e);
      }
    }
  }, []);

  // Save trades to localStorage
  const saveTrade = (trade: TradeAnalysis) => {
    const updated = [trade, ...trades];
    setTrades(updated);
    localStorage.setItem('vision_trades', JSON.stringify(updated));
    setCurrentView(View.DASHBOARD);
  };

  const deleteTrade = (id: string) => {
    const updated = trades.filter(t => t.id !== id);
    setTrades(updated);
    localStorage.setItem('vision_trades', JSON.stringify(updated));
  };

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard trades={trades} onAnalyze={() => setCurrentView(View.ANALYZE)} />;
      case View.ANALYZE:
        return <Analyzer onSave={saveTrade} onCancel={() => setCurrentView(View.DASHBOARD)} />;
      case View.HISTORY:
        return <History trades={trades} onDelete={deleteTrade} />;
      default:
        return <Dashboard trades={trades} onAnalyze={() => setCurrentView(View.ANALYZE)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0c]">
      <Header />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 pb-24 lg:pb-8">
        {renderView()}
      </main>

      {/* Navigation Bottom Bar (Mobile) / Side Bar (Desktop feel) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#121214] border-t border-zinc-800 px-6 py-4 flex justify-around items-center z-50 lg:hidden">
        <button 
          onClick={() => setCurrentView(View.DASHBOARD)}
          className={`flex flex-col items-center gap-1 ${currentView === View.DASHBOARD ? 'text-blue-500' : 'text-zinc-500'}`}
        >
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
        </button>
        <button 
          onClick={() => setCurrentView(View.ANALYZE)}
          className={`flex flex-col items-center gap-1 ${currentView === View.ANALYZE ? 'text-blue-500' : 'text-zinc-500'}`}
        >
          <Target size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Analyze</span>
        </button>
        <button 
          onClick={() => setCurrentView(View.HISTORY)}
          className={`flex flex-col items-center gap-1 ${currentView === View.HISTORY ? 'text-blue-500' : 'text-zinc-500'}`}
        >
          <HistoryIcon size={20} />
          <span className="text-[10px] font-medium uppercase tracking-wider">Log</span>
        </button>
      </nav>

      {/* Desktop Navigation Helper (Side or Top) */}
      <div className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-8 bg-[#121214] p-4 rounded-2xl border border-zinc-800 shadow-2xl z-50">
        <button 
          onClick={() => setCurrentView(View.DASHBOARD)}
          title="Dashboard"
          className={`p-3 rounded-xl transition-all ${currentView === View.DASHBOARD ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <LayoutDashboard size={24} />
        </button>
        <button 
          onClick={() => setCurrentView(View.ANALYZE)}
          title="New Analysis"
          className={`p-3 rounded-xl transition-all ${currentView === View.ANALYZE ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <Target size={24} />
        </button>
        <button 
          onClick={() => setCurrentView(View.HISTORY)}
          title="Trade History"
          className={`p-3 rounded-xl transition-all ${currentView === View.HISTORY ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <HistoryIcon size={24} />
        </button>
      </div>
    </div>
  );
};

export default App;
