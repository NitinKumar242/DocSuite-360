from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import engine, Base
from backend.routers import auth, tools

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="PDF Tool Suite SaaS API",
    description="Corporate-grade PDF tools API",
    version="1.0.0"
)

app.include_router(auth.router)
app.include_router(tools.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "PDF Tool Suite API is running"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
