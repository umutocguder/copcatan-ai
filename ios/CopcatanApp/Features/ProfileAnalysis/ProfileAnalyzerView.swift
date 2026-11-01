// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import SwiftUI

public struct ProfileAnalyzerView: View {
    @State private var selectedPlatform: SupportedPlatform = .tinder
    @State private var bioText = "Coffee fanatic, alpine hiker, and weekend gallery explorer. Looking for someone who knows the best flat white in the city."
    @State private var score: Double = 88.5
    @State private var archetype = "High-Energy Adventurer"
    @State private var isAnalyzing = false

    public init() {}

    public var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.bgPrimary.ignoresSafeArea()

                ScrollView {
                    VStack(alignment: .leading, spacing: 20) {
                        Picker("Platform", selection: $selectedPlatform) {
                            ForEach(SupportedPlatform.allCases) { platform in
                                Text(platform.displayName).tag(platform)
                            }
                        }
                        .pickerStyle(.segmented)
                        .padding(.horizontal, 4)

                        VStack(alignment: .leading, spacing: 12) {
                            Text("Bio & Context")
                                .font(.system(size: 14, weight: .semibold))
                                .foregroundColor(AppTheme.textSecondary)

                            TextEditor(text: $bioText)
                                .frame(height: 100)
                                .scrollContentBackground(.hidden)
                                .padding(10)
                                .background(Color.black.opacity(0.4))
                                .cornerRadius(12)
                                .foregroundColor(AppTheme.textPrimary)

                            Button(action: runAnalysis) {
                                HStack {
                                    if isAnalyzing {
                                        ProgressView().tint(.white)
                                    } else {
                                        Image(systemName: "wand.and.stars")
                                        Text("Run Vibe Diagnostics")
                                            .fontWeight(.semibold)
                                    }
                                }
                                .frame(maxWidth: .infinity)
                                .padding()
                                .background(
                                    LinearGradient(
                                        colors: [AppTheme.accentPink, AppTheme.accentPurple],
                                        startPoint: .leading,
                                        endPoint: .trailing
                                    )
                                )
                                .foregroundColor(.white)
                                .cornerRadius(14)
                            }
                        }
                        .glassmorphicCard()

                        HStack(spacing: 20) {
                            VStack {
                                Text("\(Int(score))")
                                    .font(.system(size: 42, weight: .bold))
                                    .foregroundColor(AppTheme.accentPink)
                                Text("Vibe Score")
                                    .font(.caption)
                                    .foregroundColor(AppTheme.textSecondary)
                            }
                            .frame(width: 100)

                            VStack(alignment: .leading, spacing: 4) {
                                Text(archetype)
                                    .font(.system(size: 13, weight: .bold))
                                    .foregroundColor(AppTheme.accentPurple)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 4)
                                    .background(AppTheme.accentPurple.opacity(0.15))
                                    .cornerRadius(6)

                                Text("High conversation responsiveness potential.")
                                    .font(.system(size: 13))
                                    .foregroundColor(AppTheme.textSecondary)
                            }
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .glassmorphicCard()
                    }
                    .padding()
                }
            }
            .navigationTitle("Vibe Scorer")
        }
    }

    private func runAnalysis() {
        isAnalyzing = true
        Task {
            try? await Task.sleep(nanoseconds: 300_000_000)
            score = Double.random(in: 82...96)
            isAnalyzing = false
        }
    }
}
