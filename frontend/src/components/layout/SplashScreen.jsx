import { useState, useEffect } from 'react'
import { Activity, ShieldAlert, Cpu, Globe } from 'lucide-react'

export default function SplashScreen({ onFinish }) {
  const [step, setStep] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing System...');

  const steps = [
    { text: 'Establishing Secure Uplink...', icon: Globe },
    { text: 'Connecting Sensor Nodes...', icon: Activity },
    { text: 'Activating AI Coordination Engine...', icon: Cpu },
    { text: 'System Online. Welcome back.', icon: ShieldAlert },
  ];

  useEffect(() => {
    if (step < steps.length) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
        setLoadingText(steps[step].text);
      }, 1200);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onFinish();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="fixed inset-0 bg-[#f7f5f2] z-[100] flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-700">
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-amber-100/40 via-orange-100/30 to-rose-100/20 pointer-events-none rounded-b-[40px]"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center mb-8 animate-bounce">
          <Activity className="w-12 h-12 text-stone-900" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-tight text-stone-900 mb-2">CrisisMind</h1>
        <p className="text-stone-500 font-medium mb-12 uppercase tracking-widest text-xs">Autonomous Crisis Intelligence</p>
        
        <div className="w-64 h-1.5 bg-stone-200 rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-stone-900 transition-all duration-1000 ease-out"
            style={{ width: `${(step / steps.length) * 100}%` }}
          />
        </div>
        
        <div className="flex items-center gap-3 text-stone-800 font-medium h-6">
          {(() => {
            const CurrentIcon = steps[Math.min(step, steps.length - 1)].icon;
            return CurrentIcon ? <CurrentIcon className="w-5 h-5 animate-pulse" /> : null;
          })()}
          <span>{loadingText}</span>
        </div>
      </div>
    </div>
  );
}
