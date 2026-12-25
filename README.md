<!-- Created by 11Hopem -->
# 11Replies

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
<a href="https://11hopem.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/11hopem-on-dark.svg"><img src="assets/11hopem-on-light.svg" alt="Created by 11Hopem" width="194"></picture></a>

Copyright (c) 2026 11Hopem. All rights reserved.
