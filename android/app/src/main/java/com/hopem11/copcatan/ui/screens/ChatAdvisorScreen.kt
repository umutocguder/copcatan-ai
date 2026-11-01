// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.hopem11.copcatan.ui.theme.*

@Composable
fun ChatAdvisorScreen() {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(BgPrimary)
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text(
            text = "Chat Momentum Advisor",
            fontSize = 24.sp,
            color = TextPrimary
        )

        Card(
            modifier = Modifier
                .fillMaxWidth()
                .border(1.dp, Color.White.copy(alpha = 0.08f), RoundedCornerShape(16.dp)),
            colors = CardDefaults.cardColors(containerColor = BgSurface)
        ) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Text(
                    text = "Match: Photography is my favorite medium. Let's grab coffee!",
                    color = TextPrimary,
                    fontSize = 14.sp
                )
                Text(
                    text = "Me: Agreed! What does your Thursday look like?",
                    color = AccentPink,
                    fontSize = 14.sp
                )
            }
        }

        Card(
            modifier = Modifier
                .fillMaxWidth()
                .border(1.dp, Color.White.copy(alpha = 0.08f), RoundedCornerShape(16.dp)),
            colors = CardDefaults.cardColors(containerColor = BgSurface)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(text = "Momentum Diagnostic", color = TextSecondary, fontSize = 13.sp)
                Text(text = "91% Interest Level", color = Color(0xFF10B981), fontSize = 28.sp)
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = "Recommendation: High engagement detected. Finalize specific time and location.",
                    color = TextSecondary,
                    fontSize = 13.sp
                )
            }
        }
    }
}
