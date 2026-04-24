import { useState, useEffect } from 'react'
import { Activity } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Evacuation from './pages/Evacuation'
import SplashScreen from './components/layout/SplashScreen'

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2] relative flex flex-col transition-opacity duration-1000">
      {/* Background gradients */}
      <div className="fixed top-0 left-0 w-full h-[600px] bg-gradient-to-br from-amber-100/40 via-orange-100/30 to-rose-100/20 pointer-events-none rounded-b-[40px] z-0"></div>

      <header className="sticky top-0 w-full px-4 md:px-8 py-4 flex items-center justify-between z-50 max-w-7xl mx-auto relative pointer-events-auto bg-[#f7f5f2]/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Activity className="w-6 h-6 text-stone-900" />
          <span className="font-bold text-xl tracking-tight hidden sm:inline">CrisisMind</span>
        </div>
        
        <nav className="flex gap-2 sm:gap-6 text-sm font-medium text-stone-500">
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={`hover:text-stone-900 transition-colors p-2 rounded-lg ${currentView === 'dashboard' ? 'text-stone-900 bg-white shadow-sm' : ''}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setCurrentView('evacuate')} 
            className={`hover:text-stone-900 transition-colors p-2 rounded-lg ${currentView === 'evacuate' ? 'text-stone-900 bg-white shadow-sm' : ''}`}
          >
            Evacuate
          </button>
        </nav>
        
        <div>
          <button className="px-3 sm:px-4 py-2 border border-stone-200 rounded-full text-xs sm:text-sm font-medium hover:bg-white transition-all active:scale-95 shadow-sm">
            Status
          </button>
        </div>
      </header>

      {/* Main Content Area - Ensure overflow is handled correctly for scrolling */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pb-12 z-10 relative">
        {currentView === 'dashboard' ? <Dashboard /> : <Evacuation />}
      </main>
    </div>
  )
}

export default App
