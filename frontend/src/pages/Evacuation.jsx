import { AlertTriangle, ArrowUp } from 'lucide-react'
import LiveMap from '../components/map/LiveMap'

export default function Evacuation() {
  return (
    <div className="pt-8 max-w-md mx-auto">
      <div className="bg-red-600 text-white rounded-3xl p-8 shadow-2xl mb-6 shadow-red-500/20">
        <div className="flex items-center gap-4 mb-4">
          <AlertTriangle className="w-8 h-8 animate-pulse" />
          <h2 className="text-2xl font-bold tracking-tight">EVACUATE NOW</h2>
        </div>
        <p className="text-red-100 text-lg mb-6">Fire detected on your floor. Follow the green path immediately.</p>
        
        <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-100 font-medium">Distance to Exit</span>
            <span className="font-bold text-xl">45m</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-red-100 font-medium">Estimated Time</span>
            <span className="font-bold text-xl">42s</span>
          </div>
        </div>
      </div>

      <div className="glass rounded-3xl p-6">
        <h3 className="font-bold text-lg mb-4 text-center">Your Personal Route</h3>
        <div className="w-full aspect-square bg-stone-50 rounded-2xl overflow-hidden border border-stone-100 relative">
          <LiveMap isUserView={true} />
        </div>
        
        <div className="mt-6 flex items-center justify-center gap-2 text-stone-500 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Connected via Offline Mesh Network
        </div>
      </div>
    </div>
  )
}
