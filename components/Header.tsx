
import React from 'react';
import { BrainCircuit } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-zinc-800 bg-[#0a0a0c] py-4 px-6 sticky top-0 z-40 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-900/20">
            <BrainCircuit className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              VisionTrade <span className="text-blue-500 text-sm font-mono border border-blue-500/30 px-2 py-0.5 rounded uppercase tracking-widest">AI Engine</span>
            </h1>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-tighter">Powered by Gemini 3 Intelligence</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-6">
          <div className="text-right">
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-0.5">Market Status</p>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-xs font-mono text-zinc-300">SYSTEMS OPTIMAL</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
