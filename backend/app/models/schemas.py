# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.

from enum import Enum
from typing import List, Optional, Dict, Any

try:
    from pydantic import BaseModel, Field
except ImportError:
    class BaseModel:
        def __init__(self, **kwargs):
            for k, v in kwargs.items():
                setattr(self, k, v)

        def dict(self) -> Dict[str, Any]:
            return {
                k: v for k, v in self.__dict__.items() if not k.startswith("_")
            }

    def Field(default=..., **kwargs):
        return default


class SupportedPlatform(str, Enum):
    TINDER = "tinder"
    BUMBLE = "bumble"
    WHATSAPP = "whatsapp"
    INSTAGRAM = "instagram"


class ProfileAnalysisRequest(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        bio_text: str,
        interests: Optional[List[str]] = None,
        age: Optional[int] = None,
        target_vibe: Optional[str] = "authentic",
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.bio_text = bio_text
        self.interests = interests or []
        self.age = age
        self.target_vibe = target_vibe


class ProfileAnalysisResponse(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        vibe_score: float,
        strengths: List[str],
        growth_areas: List[str],
        detected_archetype: str,
        recommended_openers: List[str],
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.vibe_score = vibe_score
        self.strengths = strengths
        self.growth_areas = growth_areas
        self.detected_archetype = detected_archetype
        self.recommended_openers = recommended_openers


class IcebreakerRequest(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        match_bio: str,
        common_interests: Optional[List[str]] = None,
        tone: str = "witty",
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.match_bio = match_bio
        self.common_interests = common_interests or []
        self.tone = tone


class IcebreakerResponse(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        tone: str,
        icebreakers: List[str],
        hook_rationale: str,
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.tone = tone
        self.icebreakers = icebreakers
        self.hook_rationale = hook_rationale


class ChatMessage(BaseModel):
    def __init__(
        self,
        sender: str,
        content: str,
        timestamp: Optional[str] = None,
        **kwargs
    ):
        super().__init__(**kwargs)
        self.sender = sender
        self.content = content
        self.timestamp = timestamp


class ChatAnalysisRequest(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        conversation: List[ChatMessage],
        user_goal: Optional[str] = "escalate_to_date",
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.conversation = conversation
        self.user_goal = user_goal


class ChatAnalysisResponse(BaseModel):
    def __init__(
        self,
        platform: SupportedPlatform,
        interest_level: float,
        sentiment: str,
        response_pacing: str,
        suggested_replies: List[str],
        next_step_action: str,
        **kwargs
    ):
        super().__init__(**kwargs)
        self.platform = platform
        self.interest_level = interest_level
        self.sentiment = sentiment
        self.response_pacing = response_pacing
        self.suggested_replies = suggested_replies
        self.next_step_action = next_step_action
