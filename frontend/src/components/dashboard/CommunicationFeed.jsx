import { useEffect, useRef } from 'react';
import { MessageSquare, User, Bot, UserCog } from 'lucide-react';

export default function CommunicationFeed({ messages, isPowerFailure }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={`glass rounded-3xl p-6 flex flex-col h-full transition-all duration-1000 border ${isPowerFailure ? 'bg-stone-900 border-stone-800' : 'bg-white border-indigo-50 shadow-sm'}`}>
      <div className="flex justify-between items-center mb-6 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-stone-800">Communication</h3>
            <p className="text-[9px] text-stone-400 uppercase font-black tracking-widest">Real-time Feed</p>
          </div>
        </div>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-1 scroll-smooth">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-stone-300 italic text-xs py-10">
            <p>No active transmissions</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className="flex gap-3 animate-in slide-in-from-bottom-2 fade-in duration-300">
              <div className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center shadow-sm ${msg.sender === 'System' ? 'bg-indigo-600' : msg.sender === 'Guest' ? 'bg-stone-200' : 'bg-green-600'}`}>
                {msg.sender === 'System' && <Bot className="w-3.5 h-3.5 text-white" />}
                {msg.sender === 'Guest' && <User className="w-3.5 h-3.5 text-stone-500" />}
                {msg.sender === 'Staff' && <UserCog className="w-3.5 h-3.5 text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between mb-1">
                  <span className={`text-[10px] font-black uppercase tracking-wider ${msg.sender === 'System' ? 'text-indigo-600' : msg.sender === 'Staff' ? 'text-green-600' : 'text-stone-500'}`}>{msg.sender}</span>
                  <span className="text-[9px] text-stone-400 font-mono font-bold">{msg.time}</span>
                </div>
                <div className={`text-[11px] p-2.5 rounded-2xl rounded-tl-none font-medium leading-relaxed shadow-sm ${msg.sender === 'System' ? 'bg-indigo-50 text-indigo-900' : 'bg-stone-50 text-stone-700'} ${isPowerFailure ? 'bg-stone-800 text-stone-300 border border-stone-700' : ''}`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
