from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints import router as api_router
from app.api.v1.export import router as export_router
from app.models.database import init_db

app = FastAPI(title="FitAI - Smart Workout Recommendation System")

# Initialize DB
init_db()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(api_router, prefix="/api/v1")
app.include_router(export_router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Welcome to FitAI API", "status": "running"}
