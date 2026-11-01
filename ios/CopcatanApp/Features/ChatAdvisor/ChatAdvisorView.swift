// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import SwiftUI

public struct ChatAdvisorView: View {
    @State private var messages = [
        ChatMessage(sender: "Match", content: "Hey! Loved that gallery recommendation, were you there last weekend?"),
        ChatMessage(sender: "Me", content: "Yes! The contemporary photography installation was phenomenal."),
        ChatMessage(sender: "Match", content: "Photography is my absolute favorite medium. We should grab a matcha and discuss!")
    ]

    public init() {}

    public var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.bgPrimary.ignoresSafeArea()

                ScrollView {
                    VStack(alignment: .leading, spacing: 18) {
                        VStack(spacing: 12) {
                            ForEach(messages) { msg in
                                HStack {
                                    if msg.sender == "Me" { Spacer() }

                                    Text(msg.content)
                                        .font(.system(size: 14))
                                        .padding(12)
                                        .background(
                                            msg.sender == "Me"
                                            ? AppTheme.accentPink
                                            : Color.white.opacity(0.1)
                                        )
                                        .foregroundColor(.white)
                                        .cornerRadius(16)

                                    if msg.sender != "Me" { Spacer() }
                                }
                            }
                        }
                        .glassmorphicCard()

                        VStack(alignment: .leading, spacing: 10) {
                            Text("Flow Diagnostic")
                                .font(.headline)
                                .foregroundColor(AppTheme.textPrimary)

                            HStack {
                                Text("Engagement Index:")
                                    .foregroundColor(AppTheme.textSecondary)
                                Text("91%")
                                    .fontWeight(.bold)
                                    .foregroundColor(.green)
                            }

                            Text("Recommendation: Engagement momentum is high. Propose a specific coffee meetup.")
                                .font(.system(size: 13))
                                .foregroundColor(AppTheme.textSecondary)
                        }
                        .glassmorphicCard()
                    }
                    .padding()
                }
            }
            .navigationTitle("Chat Advisor")
        }
    }
}
