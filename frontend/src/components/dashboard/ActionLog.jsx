import { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

export default function ActionLog({ logs, isPowerFailure }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className={`glass rounded-3xl p-6 flex flex-col h-full transition-all duration-1000 ${isPowerFailure ? 'bg-stone-900 border-stone-800' : 'bg-stone-50 border-stone-200'} border`}>
      <div className="flex items-center gap-3 mb-4 border-b border-stone-300 pb-4">
        <Terminal className="w-5 h-5 text-stone-700" />
        <h3 className="font-black text-xs uppercase tracking-widest text-stone-800">Automated System Actions</h3>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2 font-mono text-[10px] scroll-smooth">
        {logs.length === 0 ? (
          <p className="text-stone-400 font-medium">Monitoring system calls...</p>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className="flex gap-2 animate-in fade-in slide-in-from-left-2 duration-300">
              <span className="text-stone-500 font-bold shrink-0">[{log.time}]</span>
              <span className={`font-black shrink-0 ${log.type === 'AI' ? 'text-indigo-600' : log.type === 'LOCK' ? 'text-amber-600' : 'text-green-600'}`}>{log.type}</span>
              <span className="text-stone-700 font-bold leading-relaxed">{log.text}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
