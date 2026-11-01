# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.

from typing import List
from ..models.schemas import (
    ProfileAnalysisRequest,
    ProfileAnalysisResponse,
    IcebreakerRequest,
    IcebreakerResponse,
    ChatAnalysisRequest,
    ChatAnalysisResponse,
    SupportedPlatform,
)


class MatchmakerEngine:
    @staticmethod
    def evaluate_profile(payload: ProfileAnalysisRequest) -> ProfileAnalysisResponse:
        bio_length = len(payload.bio_text.strip())
        interests_count = len(payload.interests)

        base_score = 65.0
        if 40 <= bio_length <= 250:
            base_score += 15.0
        if interests_count >= 3:
            base_score += 12.0
        vibe_score = min(98.5, max(30.0, base_score))

        strengths = []
        growth_areas = []

        if bio_length > 40:
            strengths.append("Engaging bio length with sufficient context")
        else:
            growth_areas.append("Bio is relatively brief; add memorable hooks or specific hobbies")

        if interests_count > 0:
            strengths.append(f"Identified {interests_count} distinct passions: {', '.join(payload.interests[:3])}")
        else:
            growth_areas.append("Specify tangible interests to provide easy conversation entry points")

        archetypes = {
            SupportedPlatform.TINDER: "High-Energy Adventurer",
            SupportedPlatform.BUMBLE: "Thoughtful Conversationalist",
            SupportedPlatform.INSTAGRAM: "Curated Aesthetic Storyteller",
            SupportedPlatform.WHATSAPP: "Direct & Attentive Communicator",
        }
        archetype = archetypes.get(payload.platform, "Charismatic Explorer")

        openers = [
            f"If your weekend had a highlight reel, what would lead the montage?",
            f"Big question: are you team spontaneous coffee or planned dinner?",
            f"Spotted your interest in {payload.interests[0] if payload.interests else 'your adventures'} — what's the backstory?",
        ]

        return ProfileAnalysisResponse(
            platform=payload.platform,
            vibe_score=round(vibe_score, 1),
            strengths=strengths,
            growth_areas=growth_areas,
            detected_archetype=archetype,
            recommended_openers=openers,
        )

    @staticmethod
    def generate_icebreakers(payload: IcebreakerRequest) -> IcebreakerResponse:
        platform_hooks = {
            SupportedPlatform.BUMBLE: [
                "Your move: two truths and a wildly improbable travel tale?",
                "Not sure what caught my eye first, the smile or the impeccable taste in weekend plans.",
                "Give me the definitive verdict: best spot in town for live music?",
            ],
            SupportedPlatform.TINDER: [
                "I must admit, your bio set a dangerously high standard for our first exchange.",
                "Let's skip the small talk: what's the one passion project you can talk about for hours?",
                "Rate this dilemma: 10/10 itinerary or 10/10 company?",
            ],
            SupportedPlatform.INSTAGRAM: [
                "That frame from your recent story belongs on a travel magazine cover.",
                "Quick aesthetic check: film photography or modern high-res?",
                "That location looked incredible — hidden gem or well-worth the hype?",
            ],
            SupportedPlatform.WHATSAPP: [
                "Hey! Picking up from our chat — ready for that coffee debate?",
                "Random thought that needed an expert opinion: is Sunday brunch overrated or essential?",
                "Hope your day is treating you well! Had to share this quick update.",
            ],
        }

        icebreakers = platform_hooks.get(payload.platform, platform_hooks[SupportedPlatform.TINDER])

        if payload.common_interests:
            focus_interest = payload.common_interests[0]
            icebreakers[0] = f"A fellow {focus_interest} enthusiast! What's the golden rule every beginner breaks?"

        return IcebreakerResponse(
            platform=payload.platform,
            tone=payload.tone,
            icebreakers=icebreakers,
            hook_rationale="Tailored using conversational tension and high response probability triggers.",
        )

    @staticmethod
    def analyze_chat(payload: ChatAnalysisRequest) -> ChatAnalysisResponse:
        msg_count = len(payload.conversation)
        if msg_count == 0:
            return ChatAnalysisResponse(
                platform=payload.platform,
                interest_level=50.0,
                sentiment="Neutral",
                response_pacing="Awaiting Conversation",
                suggested_replies=["Hey! How has your week unfolded so far?"],
                next_step_action="Send an open-ended conversational hook.",
            )

        inbound_messages = [m for m in payload.conversation if m.sender.lower() != "me"]
        inbound_len = sum(len(m.content) for m in inbound_messages)
        avg_len = inbound_len / max(1, len(inbound_messages))

        interest = 55.0
        if avg_len > 40:
            interest += 25.0
        if msg_count > 6:
            interest += 15.0
        interest_level = min(96.0, max(25.0, interest))

        replies = [
            "You have great taste in that. We should definitely compare notes in person.",
            "That actually made me laugh. Drinks this week to settle the score?",
            "Sounds like an eventful week! What's your schedule looking like Thursday?",
        ]

        return ChatAnalysisResponse(
            platform=payload.platform,
            interest_level=round(interest_level, 1),
            sentiment="Warm & Receptive" if interest_level > 70 else "Curious & Guarded",
            response_pacing="Balanced Momentum",
            suggested_replies=replies,
            next_step_action="Propose a casual, low-pressure meetup with a specific date and time.",
        )
