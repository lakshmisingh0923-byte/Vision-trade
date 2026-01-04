
import React from 'react';
import { TradeAnalysis } from '../types';
import { PlusCircle, TrendingUp, TrendingDown, Target, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  trades: TradeAnalysis[];
  onAnalyze: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ trades, onAnalyze }) => {
  const winRate = trades.length > 0 
    ? (trades.filter(t => t.evaluation.grade === 'A').length / trades.length * 100).toFixed(1)
    : "0";

  const setupDistribution = trades.reduce((acc: any, trade) => {
    const primary = trade.setup.primary.split(' ')[0];
    acc[primary] = (acc[primary] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(setupDistribution).map(name => ({
    name,
    count: setupDistribution[name]
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stat Card 1 */}
        <div className="bg-[#121214] border border-zinc-800 p-6 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
              <Zap size={20} />
            </div>
            <span className="text-xs font-mono text-zinc-500">TOTAL TRADES</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-1">{trades.length}</h2>
          <p className="text-sm text-zinc-500">Analyzed positions</p>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-[#121214] border border-zinc-800 p-6 rounded-2xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
              <Target size={20} />
            </div>
            <span className="text-xs font-mono text-zinc-500">A-GRADE SAMPLES</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-1">{winRate}%</h2>
          <p className="text-sm text-zinc-500">High-conviction execution</p>
        </div>

        {/* Action Card */}
        <button 
          onClick={onAnalyze}
          className="bg-blue-600 hover:bg-blue-500 text-white p-6 rounded-2xl flex flex-col justify-center items-center gap-3 transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-900/20 group"
        >
          <PlusCircle size={32} className="group-hover:rotate-90 transition-transform" />
          <span className="font-bold text-lg">Analyze New Trade</span>
          <span className="text-xs opacity-70">Upload chart for AI parsing</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Setup Distribution Chart */}
        <div className="bg-[#121214] border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-zinc-400" />
            Setup Distribution
          </h3>
          <div className="h-64 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                    itemStyle={{ color: '#e4e4e7' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f43f5e', '#8b5cf6'][index % 4]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-zinc-600">
                <p className="text-sm">No data available yet</p>
                <p className="text-xs">Start by analyzing your first trade chart</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-[#121214] border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <HistoryIcon size={20} className="text-zinc-400" />
            Recent Logs
          </h3>
          <div className="space-y-4">
            {trades.slice(0, 4).map((trade) => (
              <div key={trade.id} className="flex items-center gap-4 p-3 rounded-xl bg-zinc-900/50 border border-zinc-800/50">
                <img src={trade.image} alt="Trade" className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-bold text-white">{trade.data.instrument}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${trade.data.direction === 'Buy' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                      {trade.data.direction.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 truncate">{trade.setup.primary}</p>
                </div>
                <div className="text-right">
                  <span className={`text-sm font-bold ${trade.evaluation.grade === 'A' ? 'text-emerald-500' : trade.evaluation.grade === 'B' ? 'text-yellow-500' : 'text-zinc-500'}`}>
                    GRADE {trade.evaluation.grade}
                  </span>
                  <p className="text-[10px] text-zinc-600 font-mono">{new Date(trade.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {trades.length === 0 && (
              <div className="py-12 text-center text-zinc-600">
                <p className="text-sm italic">"Your journal is your edge."</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const HistoryIcon = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default Dashboard;
