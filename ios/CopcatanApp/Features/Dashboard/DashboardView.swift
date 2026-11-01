// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import SwiftUI

public struct DashboardView: View {
    @State private var selectedTab = 0

    public init() {}

    public var body: some View {
        TabView(selection: $selectedTab) {
            ProfileAnalyzerView()
                .tabItem {
                    Label("Vibe Scorer", systemImage: "sparkles")
                }
                .tag(0)

            IcebreakerGeneratorView()
                .tabItem {
                    Label("Icebreakers", systemImage: "bolt.fill")
                }
                .tag(1)

            ChatAdvisorView()
                .tabItem {
                    Label("Chat Advisor", systemImage: "message.fill")
                }
                .tag(2)
        }
        .tint(AppTheme.accentPink)
        .preferredColorScheme(.dark)
    }
}
