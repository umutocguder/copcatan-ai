// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import SwiftUI

public struct IcebreakerGeneratorView: View {
    @State private var selectedTone = "Witty"
    let tones = ["Witty", "Flirty", "Direct"]

    @State private var icebreakers = [
        "Your move: two truths and a wildly improbable travel tale?",
        "I must admit, your bio set a dangerously high standard for our first exchange.",
        "Quick debate: artisan flat white or hidden rooftop espresso?"
    ]

    public init() {}

    public var body: some View {
        NavigationStack {
            ZStack {
                AppTheme.bgPrimary.ignoresSafeArea()

                ScrollView {
                    VStack(alignment: .leading, spacing: 18) {
                        Picker("Tone", selection: $selectedTone) {
                            ForEach(tones, id: \.self) { tone in
                                Text(tone).tag(tone)
                            }
                        }
                        .pickerStyle(.segmented)

                        ForEach(icebreakers, id: \.self) { line in
                            HStack {
                                Text("\"\(line)\"")
                                    .font(.system(size: 14))
                                    .foregroundColor(AppTheme.textPrimary)

                                Spacer()

                                Button(action: {
                                    UIPasteboard.general.string = line
                                }) {
                                    Image(systemName: "doc.on.doc")
                                        .foregroundColor(AppTheme.accentPink)
                                }
                            }
                            .glassmorphicCard()
                        }
                    }
                    .padding()
                }
            }
            .navigationTitle("Icebreaker Lab")
        }
    }
}
