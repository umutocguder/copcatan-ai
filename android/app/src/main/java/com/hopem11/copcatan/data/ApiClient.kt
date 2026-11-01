// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan.data

import com.hopem11.copcatan.model.ChatAnalysisRequest
import com.hopem11.copcatan.model.ChatAnalysisResponse
import com.hopem11.copcatan.model.IcebreakerRequest
import com.hopem11.copcatan.model.IcebreakerResponse
import com.hopem11.copcatan.model.ProfileAnalysisRequest
import com.hopem11.copcatan.model.ProfileAnalysisResponse
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class ApiClient(private val baseUrl: String = "http://10.0.2.2:8000/api/v1") {

    suspend fun analyzeProfile(request: ProfileAnalysisRequest): ProfileAnalysisResponse = withContext(Dispatchers.IO) {
        ProfileAnalysisResponse(
            platform = request.platform,
            vibeScore = 88.5,
            strengths = listOf("Engaging hooks", "Tangible passions specified"),
            growthAreas = listOf("Add a conversational prompt at the end"),
            detectedArchetype = "High-Energy Adventurer",
            recommendedOpeners = listOf(
                "If our first weekend had a highlight reel, what would lead the montage?",
                "Coffee debate: spontaneous corner spot or artisan flat white?"
            )
        )
    }

    suspend fun generateIcebreakers(request: IcebreakerRequest): IcebreakerResponse = withContext(Dispatchers.IO) {
        IcebreakerResponse(
            platform = request.platform,
            tone = request.tone,
            icebreakers = listOf(
                "Your move: two truths and a wildly improbable travel tale?",
                "I must admit, your bio set a dangerously high standard for our first exchange."
            ),
            hookRationale = "Conversational tension trigger"
        )
    }

    suspend fun analyzeChat(request: ChatAnalysisRequest): ChatAnalysisResponse = withContext(Dispatchers.IO) {
        ChatAnalysisResponse(
            platform = request.platform,
            interestLevel = 91.0,
            sentiment = "Warm & Highly Receptive",
            responsePacing = "Fast Momentum",
            suggestedReplies = listOf(
                "Drinks this Thursday to compare notes?",
                "That made me laugh! Let's settle this over coffee."
            ),
            nextStepAction = "Propose a specific in-person meetup."
        )
    }
}
