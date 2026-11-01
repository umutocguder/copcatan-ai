// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan.model

enum class SupportedPlatform(val displayName: String) {
    TINDER("Tinder"),
    BUMBLE("Bumble"),
    WHATSAPP("WhatsApp"),
    INSTAGRAM("Instagram")
}

data class ProfileAnalysisRequest(
    val platform: SupportedPlatform,
    val bioText: String,
    val interests: List<String> = emptyList(),
    val targetVibe: String = "authentic"
)

data class ProfileAnalysisResponse(
    val platform: SupportedPlatform,
    val vibeScore: Double,
    val strengths: List<String>,
    val growthAreas: List<String>,
    val detectedArchetype: String,
    val recommendedOpeners: List<String>
)

data class IcebreakerRequest(
    val platform: SupportedPlatform,
    val matchBio: String,
    val commonInterests: List<String> = emptyList(),
    val tone: String = "witty"
)

data class IcebreakerResponse(
    val platform: SupportedPlatform,
    val tone: String,
    val icebreakers: List<String>,
    val hookRationale: String
)

data class ChatMessage(
    val sender: String,
    val content: String,
    val timestamp: String? = null
)

data class ChatAnalysisRequest(
    val platform: SupportedPlatform,
    val conversation: List<ChatMessage>
)

data class ChatAnalysisResponse(
    val platform: SupportedPlatform,
    val interestLevel: Double,
    val sentiment: String,
    val responsePacing: String,
    val suggestedReplies: List<String>,
    val nextStepAction: String
)
