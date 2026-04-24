import asyncio
import random
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 0=Safe, 1=Fire, 2=Smoke, 3=Exit
GRID_SIZE = 15
grid_state = [[0 for _ in range(GRID_SIZE)] for _ in range(GRID_SIZE)]

# Set some exits
grid_state[0][GRID_SIZE // 2] = 3
grid_state[GRID_SIZE - 1][GRID_SIZE // 2] = 3

# Simulated users
users = [
    {"id": 1, "x": 2, "y": 2, "status": "safe", "route": []},
    {"id": 2, "x": 12, "y": 10, "status": "safe", "route": []},
]

active_connections = []

def run_simulation_tick():
    global grid_state
    # Simple fire spread logic
    new_grid = [row[:] for row in grid_state]
    for y in range(GRID_SIZE):
        for x in range(GRID_SIZE):
            if grid_state[y][x] == 1: # Fire
                # Spread fire occasionally
                if random.random() < 0.1:
                    neighbors = [(x+1,y), (x-1,y), (x,y+1), (x,y-1)]
                    for nx, ny in neighbors:
                        if 0 <= nx < GRID_SIZE and 0 <= ny < GRID_SIZE and grid_state[ny][nx] == 0:
                            new_grid[ny][nx] = 1
                # Generate smoke around fire
                if random.random() < 0.3:
                    neighbors = [(x+1,y), (x-1,y), (x,y+1), (x,y-1)]
                    for nx, ny in neighbors:
                        if 0 <= nx < GRID_SIZE and 0 <= ny < GRID_SIZE and grid_state[ny][nx] == 0:
                            new_grid[ny][nx] = 2
    grid_state = new_grid

@app.websocket("/ws/monitor")
async def monitor_endpoint(websocket: WebSocket):
    await websocket.accept()
    active_connections.append(websocket)
    try:
        while True:
            # We don't necessarily need to receive anything, but we can ping/pong
            await websocket.receive_text()
    except WebSocketDisconnect:
        active_connections.remove(websocket)

async def simulation_loop():
    while True:
        run_simulation_tick()
        # Broadcast state
        for conn in active_connections:
            try:
                await conn.send_json({
                    "grid": grid_state,
                    "users": users
                })
            except:
                pass
        await asyncio.sleep(1)

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(simulation_loop())

@app.post("/api/simulate/fire")
async def trigger_fire(x: int, y: int):
    if 0 <= x < GRID_SIZE and 0 <= y < GRID_SIZE:
        grid_state[y][x] = 1
        return {"status": "success", "x": x, "y": y}
    return {"status": "error", "message": "Out of bounds"}

@app.post("/api/simulate/reset")
async def reset_simulation():
    global grid_state
    grid_state = [[0 for _ in range(GRID_SIZE)] for _ in range(GRID_SIZE)]
    grid_state[0][GRID_SIZE // 2] = 3
    grid_state[GRID_SIZE - 1][GRID_SIZE // 2] = 3
    return {"status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
