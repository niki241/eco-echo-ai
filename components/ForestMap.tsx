
import React from 'react';
import { Detection, SoundType } from '../types';

interface ForestMapProps {
  detections: Detection[];
}

const ForestMap: React.FC<ForestMapProps> = ({ detections }) => {
  return (
    <div className="relative w-full h-full bg-[#0a1a0a] rounded-xl border border-emerald-900/30 overflow-hidden shadow-2xl">
      {/* Abstract Forest SVG Background */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <path d="M50 300 Q150 50 250 300" fill="#064e3b" />
        <path d="M150 300 Q250 100 350 300" fill="#065f46" />
        <path d="M0 300 Q100 150 200 300" fill="#047857" />
        <rect width="400" height="300" fill="url(#grid)" />
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="0.5"/>
          </pattern>
        </defs>
      </svg>

      {/* Sensor Nodes (Static) */}
      <div className="absolute inset-0 p-8 grid grid-cols-4 grid-rows-3 gap-12 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center justify-center opacity-40">
            <div className="w-1.5 h-1.5 bg-emerald-500/50 rounded-full mb-1" />
            <span className="text-[8px] font-mono text-emerald-800 tracking-tighter">S-{100 + i}</span>
          </div>
        ))}
      </div>

      {/* Detection Pings */}
      {detections.map((d) => (
        <div
          key={d.id}
          className="absolute transition-all duration-500 ease-out"
          style={{ 
            left: `${d.location.x}%`, 
            top: `${d.location.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="relative">
            <div className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
              d.type === SoundType.CHAINSAW || d.type === SoundType.GUNSHOT ? 'bg-red-500' : 'bg-emerald-400'
            }`} style={{ animationDuration: '2s' }} />
            <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${
              d.type === SoundType.CHAINSAW || d.type === SoundType.GUNSHOT ? 'bg-red-600' : 'bg-emerald-500'
            }`} />
          </div>
        </div>
      ))}

      <div className="absolute bottom-4 left-4 flex space-x-4 text-[10px] text-slate-400 font-mono">
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 rounded-full bg-red-600" />
          <span>Threat</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Biota</span>
        </div>
      </div>
    </div>
  );
};

export default ForestMap;
