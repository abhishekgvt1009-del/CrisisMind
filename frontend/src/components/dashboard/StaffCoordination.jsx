import { Users, Crosshair } from 'lucide-react';

export default function StaffCoordination({ tasks, isPowerFailure }) {
  return (
    <div className={`glass rounded-3xl p-6 flex flex-col h-full transition-all duration-1000 ${isPowerFailure ? 'bg-stone-900 border-stone-800 text-stone-300' : ''}`}>
      <div className="flex items-center gap-3 mb-4 border-b border-stone-200/50 pb-4">
        <Users className="w-5 h-5 text-amber-500" />
        <h3 className="font-bold text-lg">Staffing</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {tasks.map((task, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border shadow-sm transition-all animate-in slide-in-from-right-4 duration-500 delay-${idx * 100} ${task.status === 'Active' ? 'bg-white border-amber-200' : 'bg-stone-50 border-stone-100'} ${isPowerFailure ? 'bg-stone-800 border-stone-700' : ''}`}>
            <div className="flex justify-between items-center mb-3">
              <span className={`font-black text-xs uppercase tracking-wider ${isPowerFailure ? 'text-stone-300' : 'text-stone-800'}`}>{task.team}</span>
              <span className={`text-[10px] px-2 py-1 rounded-full font-black uppercase tracking-tighter ${task.status === 'Active' ? 'bg-amber-100 text-amber-700' : 'bg-stone-200 text-stone-600'} ${isPowerFailure && task.status==='Active' ? 'bg-amber-900/40 text-amber-400' : ''}`}>
                {task.status}
              </span>
            </div>
            <div className="flex items-start gap-3 text-xs leading-relaxed text-stone-500">
              <div className="w-6 h-6 rounded-lg bg-stone-100 flex items-center justify-center shrink-0">
                <Crosshair className="w-3.5 h-3.5" />
              </div>
              <span className={isPowerFailure ? 'text-stone-400' : ''}>{task.mission}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
