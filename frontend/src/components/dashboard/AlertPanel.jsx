import { BellRing, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function AlertPanel({ alerts, isPowerFailure }) {
  return (
    <div className={`glass rounded-3xl p-6 flex flex-col h-full transition-all duration-1000 border ${isPowerFailure ? 'bg-stone-900 border-stone-800 text-stone-300' : 'bg-white border-red-50 shadow-sm'}`}>
      <div className="flex items-center justify-between mb-6 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${alerts.some(a => a.type==='critical') ? 'bg-red-600 animate-pulse' : 'bg-stone-100'}`}>
            <BellRing className={`w-4 h-4 ${alerts.some(a => a.type==='critical') ? 'text-white' : 'text-stone-400'}`} />
          </div>
          <div>
            <h3 className="font-bold text-sm text-stone-800">Critical Alerts</h3>
            <p className="text-[9px] text-stone-400 uppercase font-black tracking-widest">Active Threats</p>
          </div>
        </div>
        {alerts.length > 0 && <span className="bg-red-100 text-red-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">{alerts.length} New</span>}
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-stone-300 opacity-80 text-[10px] italic py-10">
            <p>Scanning sectors... All clear.</p>
          </div>
        ) : (
          alerts.map((alert, idx) => (
            <div key={idx} className={`p-3.5 rounded-2xl flex items-start gap-4 border shadow-sm animate-in zoom-in-95 duration-300 ${alert.type === 'critical' ? 'bg-red-50/50 border-red-100' : 'bg-green-50/50 border-green-100'}`}>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${alert.type === 'critical' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                {alert.type === 'critical' ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <p className={`font-black text-xs uppercase tracking-tight ${alert.type === 'critical' ? 'text-red-900' : 'text-green-900'}`}>{alert.title}</p>
                <p className={`text-[10px] mt-0.5 font-bold leading-relaxed ${alert.type === 'critical' ? 'text-red-700/80' : 'text-green-700/80'}`}>{alert.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
