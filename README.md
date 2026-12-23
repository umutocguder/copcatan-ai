<!-- Created by 11Hopem -->
# Çöpçatan AI

Helps with dating and chat apps (Tinder, Bumble, WhatsApp, Instagram): profile and bio feedback, opening messages, and reading how a chat is going.

| Folder | Part |
|---|---|
| `backend/` | FastAPI service: `/api/v1/analyze/profile`, `/api/v1/generate/icebreaker`, `/api/v1/analyze/chat` |
| `web/` | Web client |
| `ios/` | SwiftUI app (`CopcatanApp.xcodeproj`) |
| `android/` | Jetpack Compose app |

## Run

```bash
npm run backend:dev   # http://localhost:8000
npm run web:dev
npm test
```

Open the iOS project in Xcode and the `android/` folder in Android Studio.

---
Created by [11Hopem](https://11hopem.com) · Copyright (c) 2026 11Hopem. All rights reserved.
