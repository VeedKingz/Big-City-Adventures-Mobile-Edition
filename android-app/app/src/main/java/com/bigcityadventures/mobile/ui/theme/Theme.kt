package com.bigcityadventures.mobile.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val HarbourNavy = Color(0xFF0E293B)
val HarbourTeal = Color(0xFF0F766E)
val HarbourAmber = Color(0xFFD97706)
val ParchmentCanvas = Color(0xFFF6F4EE)
val CardSurface = Color(0xFFFFFFFF)
val MutedSlate = Color(0xFF526273)
val HairlineBorder = Color(0xFFE2DDD2)

private val AppColorScheme = lightColorScheme(
    primary = HarbourNavy,
    onPrimary = Color.White,
    secondary = HarbourTeal,
    onSecondary = Color.White,
    tertiary = HarbourAmber,
    background = ParchmentCanvas,
    onBackground = Color(0xFF10212F),
    surface = CardSurface,
    onSurface = Color(0xFF10212F),
    surfaceVariant = Color(0xFFECE7DB),
    outline = HairlineBorder
)

private val AppTypography = Typography(
    headlineMedium = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 26.sp,
        lineHeight = 32.sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 20.sp,
        lineHeight = 26.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp
    )
)

@Composable
fun BigCityAdventuresTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = AppColorScheme,
        typography = AppTypography,
        content = content
    )
}
