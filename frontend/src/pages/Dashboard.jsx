import { useState, useRef, useEffect } from 'react'
import { ShieldAlert, Users, Radio, Loader2, CheckCircle2, Cpu, LayoutDashboard, MessageSquare, ListTodo, History, BrainCircuit, Menu, X } from 'lucide-react'
import LiveMap from '../components/map/LiveMap'
import AlertPanel from '../components/dashboard/AlertPanel'
import CommunicationFeed from '../components/dashboard/CommunicationFeed'
import StaffCoordination from '../components/dashboard/StaffCoordination'
import EmergencyResponse from '../components/dashboard/EmergencyResponse'
import ActionLog from '../components/dashboard/ActionLog'
import AiDecisionEngine from '../components/dashboard/AiDecisionEngine'

export default function Dashboard() {
  const [activeAction, setActiveAction] = useState(null);
  const [successAction, setSuccessAction] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const [isPowerFailure, setIsPowerFailure] = useState(false);
  const [isDisasterActive, setIsDisasterActive] = useState(false);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [isRecalculating, setIsRecalculating] = useState(false);
  
  const [alerts, setAlerts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [logs, setLogs] = useState([]);
  const [aiDecisions, setAiDecisions] = useState({
    threatLevel: 'Low',
    priorities: [],
    actions: [],
    prediction: 'System monitoring environmental vectors...'
  });
  const [tasks, setTasks] = useState([
    { team: 'Team Alpha', status: 'Standby', mission: 'Patrol Sector 2' },
    { team: 'Team Bravo', status: 'Standby', mission: 'Lobby Security' }
  ]);

  const timeouts = useRef([]);

  const addLog = (type, text) => setLogs(p => [...p, { time: new Date().toLocaleTimeString([], {hour12:false, hour:'2-digit', minute:'2-digit', second:'2-digit'}), type, text }]);
  const addMsg = (sender, text) => setMessages(p => [...p, { time: new Date().toLocaleTimeString([], {hour12:false, hour:'2-digit', minute:'2-digit'}), sender, text }]);
  const addAlert = (type, title, message) => setAlerts(p => [{ type, title, message }, ...p]);

  const clearSimulations = () => {
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    setAlerts([]);
    setMessages([]);
    setLogs([]);
    setIsDisasterActive(false);
    setIsAiAnalyzing(false);
    setIsRecalculating(false);
    setAiDecisions({
      threatLevel: 'Low',
      priorities: [],
      actions: [],
      prediction: 'System monitoring environmental vectors...'
    });
    setTasks([
      { team: 'Team Alpha', status: 'Standby', mission: 'Patrol Sector 2' },
      { team: 'Team Bravo', status: 'Standby', mission: 'Lobby Security' }
    ]);
  };

  const simulateCrisisSequence = () => {
    setIsDisasterActive(true);
    setIsAiAnalyzing(true);
    setIsRecalculating(true);
    
    timeouts.current.push(setTimeout(() => {
      addAlert('critical', 'Fire Detected', 'Thermal anomaly in Sector 5.');
      addLog('SYS', 'Primary smoke detector triggered in Sector 5');
      setAiDecisions(prev => ({
        ...prev,
        threatLevel: 'Medium',
        prediction: 'Potential flashover in Sector 5 within 4 minutes if uncontained.'
      }));
    }, 1000));

    timeouts.current.push(setTimeout(() => {
      setIsAiAnalyzing(false);
      setIsRecalculating(false);
      addLog('AI', 'Threat vector verified. Calculating optimal evacuation routes...');
      addMsg('System', 'All guests in Sector 5, proceed immediately to the North Exit.');
      setAiDecisions(prev => ({
        ...prev,
        threatLevel: 'High',
        priorities: [
          { group: 'Sector 5 Guests', level: 'Alpha' },
          { group: 'Mobility Impaired (Room 512)', level: 'Beta' }
        ],
        actions: [
          'Ventilation Rerouting',
          'Sector 5 Isolation',
          'Sprinkler Activation'
        ]
      }));
    }, 3500));

    timeouts.current.push(setTimeout(() => {
      setIsRecalculating(true);
      addLog('LOCK', 'Overriding access controls: Unlocking North and East Exits');
      setTasks([
        { team: 'Team Alpha', status: 'Active', mission: 'Evacuate Sector 5' },
        { team: 'Team Bravo', status: 'Active', mission: 'Secure North Exit perimeter' }
      ]);
      addMsg('Staff', 'Team Alpha copy. We are en route to Sector 5.');
      setAiDecisions(prev => ({
        ...prev,
        actions: [...prev.actions, 'Smart Lock Override', 'Elevator Grounding']
      }));
    }, 6000));

    timeouts.current.push(setTimeout(() => {
      setIsRecalculating(false);
      addAlert('info', 'Fire Dept Notified', 'Automated API dispatch confirmed.');
      addLog('SYS', 'Emergency payload 200 OK. Responders dispatched.');
      setAiDecisions(prev => ({
        ...prev,
        prediction: 'Smoke density increasing in Sector 5. Secondary risk: Structural integrity of Floor 5 East.'
      }));
    }, 8500));

    timeouts.current.push(setTimeout(() => {
      setIsRecalculating(true);
      addMsg('Guest', 'Help, hallway 5B is filling with smoke!');
      addLog('AI', 'Path obstructed. Rerouting 12 guests via West Stairwell.');
      addMsg('System', 'Guests in 5B: Turn around. Follow the blue illuminated path.');
      setTimeout(() => setIsRecalculating(false), 1500);
    }, 11000));
  };

  const handleAction = async (actionId, apiCall, sequenceFn = null) => {
    if (activeAction) return; 
    setActiveAction(actionId);
    setSuccessAction(null);
    
    try {
      await apiCall();
      setSuccessAction(actionId);
      if (sequenceFn) sequenceFn();
      setTimeout(() => setSuccessAction(null), 2000);
    } catch (e) {
      console.error(e);
      alert('Action failed. Is the backend running?');
    } finally {
      setActiveAction(null);
    }
  };

  const triggerFire = () => handleAction('fire', () => fetch('http://localhost:8000/api/simulate/fire?x=5&y=5', { method: 'POST' }), simulateCrisisSequence);
  
  const triggerPower = () => handleAction('power', async () => {
    await new Promise(r => setTimeout(r, 600));
    setIsPowerFailure(true);
    addAlert('critical', 'Power Grid Failure', 'Main line disconnected.');
    addLog('SYS', 'Switching to failover generators. Activating Mesh Network.');
    addMsg('System', 'Internet connectivity lost. Mesh protocol active.');
  });

  const resetSim = () => handleAction('reset', async () => {
    await fetch('http://localhost:8000/api/simulate/reset', { method: 'POST' });
    setIsPowerFailure(false);
    clearSimulations();
  });

  const ButtonContent = ({ id, defaultText, activeText, successText }) => {
    if (activeAction === id) return <><Loader2 className="w-5 h-5 animate-spin inline mr-2" />{activeText}</>;
    if (successAction === id) return <><CheckCircle2 className="w-5 h-5 inline mr-2" />{successText}</>;
    return defaultText;
  };

  return (
    <div className="py-6 flex flex-col gap-6 max-w-7xl mx-auto px-4 md:px-8">
      {/* Responsive Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className={`text-2xl md:text-3xl font-bold tracking-tight mb-1 transition-colors duration-1000 ${isPowerFailure ? 'text-stone-300' : 'text-stone-800'}`}>
            CrisisMind Hub
          </h1>
          <p className="text-sm text-stone-500 font-medium">Real-Time Autonomous Disaster Management</p>
        </div>
        
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <div className={`flex-1 md:flex-none glass px-4 py-2 rounded-xl flex items-center gap-3 ${isPowerFailure ? 'bg-stone-900 border-stone-800' : 'bg-white shadow-sm'}`}>
            <Radio className={`w-4 h-4 ${isPowerFailure ? 'text-green-500' : 'text-green-600'}`} />
            <div className="text-left">
              <p className="text-[10px] text-stone-400 uppercase font-black">Network</p>
              <p className={`text-sm font-bold ${isPowerFailure ? 'text-green-400' : 'text-stone-800'}`}>{isPowerFailure ? 'Mesh Active' : 'Online'}</p>
            </div>
          </div>
          <button 
            onClick={resetSim} 
            className="flex-1 md:flex-none px-6 py-2 bg-stone-900 text-white rounded-xl font-bold text-sm hover:bg-stone-800 transition-all active:scale-95 shadow-lg shadow-stone-200"
          >
            <ButtonContent id="reset" defaultText="Reset System" activeText="Resetting..." successText="System Normal" />
          </button>
        </div>
      </div>

      {/* Primary 3-Column Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Alerts & AI Analysis (Priority 1) */}
        <div className="flex flex-col gap-6 lg:col-span-1 h-full">
          <div className="h-[250px]">
            <AlertPanel alerts={alerts} isPowerFailure={isPowerFailure} />
          </div>
          <div className="flex-1 min-h-[400px]">
            <AiDecisionEngine decisions={aiDecisions} isPowerFailure={isPowerFailure} isRecalculating={isRecalculating} />
          </div>
        </div>

        {/* Center Column: Live Map (Priority 2 - FOCAL POINT) */}
        <div className="flex flex-col gap-6 md:col-span-2 lg:col-span-1 lg:order-none order-first">
          <div className={`h-[500px] lg:h-[700px] glass rounded-[32px] p-2 relative transition-all duration-1000 ${isPowerFailure ? 'bg-stone-900 border-stone-800' : 'bg-white shadow-xl'}`}>
            {isAiAnalyzing && (
              <div className="absolute inset-0 z-20 bg-stone-900/60 backdrop-blur-md rounded-[32px] flex flex-col items-center justify-center text-white p-6">
                <Cpu className="w-12 h-12 text-indigo-400 animate-spin mb-4" />
                <h3 className="text-xl font-bold uppercase tracking-widest">AI Calculating Paths</h3>
              </div>
            )}
            <div className="absolute top-4 left-4 z-10 bg-white/90 px-3 py-1.5 rounded-full shadow-sm border border-stone-100 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-black text-stone-800 uppercase tracking-tighter">Live Surveillance Feed</span>
            </div>
            <div className="w-full h-full rounded-[28px] overflow-hidden border border-stone-100 bg-stone-50">
              <LiveMap isPowerFailure={isPowerFailure} />
            </div>
          </div>
          {/* Action Log below map for desktop center column feel */}
          <div className="h-48 hidden lg:block">
            <ActionLog logs={logs} isPowerFailure={isPowerFailure} />
          </div>
        </div>

        {/* Right Column: Communication & Controls (Priority 3) */}
        <div className="flex flex-col gap-6 lg:col-span-1">
          <div className="h-[400px]">
            <CommunicationFeed messages={messages} isPowerFailure={isPowerFailure} />
          </div>
          
          <div className={`glass rounded-2xl p-6 ${isPowerFailure ? 'bg-stone-900 border-stone-800' : 'bg-white shadow-sm border border-stone-100'}`}>
            <h3 className="text-xs font-black text-stone-400 uppercase tracking-widest mb-4">Simulation Controls</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={triggerFire} 
                disabled={activeAction !== null || isDisasterActive}
                className="py-3 px-4 bg-red-50 text-red-600 rounded-xl font-bold text-xs border border-red-100 hover:bg-red-100 transition-all active:scale-95 disabled:opacity-50"
              >
                <ButtonContent id="fire" defaultText="Simulate Fire" activeText="Igniting..." successText="Active" />
              </button>
              <button 
                onClick={triggerPower} 
                disabled={activeAction !== null || isPowerFailure}
                className="py-3 px-4 bg-stone-50 text-stone-600 rounded-xl font-bold text-xs border border-stone-200 hover:bg-stone-100 transition-all active:scale-95 disabled:opacity-50"
              >
                <ButtonContent id="power" defaultText="Power Failure" activeText="Disabling..." successText="Offline" />
              </button>
            </div>
          </div>

          <EmergencyResponse isPowerFailure={isPowerFailure} isDisasterActive={isDisasterActive} />
          
          {/* Mobile/Tablet specific log/coord if hidden on desktop */}
          <div className="lg:hidden">
             <ActionLog logs={logs} isPowerFailure={isPowerFailure} />
          </div>
        </div>

      </div>
    </div>
  )
}
