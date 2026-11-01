# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.

try:
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware
    FASTAPI_AVAILABLE = True
except ImportError:
    FASTAPI_AVAILABLE = False
    class FastAPI:
        def __init__(self, *args, **kwargs):
            self.routes = []
        def add_middleware(self, *args, **kwargs):
            pass
        def include_router(self, router):
            pass
        def get(self, path):
            def decorator(f):
                return f
            return decorator

from .api.endpoints import router as api_router

app = FastAPI(
    title="Copcatan AI Intelligence Hub",
    description="Multi-platform matchmaking and messaging intelligence API.",
    version="1.0.0",
)

if FASTAPI_AVAILABLE:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

app.include_router(api_router)


@app.get("/health")
async def health_check():
    return {
        "status": "online",
        "service": "copcatan-ai-backend",
        "version": "1.0.0",
        "platforms": ["tinder", "bumble", "whatsapp", "instagram"],
    }
