# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.
# Licensed under 11Hopem Proprietary License.

import unittest
from pathlib import Path


class TestCopcatanAIScaffold(unittest.TestCase):
    """Ensures structural integrity and foundation readiness of copcatan-ai."""

    def setUp(self):
        self.project_root = Path(__file__).parent.parent

    def test_required_directories_exist(self):
        """Verify core architecture directories exist."""
        for dir_name in ["src", "tests", "config", "data", "assets"]:
            path = self.project_root / dir_name
            self.assertTrue(path.exists() and path.is_dir(), f"Missing directory: {dir_name}")

    def test_channels_configured(self):
        """Verify targeted channels (Tinder, Bumble, WhatsApp, Instagram) are declared in architecture."""
        agents_file = self.project_root / "AGENTS.md"
        self.assertTrue(agents_file.exists())
        content = agents_file.read_text(encoding="utf-8")
        for channel in ["Tinder", "Bumble", "WhatsApp", "Instagram"]:
            self.assertIn(channel, content, f"Channel not documented: {channel}")


if __name__ == "__main__":
    unittest.main()
