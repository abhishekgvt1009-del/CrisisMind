import { Siren, Clock, Navigation2 } from 'lucide-react';

export default function EmergencyResponse({ isPowerFailure, isDisasterActive }) {
  if (!isDisasterActive) {
    return (
      <div className={`glass rounded-2xl p-6 transition-all duration-1000 ${isPowerFailure ? 'bg-stone-900 border-stone-800 text-stone-300' : ''}`}>
        <div className="flex items-center gap-3 mb-2">
          <Siren className="w-5 h-5 text-stone-400" />
          <h3 className="font-bold text-lg">Emergency Response</h3>
        </div>
        <p className="text-sm text-stone-400">On Standby</p>
      </div>
    );
  }

  return (
    <div className={`glass rounded-2xl p-6 transition-all duration-1000 ${isPowerFailure ? 'bg-stone-900 border-stone-800 text-stone-300' : ''} border-red-200 bg-red-50/20`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Siren className="w-5 h-5 text-red-500 animate-bounce" />
          <h3 className="font-bold text-lg">Emergency Response</h3>
        </div>
        <span className="text-xs bg-red-100 text-red-700 font-bold px-2 py-1 rounded">Dispatched</span>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-stone-500" />
            <span>ETA</span>
          </div>
          <span className="font-mono font-bold text-lg text-red-600">4m 12s</span>
        </div>
        
        <div className="flex justify-between items-center text-sm border-t border-stone-200/50 pt-3">
          <div className="flex items-center gap-2">
            <Navigation2 className="w-4 h-4 text-stone-500" />
            <span>Units</span>
          </div>
          <span className="font-medium text-stone-700">Engine 4, Ladder 12</span>
        </div>
      </div>
    </div>
  );
}
