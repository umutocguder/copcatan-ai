# Created by 11Hopem
# Copyright (c) 2026 11Hopem. All rights reserved.
# Licensed under 11Hopem Proprietary License.

import unittest
from pathlib import Path


class TestCopcatanAIScaffold(unittest.TestCase):
    """Ensures structural integrity and foundation readiness of copcatan-ai across all platforms."""

    def setUp(self):
        self.project_root = Path(__file__).parent.parent

    def test_required_directories_exist(self):
        """Verify multi-platform architecture directories exist."""
        for dir_name in ["backend", "web", "ios", "android", "src", "tests", "config", "data", "assets"]:
            path = self.project_root / dir_name
            self.assertTrue(path.exists() and path.is_dir(), f"Missing directory: {dir_name}")

    def test_channels_configured(self):
        """Verify targeted channels (Tinder, Bumble, WhatsApp, Instagram) are declared in architecture."""
        agents_file = self.project_root / "AGENTS.md"
        self.assertTrue(agents_file.exists())
        content = agents_file.read_text(encoding="utf-8")
        for channel in ["Tinder", "Bumble", "WhatsApp", "Instagram"]:
            self.assertIn(channel, content, f"Channel not documented in AGENTS.md: {channel}")

    def test_web_client_structure(self):
        """Verify Web client assets and index exist."""
        web_index = self.project_root / "web" / "index.html"
        web_css = self.project_root / "web" / "src" / "style.css"
        web_js = self.project_root / "web" / "src" / "app.js"
        self.assertTrue(web_index.exists(), "Missing web/index.html")
        self.assertTrue(web_css.exists(), "Missing web/src/style.css")
        self.assertTrue(web_js.exists(), "Missing web/src/app.js")

    def test_ios_client_structure(self):
        """Verify iOS SwiftUI client structure exists."""
        app_file = self.project_root / "ios" / "CopcatanApp" / "App" / "CopcatanApp.swift"
        xcodeproj = self.project_root / "ios" / "CopcatanApp.xcodeproj" / "project.pbxproj"
        self.assertTrue(app_file.exists(), "Missing iOS CopcatanApp.swift")
        self.assertTrue(xcodeproj.exists(), "Missing iOS CopcatanApp.xcodeproj")

    def test_android_client_structure(self):
        """Verify Android Jetpack Compose client structure exists."""
        manifest = self.project_root / "android" / "app" / "src" / "main" / "AndroidManifest.xml"
        build_gradle = self.project_root / "android" / "app" / "build.gradle.kts"
        self.assertTrue(manifest.exists(), "Missing AndroidManifest.xml")
        self.assertTrue(build_gradle.exists(), "Missing android/app/build.gradle.kts")


if __name__ == "__main__":
    unittest.main()
