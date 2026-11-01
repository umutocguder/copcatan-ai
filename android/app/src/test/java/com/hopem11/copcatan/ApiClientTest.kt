// Created by 11Hopem
// Copyright (c) 2026 11Hopem. All rights reserved.

package com.hopem11.copcatan

import com.hopem11.copcatan.model.SupportedPlatform
import org.junit.Assert.assertEquals
import org.junit.Test

class ApiClientTest {
    @Test
    fun testPlatformCoverage() {
        val platforms = SupportedPlatform.values()
        assertEquals(4, platforms.size)
        assertEquals("Tinder", SupportedPlatform.TINDER.displayName)
        assertEquals("Bumble", SupportedPlatform.BUMBLE.displayName)
        assertEquals("WhatsApp", SupportedPlatform.WHATSAPP.displayName)
        assertEquals("Instagram", SupportedPlatform.INSTAGRAM.displayName)
    }
}
