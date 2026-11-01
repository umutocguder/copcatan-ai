// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val BgPrimary = Color(0xFF0A0B10)
val BgSurface = Color(0xFF12141D)
val AccentPink = Color(0xFFFF3366)
val AccentPurple = Color(0xFF8B5CF6)
val TextPrimary = Color(0xFFF8FAFC)
val TextSecondary = Color(0xFF94A3B8)

private val DarkColorScheme = darkColorScheme(
    primary = AccentPink,
    secondary = AccentPurple,
    background = BgPrimary,
    surface = BgSurface,
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = TextPrimary,
    onSurface = TextPrimary
)

@Composable
fun CopcatanTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        content = content
    )
}
