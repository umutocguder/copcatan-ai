// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

import SwiftUI

public enum AppTheme {
    public static let bgPrimary = Color(red: 10/255, green: 11/255, blue: 16/255)
    public static let bgSurface = Color(red: 18/255, green: 20/255, blue: 29/255).opacity(0.85)
    public static let accentPink = Color(red: 255/255, green: 51/255, blue: 102/255)
    public static let accentPurple = Color(red: 139/255, green: 92/255, blue: 246/255)
    public static let textPrimary = Color.white
    public static let textSecondary = Color(red: 148/255, green: 163/255, blue: 184/255)
}

public struct GlassmorphicCard: ViewModifier {
    public func body(content: Content) -> some View {
        content
            .padding(18)
            .background(AppTheme.bgSurface)
            .cornerRadius(20)
            .overlay(
                RoundedRectangle(cornerRadius: 20)
                    .stroke(Color.white.opacity(0.08), lineWidth: 1)
            )
            .shadow(color: Color.black.opacity(0.2), radius: 10, x: 0, y: 5)
    }
}

public extension View {
    func glassmorphicCard() -> some View {
        self.modifier(GlassmorphicCard())
    }
}
