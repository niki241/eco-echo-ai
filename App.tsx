
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Activity, 
  BarChart3, 
  Map as MapIcon, 
  ShieldAlert, 
  Settings, 
  FileText, 
  X, 
  ChevronRight,
  RefreshCcw,
  Zap
} from 'lucide-react';
import Visualizer from './components/Visualizer';
import ThreatFeed from './components/ThreatFeed';
import ForestMap from './components/ForestMap';
import { generateImpactReport } from './services/geminiService';
import { Detection, SoundType } from './types';

const App: React.FC = () => {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Mock detection generator
  const simulateDetection = useCallback(() => {
    const types = [
      SoundType.BIRD_CALL, SoundType.BIRD_CALL, SoundType.RAIN, 
      SoundType.WIND, SoundType.CHAINSAW, SoundType.GUNSHOT
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    
    const newDetection: Detection = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: new Date(),
      confidence: 0.7 + Math.random() * 0.28,
      location: { x: 20 + Math.random() * 60, y: 20 + Math.random() * 60 },
      intensity: 0.5 + Math.random() * 0.5
    };

    setDetections(prev => [newDetection, ...prev].slice(0, 15));
  }, []);

  useEffect(() => {
    const interval = setInterval(simulateDetection, 5000);
    simulateDetection(); // Initial one
    return () => clearInterval(interval);
  }, [simulateDetection]);

  const handleGenerateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const result = await generateImpactReport(detections);
      setReport(result);
      setShowModal(true);
    } catch (err) {
      alert("Error generating report. Please check your API key.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#020617] text-slate-100 overflow-hidden">
      {/* Navigation Sidebar */}
      <aside className="w-20 border-r border-emerald-900/30 flex flex-col items-center py-8 space-y-8 bg-black/20 backdrop-blur-xl">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          <Zap className="text-white" size={24} fill="white" />
        </div>
        
        <nav className="flex-1 flex flex-col space-y-6">
          <button className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 transition-colors">
            <Activity size={24} />
          </button>
          <button className="p-3 rounded-xl text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/5 transition-colors">
            <MapIcon size={24} />
          </button>
          <button className="p-3 rounded-xl text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/5 transition-colors">
            <BarChart3 size={24} />
          </button>
          <button className="p-3 rounded-xl text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/5 transition-colors">
            <ShieldAlert size={24} />
          </button>
        </nav>
        
        <button className="p-3 rounded-xl text-slate-500 hover:text-white transition-colors">
          <Settings size={24} />
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 px-8 flex items-center justify-between border-b border-emerald-900/20 bg-black/10 backdrop-blur-md">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent">EcoEcho Dashboard</h1>
            <p className="text-[10px] text-emerald-500/80 font-mono uppercase tracking-[0.2em]">Amazonas Region • Sector 04-B</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-emerald-900/30">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-mono text-emerald-100">AI CORE ACTIVE</span>
            </div>
            
            <button 
              onClick={handleGenerateReport}
              disabled={isGeneratingReport}
              className="group relative px-6 py-2.5 bg-emerald-500 rounded-lg font-bold text-sm text-black hover:bg-emerald-400 transition-all active:scale-95 disabled:opacity-50 flex items-center space-x-2"
            >
              {isGeneratingReport ? (
                <RefreshCcw className="animate-spin" size={18} />
              ) : (
                <FileText size={18} />
              )}
              <span>{isGeneratingReport ? 'Analyzing...' : 'Generate Impact Report'}</span>
              <div className="absolute -inset-0.5 bg-emerald-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition" />
            </button>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,_rgba(6,78,59,0.15)_0%,_transparent_50%)]">
          
          {/* Left Column: Visualizer & Map */}
          <div className="col-span-12 lg:col-span-8 flex flex-col space-y-6">
            <div className="h-[40%]">
              <Visualizer />
            </div>
            <div className="flex-1">
              <ForestMap detections={detections.filter(d => 
                d.type === SoundType.CHAINSAW || d.type === SoundType.GUNSHOT || d.type === SoundType.BIRD_CALL
              )} />
            </div>
          </div>

          {/* Right Column: Threat Feed */}
          <div className="col-span-12 lg:col-span-4 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-emerald-900/20 p-6 shadow-xl flex flex-col h-full overflow-hidden">
            <ThreatFeed detections={detections} />
          </div>
        </div>
      </main>

      {/* Report Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0c1a16] border border-emerald-500/30 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(16,185,129,0.1)] overflow-hidden">
            <div className="p-6 border-b border-emerald-900/30 flex items-center justify-between bg-emerald-950/20">
              <div className="flex items-center space-x-3">
                <FileText className="text-emerald-400" />
                <h2 className="text-lg font-bold">Environmental Impact Report</h2>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-emerald-500/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 prose prose-invert prose-emerald max-w-none">
              <div className="whitespace-pre-wrap font-sans leading-relaxed text-slate-300">
                {report}
              </div>
            </div>

            <div className="p-6 border-t border-emerald-900/30 flex justify-end space-x-3 bg-black/20">
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded-lg bg-emerald-900/30 text-emerald-400 font-bold text-sm hover:bg-emerald-900/50 transition-colors"
              >
                Download PDF
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded-lg bg-emerald-500 text-black font-bold text-sm hover:bg-emerald-400 transition-colors"
              >
                Confirm & Dispatch Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
