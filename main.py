import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv

from backend.models import SearchRequest, SearchResponse
from backend.search_service import execute_search

# Load environment variables
load_dotenv()

app = FastAPI(title="Web Integrity Intelligence System")

# Configure CORS in case frontend is run separately
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/search", response_model=SearchResponse)
def perform_search(request: SearchRequest):
    try:
        results = execute_search(request.query)
        return SearchResponse(results=results)
    except Exception as e:
        print(f"Error during search: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# Mount entire unified frontend directory
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
