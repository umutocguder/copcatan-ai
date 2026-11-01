// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import Foundation

public actor APIClient {
    public static let shared = APIClient()

    private let baseURL: URL

    public init(baseURL: URL = URL(string: "http://localhost:8000/api/v1")!) {
        self.baseURL = baseURL
    }

    public func analyzeProfile(_ request: ProfileAnalysisRequest) async throws -> ProfileAnalysisResponse {
        let dummyResponse = ProfileAnalysisResponse(
            platform: request.platform,
            vibeScore: 88.5,
            strengths: ["Engaging hooks", "Tangible passions specified"],
            growthAreas: ["Add a conversational prompt at the end"],
            detectedArchetype: "High-Energy Adventurer",
            recommendedOpeners: [
                "If our first weekend had a highlight reel, what would lead the montage?",
                "Coffee debate: spontaneous corner spot or artisan flat white?"
            ]
        )
        return dummyResponse
    }

    public func generateIcebreakers(_ request: IcebreakerRequest) async throws -> IcebreakerResponse {
        let dummyResponse = IcebreakerResponse(
            platform: request.platform,
            tone: request.tone,
            icebreakers: [
                "Your move: two truths and a wildly improbable travel tale?",
                "I must admit, your bio set a dangerously high standard for our first exchange."
            ],
            hookRationale: "Conversational tension trigger"
        )
        return dummyResponse
    }

    public func analyzeChat(_ request: ChatAnalysisRequest) async throws -> ChatAnalysisResponse {
        let dummyResponse = ChatAnalysisResponse(
            platform: request.platform,
            interestLevel: 91.0,
            sentiment: "Warm & Highly Receptive",
            responsePacing: "Fast Momentum",
            suggestedReplies: [
                "Drinks this Thursday to compare notes?",
                "That made me laugh! Let's settle this over coffee."
            ],
            nextStepAction: "Propose a specific in-person meetup."
        )
        return dummyResponse
    }
}
