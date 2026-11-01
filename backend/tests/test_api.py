# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.

import unittest
from backend.app.models.schemas import (
    SupportedPlatform,
    ProfileAnalysisRequest,
    IcebreakerRequest,
    ChatAnalysisRequest,
    ChatMessage,
)
from backend.app.services.matchmaker import MatchmakerEngine


class TestMatchmakerEngine(unittest.TestCase):
    def test_evaluate_profile(self):
        req = ProfileAnalysisRequest(
            platform=SupportedPlatform.TINDER,
            bio_text="Coffee enthusiast, mountain hiker, tech tinkerer. Always looking for the next hidden gem cafe.",
            interests=["Coffee", "Hiking", "Technology"],
        )
        res = MatchmakerEngine.evaluate_profile(req)
        self.assertEqual(res.platform, SupportedPlatform.TINDER)
        self.assertGreaterEqual(res.vibe_score, 70.0)
        self.assertTrue(len(res.strengths) > 0)
        self.assertTrue(len(res.recommended_openers) > 0)

    def test_generate_icebreakers(self):
        req = IcebreakerRequest(
            platform=SupportedPlatform.BUMBLE,
            match_bio="Architecture buff and vinyl collector.",
            common_interests=["Vinyl", "Architecture"],
            tone="witty",
        )
        res = MatchmakerEngine.generate_icebreakers(req)
        self.assertEqual(res.platform, SupportedPlatform.BUMBLE)
        self.assertEqual(len(res.icebreakers), 3)

    def test_analyze_chat(self):
        req = ChatAnalysisRequest(
            platform=SupportedPlatform.WHATSAPP,
            conversation=[
                ChatMessage(sender="Match", content="Hey! I loved that exhibition you mentioned, were you there last weekend?"),
                ChatMessage(sender="Me", content="Yes! It was incredible, especially the contemporary photography gallery."),
                ChatMessage(sender="Match", content="No way, photography is literally my favorite medium. We should grab a matcha and discuss!"),
            ],
        )
        res = MatchmakerEngine.analyze_chat(req)
        self.assertEqual(res.platform, SupportedPlatform.WHATSAPP)
        self.assertGreaterEqual(res.interest_level, 70.0)
        self.assertTrue(len(res.suggested_replies) > 0)


if __name__ == "__main__":
    unittest.main()
