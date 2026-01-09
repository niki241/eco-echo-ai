
import React from 'react';
import { AlertTriangle, Bird, Zap, Wind, Clock } from 'lucide-react';
import { Detection, SoundType } from '../types';

interface ThreatFeedProps {
  detections: Detection[];
}

const ThreatFeed: React.FC<ThreatFeedProps> = ({ detections }) => {
  const getIcon = (type: SoundType) => {
    switch (type) {
      case SoundType.CHAINSAW: return <AlertTriangle className="text-red-500" size={18} />;
      case SoundType.GUNSHOT: return <Zap className="text-orange-500" size={18} />;
      case SoundType.BIRD_CALL: return <Bird className="text-emerald-400" size={18} />;
      case SoundType.WIND:
      case SoundType.RAIN: return <Wind className="text-slate-400" size={18} />;
      default: return <Clock className="text-slate-500" size={18} />;
    }
  };

  const getStatusColor = (type: SoundType) => {
    if (type === SoundType.CHAINSAW || type === SoundType.GUNSHOT) return 'border-red-500/30 bg-red-500/5';
    if (type === SoundType.BIRD_CALL) return 'border-emerald-500/30 bg-emerald-500/5';
    return 'border-slate-700 bg-slate-800/20';
  };

  return (
    <div className="flex flex-col h-full space-y-4 overflow-hidden">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-500">Live Threat Feed</h2>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
          {detections.length} ACTIVE
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {detections.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-600 border border-dashed border-slate-800 rounded-lg">
            <span className="text-xs">Listening for signals...</span>
          </div>
        ) : (
          detections.map((detection) => (
            <div 
              key={detection.id} 
              className={`p-3 rounded-lg border transition-all hover:bg-slate-800/40 ${getStatusColor(detection.type)}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getIcon(detection.type)}
                  <span className="text-xs font-bold text-slate-200">{detection.type}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {detection.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="w-full bg-slate-800 rounded-full h-1 mr-2">
                  <div 
                    className={`h-1 rounded-full ${detection.confidence > 0.8 ? 'bg-emerald-500' : 'bg-orange-500'}`} 
                    style={{ width: `${detection.confidence * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                  {(detection.confidence * 100).toFixed(0)}% CONF
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ThreatFeed;
