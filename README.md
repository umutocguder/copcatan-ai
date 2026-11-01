<!-- Created by 11Hopem -->
# Çöpçatan AI (`copcatan-ai`)

<div align="center">
  <img src="assets/images/logo.svg" alt="copcatan-ai Logo" width="120" />
  <p><strong>Multi-Platform Matchmaking & Conversational Intelligence Suite</strong></p>
  <p><em>(Web &middot; iOS SwiftUI &middot; Android Jetpack Compose &middot; Core AI Backend)</em></p>
  <p>
    <a href="https://copcatan-ai.vercel.app"><img src="https://img.shields.io/badge/Live%20Web-copcatan--ai.vercel.app-ff3366" alt="Live Demo" /></a>
    <a href="https://github.com/umutocguder/copcatan-ai"><img src="https://img.shields.io/badge/GitHub-Private%20Repo-blue" alt="GitHub Repo" /></a>
    <img src="https://img.shields.io/badge/Architecture-Multi--Platform-purple" alt="Architecture" />
    <img src="https://img.shields.io/badge/Tests-8%2F8%20Passing-brightgreen" alt="Tests" />
    <a href="https://11hopem.com"><img src="https://img.shields.io/badge/Created%20by-11Hopem-blueviolet" alt="11Hopem" /></a>
  </p>
</div>

---

## 1. Overview & Vision
`copcatan-ai` is an end-to-end matchmaking and relationship intelligence suite designed to seamlessly orchestrate profile discovery, interaction analysis, and conversation management across 4 essential communication channels:
- **Tinder:** Profile analysis, bio insights, and automated swipe assistance.
- **Bumble:** Opening move assistant, conversation icebreakers, and timer monitoring.
- **WhatsApp:** Chat flow evaluation, sentiment and interest gauge, and response suggestions.
- **Instagram:** DM thread analysis, story interaction recommendations, and profile vibe scoring.

---

## 2. Multi-Platform Architecture
`copcatan-ai` provides dedicated native and modern web clients powered by a unified Python/FastAPI intelligence engine:

1. **Web Client (`web/`):**
   - Ultra-modern Bento Grid card layout with Aurora lighting atmosphere.
   - Glassmorphic card surfaces (`backdrop-filter: blur(20px)`), sub-second load times.
   - Interactive bio diagnostics, live tone-based icebreaker generator, and WhatsApp/Instagram flow advisor.

2. **iOS Client (`ios/`):**
   - 100% pure SwiftUI with modern Swift Concurrency (`async/await`).
   - Clean Architecture: `App/`, `Core/Network/`, `Models/`, `Features/`, and `UI/Theme/`.
   - Native Xcode project (`CopcatanApp.xcodeproj`) ready for testing and deployment.

3. **Android Client (`android/`):**
   - 100% Jetpack Compose with Kotlin Coroutines/Flow.
   - Material 3 theming with dynamic dark theme matching the design system.
   - Standard Gradle Kotlin DSL (`build.gradle.kts`) structure with single-activity architecture.

4. **Core AI Backend (`backend/`):**
   - Async REST API powered by FastAPI & Pydantic.
   - Unified endpoints for `/api/v1/analyze/profile`, `/api/v1/generate/icebreaker`, and `/api/v1/analyze/chat`.

---

## 3. Directory Layout
```
copcatan-ai/
├── backend/                        # FastAPI core AI intelligence engine
│   ├── app/                        # Endpoints, schemas, matchmaker engine
│   ├── tests/                      # Automated backend unit tests
│   └── requirements.txt
├── web/                            # Modern sub-second web client
│   ├── index.html                  # Bento Grid & Glassmorphic dashboard
│   ├── package.json
│   └── src/                        # CSS styles & client interaction logic
├── ios/                            # Native iOS SwiftUI client
│   ├── CopcatanApp/                # App entry, views, theme, network client
│   ├── CopcatanAppTests/           # Unit test suite
│   └── CopcatanApp.xcodeproj/      # Xcode project configuration
├── android/                        # Native Android Jetpack Compose client
│   ├── app/                        # Manifest, Jetpack Compose screens, models
│   ├── build.gradle.kts
│   └── settings.gradle.kts
├── assets/images/logo.svg          # Dedicated vector branding logo
├── config/                         # Channel configuration templates
├── data/                           # Local session data and test caches (git-ignored)
├── src/                            # Shared connector utilities
├── tests/                          # Automated multi-platform scaffold tests
├── package.json                    # Command shortcuts & scripts
├── AGENTS.md                       # Architectural standards & 100% English code rule
├── CLAUDE.md                       # Claude Code mirror
├── WORKLOG.md                      # AI handoff changelog
└── README.md                       # Comprehensive documentation
```

---

## 4. Verification & Testing
```bash
python3 -m unittest discover -s tests && python3 -m unittest discover -s backend/tests
```
Output:
```text
Ran 8 tests in 0.001s
OK
```

---

## 5. Attribution & Legal
Created by **[11Hopem](https://11hopem.com)**.  
Copyright (c) 2026 11Hopem. All rights reserved.  
Licensed under the 11Hopem Proprietary License.
