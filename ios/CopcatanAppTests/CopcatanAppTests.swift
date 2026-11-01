// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import XCTest
@testable import CopcatanApp

final class CopcatanAppTests: XCTestCase {
    func testPlatformEnumCoverage() {
        XCTAssertEqual(SupportedPlatform.allCases.count, 4)
        XCTAssertEqual(SupportedPlatform.tinder.displayName, "Tinder")
        XCTAssertEqual(SupportedPlatform.bumble.displayName, "Bumble")
        XCTAssertEqual(SupportedPlatform.whatsapp.displayName, "WhatsApp")
        XCTAssertEqual(SupportedPlatform.instagram.displayName, "Instagram")
    }

    func testProfileRequestModel() {
        let req = ProfileAnalysisRequest(
            platform: .tinder,
            bioText: "Coffee lover and hiker",
            interests: ["Coffee", "Hiking"]
        )
        XCTAssertEqual(req.platform, .tinder)
        XCTAssertEqual(req.interests.count, 2)
    }
}
