// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import Foundation

public enum SupportedPlatform: String, Codable, CaseIterable, Identifiable {
    case tinder
    case bumble
    case whatsapp
    case instagram

    public var id: String { rawValue }

    public var displayName: String {
        switch self {
        case .tinder: return "Tinder"
        case .bumble: return "Bumble"
        case .whatsapp: return "WhatsApp"
        case .instagram: return "Instagram"
        }
    }
}

public struct ProfileAnalysisRequest: Codable {
    public let platform: SupportedPlatform
    public let bioText: String
    public let interests: [String]
    public let targetVibe: String

    public init(platform: SupportedPlatform, bioText: String, interests: [String] = [], targetVibe: String = "authentic") {
        self.platform = platform
        self.bioText = bioText
        self.interests = interests
        self.targetVibe = targetVibe
    }
}

public struct ProfileAnalysisResponse: Codable {
    public let platform: SupportedPlatform
    public let vibeScore: Double
    public let strengths: [String]
    public let growthAreas: [String]
    public let detectedArchetype: String
    public let recommendedOpeners: [String]
}

public struct IcebreakerRequest: Codable {
    public let platform: SupportedPlatform
    public let matchBio: String
    public let commonInterests: [String]
    public let tone: String

    public init(platform: SupportedPlatform, matchBio: String, commonInterests: [String] = [], tone: String = "witty") {
        self.platform = platform
        self.matchBio = matchBio
        self.commonInterests = commonInterests
        self.tone = tone
    }
}

public struct IcebreakerResponse: Codable {
    public let platform: SupportedPlatform
    public let tone: String
    public let icebreakers: [String]
    public let hookRationale: String
}

public struct ChatMessage: Codable, Identifiable {
    public var id = UUID()
    public let sender: String
    public let content: String

    public init(sender: String, content: String) {
        self.sender = sender
        self.content = content
    }

    private enum CodingKeys: String, CodingKey {
        case sender
        case content
    }
}

public struct ChatAnalysisRequest: Codable {
    public let platform: SupportedPlatform
    public let conversation: [ChatMessage]

    public init(platform: SupportedPlatform, conversation: [ChatMessage]) {
        self.platform = platform
        self.conversation = conversation
    }
}

public struct ChatAnalysisResponse: Codable {
    public let platform: SupportedPlatform
    public let interestLevel: Double
    public let sentiment: String
    public let responsePacing: String
    public let suggestedReplies: [String]
    public let nextStepAction: String
}
