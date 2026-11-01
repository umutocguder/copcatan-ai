// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import com.hopem11.copcatan.ui.screens.DashboardScreen
import com.hopem11.copcatan.ui.theme.CopcatanTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            CopcatanTheme {
                DashboardScreen()
            }
        }
    }
}
