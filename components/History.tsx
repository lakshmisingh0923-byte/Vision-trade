
import React, { useState } from 'react';
import { TradeAnalysis } from '../types';
import { Trash2, ExternalLink, Calendar, Filter, Search, LayoutGrid, List, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface HistoryProps {
  trades: TradeAnalysis[];
  onDelete: (id: string) => void;
}

type ViewMode = 'grid' | 'table';

const History: React.FC<HistoryProps> = ({ trades, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('table');

  const filteredTrades = trades.filter(t => 
    t.data.instrument.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.setup.primary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStructureIcon = (structure: string) => {
    const lower = structure.toLowerCase();
    if (lower.includes('bull')) return <TrendingUp size={14} className="text-emerald-500" />;
    if (lower.includes('bear')) return <TrendingDown size={14} className="text-rose-500" />;
    return <Minus size={14} className="text-zinc-500" />;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Execution Repository</h2>
          <p className="text-zinc-500">Comprehensive logs of your market interactions</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* View Toggle */}
          <div className="flex bg-[#121214] border border-zinc-800 p-1 rounded-xl">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <List size={18} />
            </button>
          </div>

          <div className="relative flex-1 min-w-[200px]">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Filter by instrument or setup..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#121214] border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </div>

      {filteredTrades.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View (Existing) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {filteredTrades.map((trade) => (
              <div key={trade.id} className="bg-[#121214] border border-zinc-800 rounded-2xl overflow-hidden group hover:border-zinc-700 transition-all flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img src={trade.image} alt="Chart" className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] font-mono font-bold text-white flex items-center gap-1.5 border border-white/10">
                    <Calendar size={12} />
                    {new Date(trade.timestamp).toLocaleDateString()}
                  </div>
                  <div className={`absolute top-3 right-3 px-2 py-1 rounded text-[10px] font-mono font-bold border ${
                    trade.data.direction === 'Buy' 
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                      : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                  }`}>
                    {trade.data.direction.toUpperCase()}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-bold text-white leading-tight">{trade.data.instrument}</h3>
                      <span className={`text-sm font-black ${
                        trade.evaluation.grade === 'A' ? 'text-emerald-500' : 
                        trade.evaluation.grade === 'B' ? 'text-yellow-500' : 'text-zinc-500'
                      }`}>
                        {trade.evaluation.grade}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium mb-3">{trade.data.timeframe} • {trade.data.session}</p>
                    <p className="text-sm font-semibold text-zinc-300 line-clamp-1">{trade.setup.primary}</p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-600 uppercase font-mono font-bold">RR Ratio</span>
                      <span className="text-xs font-bold text-zinc-400 font-mono">{trade.data.riskRewardRatio}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => onDelete(trade.id)} className="p-2 text-zinc-500 hover:text-rose-500 transition-colors"><Trash2 size={18} /></button>
                      <button className="p-2 text-zinc-500 hover:text-blue-500 transition-colors"><ExternalLink size={18} /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table View (New Advanced Layout) */
          <div className="bg-[#121214] border border-zinc-800 rounded-2xl overflow-hidden overflow-x-auto pb-20">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-zinc-900/50 border-b border-zinc-800">
                  <th className="px-6 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Instrument</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Type</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">TF</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Entry</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">SL</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">TP</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest text-center">RR</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Session</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Structure</th>
                  <th className="px-4 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest text-center">Grade</th>
                  <th className="px-6 py-4 text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {filteredTrades.map((trade) => (
                  <tr key={trade.id} className="hover:bg-zinc-900/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={trade.image} className="w-8 h-8 rounded object-cover border border-zinc-800" />
                        <div>
                          <p className="text-sm font-bold text-white">{trade.data.instrument}</p>
                          <p className="text-[10px] text-zinc-600 font-mono">{new Date(trade.timestamp).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        trade.data.direction === 'Buy' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {trade.data.direction.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-xs font-mono text-zinc-400">{trade.data.timeframe}</td>
                    <td className="px-4 py-4 text-xs font-bold text-zinc-200 font-mono">{trade.data.entryPrice}</td>
                    <td className="px-4 py-4 text-xs font-bold text-rose-500/80 font-mono">{trade.data.stopLoss}</td>
                    <td className="px-4 py-4 text-xs font-bold text-emerald-500/80 font-mono">{trade.data.takeProfit}</td>
                    <td className="px-4 py-4 text-xs font-bold text-zinc-200 text-center font-mono bg-zinc-900/30">{trade.data.riskRewardRatio}</td>
                    <td className="px-4 py-4 text-xs text-zinc-400">{trade.data.session}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {getStructureIcon(trade.data.marketStructure)}
                        <span className="text-xs text-zinc-400">{trade.data.marketStructure}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`text-sm font-black ${
                        trade.evaluation.grade === 'A' ? 'text-emerald-500' : 
                        trade.evaluation.grade === 'B' ? 'text-yellow-500' : 'text-zinc-500'
                      }`}>
                        {trade.evaluation.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button className="p-2 text-zinc-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100"><ExternalLink size={16} /></button>
                        <button onClick={() => onDelete(trade.id)} className="p-2 text-zinc-500 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        <div className="py-24 flex flex-col items-center justify-center space-y-4 border-2 border-dashed border-zinc-800 rounded-3xl">
          <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-600">
            <Search size={32} />
          </div>
          <div className="text-center">
            <p className="text-white font-bold">No entries found</p>
            <p className="text-sm text-zinc-500">Your journal awaits its first high-conviction analysis</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
