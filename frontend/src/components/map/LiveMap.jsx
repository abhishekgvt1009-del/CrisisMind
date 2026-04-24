import { useEffect, useState } from 'react';

export default function LiveMap({ isUserView = false, isPowerFailure = false }) {
  const [grid, setGrid] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Basic polling or websocket connection
    const ws = new WebSocket("ws://localhost:8000/ws/monitor");
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.grid) setGrid(data.grid);
        if (data.users) setUsers(data.users);
      } catch (e) {
        console.error(e);
      }
    };
    return () => ws.close();
  }, []);

  const getCellColor = (val, x, y) => {
    // 0=Safe, 1=Fire, 2=Smoke, 3=Exit
    
    // Check if user is here
    const userHere = users.find(u => u.x === x && u.y === y);
    if (userHere) {
      return isUserView ? 'bg-blue-500 scale-125 z-10 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]' : 'bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]';
    }

    if (val === 1) return 'bg-red-500 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.8)] z-10 scale-110 rounded-sm';
    if (val === 2) return isPowerFailure ? 'bg-stone-600 opacity-80' : 'bg-stone-400 opacity-60';
    if (val === 3) return 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)] z-10';
    
    // Default safe cell
    if (isPowerFailure) {
      return 'bg-stone-900 border-[0.5px] border-stone-800';
    }
    return 'bg-white border-[0.5px] border-stone-100';
  };

  if (grid.length === 0) {
    return <div className="w-full h-full flex items-center justify-center text-stone-400 animate-pulse">Connecting to sensor network...</div>;
  }

  return (
    <div className="w-full h-full p-4 flex items-center justify-center">
      <div 
        className="grid gap-[2px] w-full max-w-full aspect-square"
        style={{ 
          gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${grid.length}, minmax(0, 1fr))`
        }}
      >
        {grid.map((row, y) => 
          row.map((cell, x) => (
            <div 
              key={`${x}-${y}`} 
              className={`w-full h-full rounded-[2px] transition-all duration-700 ease-in-out ${getCellColor(cell, x, y)}`}
            />
          ))
        )}
      </div>
    </div>
  );
}
