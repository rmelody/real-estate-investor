from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.prisma import prisma
from app.database import lifespan

app = FastAPI(title=settings.app_name, version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.routers import properties, analyses, favorites  # noqa

app.include_router(properties.router, prefix="/api/properties", tags=["properties"])
app.include_router(analyses.router, prefix="/api/analyses", tags=["analyses"])
app.include_router(favorites.router, prefix="/api/favorites", tags=["favorites"])


@app.get("/api/health")
async def health():
    return {"status": "ok", "app": settings.app_name}
