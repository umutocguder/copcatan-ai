# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.

try:
    from fastapi import APIRouter
except ImportError:
    class APIRouter:
        def __init__(self, *args, **kwargs):
            self.routes = []

        def post(self, path, **kwargs):
            def decorator(func):
                self.routes.append((path, func))
                return func
            return decorator

from ..models.schemas import (
    ProfileAnalysisRequest,
    ProfileAnalysisResponse,
    IcebreakerRequest,
    IcebreakerResponse,
    ChatAnalysisRequest,
    ChatAnalysisResponse,
)
from ..services.matchmaker import MatchmakerEngine

router = APIRouter(prefix="/api/v1", tags=["Matchmaker Intelligence"])


@router.post("/analyze/profile", response_model=ProfileAnalysisResponse)
async def analyze_profile(payload: ProfileAnalysisRequest):
    return MatchmakerEngine.evaluate_profile(payload)


@router.post("/generate/icebreaker", response_model=IcebreakerResponse)
async def generate_icebreaker(payload: IcebreakerRequest):
    return MatchmakerEngine.generate_icebreakers(payload)


@router.post("/analyze/chat", response_model=ChatAnalysisResponse)
async def analyze_chat(payload: ChatAnalysisRequest):
    return MatchmakerEngine.analyze_chat(payload)
