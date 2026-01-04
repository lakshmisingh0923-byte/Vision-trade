
import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { analyzeTradeImage } from '../geminiService';
import { TradeAnalysis } from '../types';

interface AnalyzerProps {
  onSave: (trade: TradeAnalysis) => void;
  onCancel: () => void;
}

const Analyzer: React.FC<AnalyzerProps> = ({ onSave, onCancel }) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selected);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    setAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeTradeImage(preview);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFinalSave = () => {
    if (!result || !preview) return;
    const finalTrade: TradeAnalysis = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      image: preview,
      ...result
    };
    onSave(finalTrade);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Vision Intelligence Engine</h2>
          <p className="text-zinc-500">Upload your chart screenshot for automated SMC/ICT analysis</p>
        </div>
        <button 
          onClick={onCancel}
          className="text-zinc-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-4">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center transition-all cursor-pointer min-h-[400px] overflow-hidden ${
                preview ? 'border-blue-500/50 bg-blue-500/5' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/30'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
              />
              
              {preview ? (
                <div className="absolute inset-0 group">
                  <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <p className="text-white font-medium flex items-center gap-2">
                      <Upload size={18} /> Change Screenshot
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center text-zinc-400">
                    <Upload size={32} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">Select Chart Image</p>
                    <p className="text-sm text-zinc-500">Drag & drop or click to browse</p>
                  </div>
                </div>
              )}
            </div>
            
            <button 
              disabled={!preview || analyzing}
              onClick={handleAnalyze}
              className="w-full bg-blue-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold py-4 rounded-2xl transition-all hover:bg-blue-500 flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Scanning Market Geometry...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Run AI Intelligence Analysis
                </>
              )}
            </button>
            
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-start gap-3 text-rose-500 text-sm">
                <AlertCircle size={18} className="shrink-0" />
                <p>{error}</p>
              </div>
            )}
          </div>

          {/* Guidelines Section */}
          <div className="bg-[#121214] border border-zinc-800 p-8 rounded-3xl space-y-6">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Info size={18} className="text-blue-500" />
              Intelligence Capabilities
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-1.5 h-auto bg-blue-600 rounded-full"></div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">OCR Data Extraction</p>
                  <p className="text-xs text-zinc-500 leading-relaxed">Automatically reads Symbol, Timeframe, Session, and Pricing from the chart metadata.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1.5 h-auto bg-emerald-600 rounded-full"></div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">SMC / ICT Recognition</p>
                  <p className="text-xs text-zinc-500 leading-relaxed">Detects Order Blocks, FVG (Fair Value Gaps), BOS, and Liquidity sweeps marked on your chart.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1.5 h-auto bg-purple-600 rounded-full"></div>
                <div>
                  <p className="text-sm font-bold text-white mb-1">Execution Evaluation</p>
                  <p className="text-xs text-zinc-500 leading-relaxed">Analyzes Entry and Stop Loss placement relative to structure to grade your trade quality.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Result Preview */
        <div className="space-y-8 animate-in zoom-in-95 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Chart Snapshot */}
            <div className="bg-[#121214] border border-zinc-800 rounded-3xl overflow-hidden p-2">
              <img src={preview!} alt="Final Chart" className="w-full rounded-2xl h-full object-contain max-h-[500px]" />
            </div>

            {/* Analysis Result Cards */}
            <div className="space-y-6 overflow-y-auto max-h-[600px] pr-2">
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest">Trade Metrics</h4>
                  {result.data.isInferred && (
                    <span className="text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded font-mono">VALUES INFERRED</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                  <Metric label="Instrument" value={result.data.instrument} />
                  <Metric label="Timeframe" value={result.data.timeframe} />
                  <Metric label="Direction" value={result.data.direction} color={result.data.direction === 'Buy' ? 'text-emerald-500' : 'text-rose-500'} />
                  <Metric label="Risk:Reward" value={result.data.riskRewardRatio} />
                  <Metric label="Session" value={result.data.session} />
                  <Metric label="Structure" value={result.data.marketStructure} />
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
                <h4 className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest">Setup & Logic</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                    <p className="text-xs text-blue-400 mb-1 font-mono uppercase font-bold">Primary Setup</p>
                    <p className="text-sm font-bold text-white">{result.setup.primary}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1 font-mono uppercase">Confluences</p>
                    <div className="flex flex-wrap gap-2">
                      {result.setup.confluences.map((c: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 bg-zinc-800 text-zinc-300 rounded text-[10px] font-medium border border-zinc-700">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-mono text-xs font-bold text-zinc-500 uppercase tracking-widest">Execution Audit</h4>
                  <span className={`text-lg font-bold ${result.evaluation.grade === 'A' ? 'text-emerald-500' : result.evaluation.grade === 'B' ? 'text-yellow-500' : 'text-rose-500'}`}>
                    GRADE {result.evaluation.grade}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Timing</span>
                    <span className="text-white font-medium">{result.evaluation.entryTiming}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Stop Logic</span>
                    <span className="text-white font-medium">{result.evaluation.stopPlacement}</span>
                  </div>
                  <p className="text-xs text-zinc-400 italic mt-2">"{result.psychology.disciplineNotes}"</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => setResult(null)}
              className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-4 rounded-2xl transition-all"
            >
              Re-Scan Chart
            </button>
            <button 
              onClick={handleFinalSave}
              className="flex-[2] bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={20} />
              Commit to Trading Journal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Metric = ({ label, value, color }: { label: string, value: string, color?: string }) => (
  <div>
    <p className="text-[10px] text-zinc-500 uppercase tracking-tight mb-0.5">{label}</p>
    <p className={`text-sm font-bold truncate ${color || 'text-white'}`}>{value}</p>
  </div>
);

const Zap = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export default Analyzer;
