from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import execute_query, test_connection
import json

app = FastAPI(title="Scalper AI Backend", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure this properly for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Scalper AI Backend API"}

@app.get("/health")
async def health_check():
    """Check if the database connection is working"""
    if test_connection():
        return {"status": "healthy", "database": "connected"}
    else:
        raise HTTPException(status_code=500, detail="Database connection failed")

@app.get("/games")
async def get_games():
    """Get all games from the database"""
    try:
        query = "SELECT * FROM games ORDER BY created_at DESC"
        results = execute_query(query)
        
        if results is None:
            raise HTTPException(status_code=500, detail="Database query failed")
        
        # Convert results to JSON serializable format
        games = []
        for row in results:
            game = dict(row)
            # Convert datetime objects to strings
            if 'created_at' in game and game['created_at']:
                game['created_at'] = game['created_at'].isoformat()
            if 'updated_at' in game and game['updated_at']:
                game['updated_at'] = game['updated_at'].isoformat()
            games.append(game)
        
        return {"games": games}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching games: {str(e)}")

@app.get("/games/{game_id}")
async def get_game(game_id: int):
    """Get a specific game by ID"""
    try:
        query = "SELECT * FROM games WHERE id = %s"
        results = execute_query(query, (game_id,))
        
        if results is None:
            raise HTTPException(status_code=500, detail="Database query failed")
        
        if not results:
            raise HTTPException(status_code=404, detail="Game not found")
        
        game = dict(results[0])
        # Convert datetime objects to strings
        if 'created_at' in game and game['created_at']:
            game['created_at'] = game['created_at'].isoformat()
        if 'updated_at' in game and game['updated_at']:
            game['updated_at'] = game['updated_at'].isoformat()
        
        return game
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching game: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000) 