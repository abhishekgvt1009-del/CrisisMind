import { Cpu, ShieldCheck, Zap, TrendingUp, Users } from 'lucide-react';

export default function AiDecisionEngine({ decisions, isPowerFailure, isRecalculating }) {
  if (!decisions) return null;

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-amber-600';
      case 'low': return 'text-green-600';
      default: return 'text-stone-600';
    }
  };

  return (
    <div className={`glass rounded-3xl p-6 flex flex-col h-full transition-all duration-1000 relative overflow-hidden border ${isPowerFailure ? 'bg-stone-900 border-stone-800 text-stone-300' : 'bg-white border-indigo-100 shadow-sm'}`}>
      {/* Recalculating Overlay */}
      {isRecalculating && (
        <div className="absolute inset-0 z-20 bg-indigo-900/5 backdrop-blur-[2px] flex items-center justify-center">
          <div className="bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-indigo-100">
            <Cpu className="w-3 h-3 text-indigo-600 animate-spin" />
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Recalculating...</span>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md">
            <Cpu className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-stone-800 leading-tight">AI Decision Engine</h3>
            <p className="text-[9px] text-stone-400 uppercase font-black tracking-widest">Analysis Module</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[9px] font-black text-stone-400 uppercase tracking-tighter">Threat</span>
          <span className={`text-xs font-black uppercase tracking-widest ${getRiskColor(decisions.threatLevel || 'Low')}`}>
            {decisions.threatLevel || 'Normal'}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {/* Priority Section */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-3.5 h-3.5 text-indigo-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Rescue Priorities</span>
          </div>
          <div className="space-y-1.5">
            {decisions.priorities?.map((p, i) => (
              <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-[11px] font-bold text-stone-700">{p.group}</span>
                <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-red-100 text-red-600 uppercase tracking-tighter">Priority {p.level}</span>
              </div>
            ))}
            {decisions.priorities?.length === 0 && <p className="text-[10px] text-stone-400 italic">No high-risk subjects identified.</p>}
          </div>
        </div>

        {/* Decisions Taken */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Active Measures</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {decisions.actions?.map((a, i) => (
              <div key={i} className="p-2 px-3 rounded-xl bg-green-50/50 border border-green-100 flex items-center gap-2">
                <Zap className="w-3 h-3 text-green-600" />
                <span className="text-[10px] font-bold text-green-800 uppercase tracking-tight">{a}</span>
              </div>
            ))}
            {decisions.actions?.length === 0 && <p className="text-[10px] text-stone-400 italic">System monitoring...</p>}
          </div>
        </div>

        {/* Prediction */}
        <div className="pt-4 border-t border-stone-50 mt-auto">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Predictions</span>
          </div>
          <p className="text-[11px] text-stone-600 font-medium italic leading-relaxed">
            {decisions.prediction || "Awaiting sensor data..."}
          </p>
        </div>
      </div>
    </div>
  );
}
