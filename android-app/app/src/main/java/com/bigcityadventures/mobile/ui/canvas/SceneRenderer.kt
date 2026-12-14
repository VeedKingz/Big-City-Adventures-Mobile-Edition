package com.bigcityadventures.mobile.ui.canvas

import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_HEIGHT
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_WIDTH
import com.bigcityadventures.mobile.model.DistrictTheme

fun DrawScope.drawDistrictBackdrop(theme: DistrictTheme) {
    when (theme) {
        DistrictTheme.HARBOUR_SAILS -> drawHarbourSailsScene()
        DistrictTheme.BOTANIC_CONSERVATORY -> drawBotanicConservatoryScene()
        DistrictTheme.HERITAGE_CLOCKTOWER -> drawHeritageClocktowerScene()
        DistrictTheme.LANTERN_PIER -> drawLanternPierScene()
    }
}

private fun DrawScope.drawHarbourSailsScene() {
    // Morning coastal sky
    drawRect(
        brush = Brush.verticalGradient(
            colors = listOf(Color(0xFFBAE6FD), Color(0xFFE0F2FE), Color(0xFFFEF3C7))
        ),
        topLeft = Offset.Zero,
        size = Size(SCENE_WIDTH, 470f)
    )
    // Warm sun
    drawCircle(color = Color(0xFFFDE68A), radius = 64f, center = Offset(980f, 130f))
    // Soft clouds
    drawCloud(Offset(180f, 115f), 1.0f, Color.White.copy(alpha = 0.85f))
    drawCloud(Offset(560f, 95f), 1.25f, Color.White.copy(alpha = 0.75f))

    // Distant skyline silhouettes
    val skyline = listOf(40f to 160f, 110f to 210f, 195f to 140f, 270f to 190f, 920f to 150f, 1010f to 220f, 1090f to 170f)
    skyline.forEach { (x, h) ->
        drawRect(
            color = Color(0xFF94A3B8).copy(alpha = 0.55f),
            topLeft = Offset(x, 380f - h),
            size = Size(64f, h)
        )
    }

    // Iconic stylized harbour sail pavilion roofs
    drawSailRoof(Offset(320f, 380f), 155f, 145f, Color(0xFFF8FAFC), Color(0xFFE2E8F0))
    drawSailRoof(Offset(445f, 380f), 190f, 185f, Color(0xFFFFFFFF), Color(0xFFCBD5E1))
    drawSailRoof(Offset(610f, 380f), 140f, 130f, Color(0xFFF1F5F9), Color(0xFFCBD5E1))

    // Distant steel arch bridge silhouette
    drawArc(
        color = Color(0xFF475569).copy(alpha = 0.45f),
        startAngle = 180f,
        sweepAngle = 180f,
        useCenter = false,
        topLeft = Offset(780f, 210f),
        size = Size(340f, 260f),
        style = Stroke(width = 8f)
    )
    drawLine(color = Color(0xFF475569).copy(alpha = 0.45f), start = Offset(770f, 340f), end = Offset(1130f, 340f), strokeWidth = 6f)

    // Harbour water
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFF0284C7), Color(0xFF0369A1))),
        topLeft = Offset(0f, 380f),
        size = Size(SCENE_WIDTH, 200f)
    )
    // Water ripples
    for (i in 0..8) {
        val rx = 80f + i * 135f
        val ry = 425f + (i % 3) * 32f
        drawLine(color = Color(0xFF7DD3FC).copy(alpha = 0.45f), start = Offset(rx, ry), end = Offset(rx + 65f, ry), strokeWidth = 3f, cap = StrokeCap.Round)
    }

    // Sailboats on water
    drawSailboat(Offset(170f, 435f), 0.9f)
    drawSailboat(Offset(860f, 455f), 1.05f)

    // Timber boardwalk quay foreground
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFFD6B48A), Color(0xFFB0895A))),
        topLeft = Offset(0f, 540f),
        size = Size(SCENE_WIDTH, 260f)
    )
    for (y in 565..780 step 35) {
        drawLine(color = Color(0xFF78552B).copy(alpha = 0.35f), start = Offset(0f, y.toFloat()), end = Offset(SCENE_WIDTH, y.toFloat()), strokeWidth = 2f)
    }

    // Mooring bollards & rope
    for (bx in listOf(120f, 410f, 700f, 1020f)) {
        drawRoundRect(color = Color(0xFF334155), topLeft = Offset(bx - 14f, 520f), size = Size(28f, 44f), cornerRadius = CornerRadius(6f, 6f))
        drawOval(color = Color(0xFF475569), topLeft = Offset(bx - 18f, 514f), size = Size(36f, 12f))
    }

    // Waterfront cafe table & striped umbrella on right
    drawLine(color = Color(0xFF78350F), start = Offset(1055f, 340f), end = Offset(1055f, 580f), strokeWidth = 6f)
    val umbrella = Path().apply {
        moveTo(960f, 385f)
        quadraticTo(1055f, 305f, 1150f, 385f)
        close()
    }
    drawPath(umbrella, color = Color(0xFFEA580C))
    drawCircle(color = Color(0xFFF8FAFC), radius = 36f, center = Offset(1040f, 575f))
    drawCircle(color = Color(0xFFCBD5E1), radius = 36f, center = Offset(1040f, 575f), style = Stroke(3f))

    // Wooden crate & bench props on left
    drawRoundRect(color = Color(0xFF92400E), topLeft = Offset(165f, 610f), size = Size(95f, 72f), cornerRadius = CornerRadius(6f, 6f))
    drawLine(color = Color(0xFF78350F), start = Offset(165f, 645f), end = Offset(260f, 645f), strokeWidth = 3f)
    drawRoundRect(color = Color(0xFF78350F), topLeft = Offset(590f, 635f), size = Size(135f, 56f), cornerRadius = CornerRadius(6f, 6f))
}

private fun DrawScope.drawBotanicConservatoryScene() {
    // Glasshouse daylight sky
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFFCCFBF1), Color(0xFFECFDF5))),
        topLeft = Offset.Zero,
        size = Size(SCENE_WIDTH, 500f)
    )
    // Iron glasshouse arched ribs
    for (ax in listOf(120f, 380f, 640f, 900f)) {
        drawArc(
            color = Color(0xFF0F766E).copy(alpha = 0.28f),
            startAngle = 180f,
            sweepAngle = 180f,
            useCenter = false,
            topLeft = Offset(ax, 60f),
            size = Size(240f, 440f),
            style = Stroke(width = 6f)
        )
    }
    drawLine(color = Color(0xFF0F766E).copy(alpha = 0.35f), start = Offset(0f, 280f), end = Offset(SCENE_WIDTH, 280f), strokeWidth = 5f)

    // Lush palm & fern silhouettes
    for (fx in listOf(90f, 280f, 520f, 770f, 1020f, 1130f)) {
        drawCircle(color = Color(0xFF15803D).copy(alpha = 0.38f), radius = 115f, center = Offset(fx, 430f))
        drawCircle(color = Color(0xFF16A34A).copy(alpha = 0.45f), radius = 78f, center = Offset(fx + 35f, 465f))
    }

    // Garden lawn & stone terrace
    drawRect(color = Color(0xFF4ADE80).copy(alpha = 0.32f), topLeft = Offset(0f, 480f), size = Size(SCENE_WIDTH, 110f))
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFFE7E5E4), Color(0xFFD6D3D1))),
        topLeft = Offset(0f, 560f),
        size = Size(SCENE_WIDTH, 240f)
    )

    // Koi pond in center
    drawOval(color = Color(0xFF0EA5E9).copy(alpha = 0.65f), topLeft = Offset(390f, 575f), size = Size(420f, 145f))
    drawOval(color = Color(0xFF78716C), topLeft = Offset(390f, 575f), size = Size(420f, 145f), style = Stroke(8f))
    // Lily pads
    drawCircle(color = Color(0xFF16A34A), radius = 22f, center = Offset(490f, 640f))
    drawCircle(color = Color(0xFF22C55E), radius = 17f, center = Offset(695f, 625f))

    // Garden bistro table & terracotta planters
    drawCircle(color = Color(0xFF0F766E), radius = 34f, center = Offset(580f, 615f), style = Stroke(3f))
    drawRoundRect(color = Color(0xFFC2410C), topLeft = Offset(185f, 600f), size = Size(85f, 80f), cornerRadius = CornerRadius(10f, 10f))
    drawRoundRect(color = Color(0xFFC2410C), topLeft = Offset(940f, 600f), size = Size(90f, 82f), cornerRadius = CornerRadius(10f, 10f))
    drawRoundRect(color = Color(0xFF78350F), topLeft = Offset(780f, 665f), size = Size(120f, 52f), cornerRadius = CornerRadius(6f, 6f))
}

private fun DrawScope.drawHeritageClocktowerScene() {
    // Golden afternoon sky
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFF93C5FD), Color(0xFFFDE68A))),
        topLeft = Offset.Zero,
        size = Size(SCENE_WIDTH, 490f)
    )
    drawCloud(Offset(250f, 105f), 1.1f, Color.White.copy(alpha = 0.78f))
    drawCloud(Offset(910f, 120f), 0.95f, Color.White.copy(alpha = 0.78f))

    // Sandstone buildings & central clocktower
    drawRect(color = Color(0xFFD6B98D), topLeft = Offset(40f, 260f), size = Size(300f, 280f))
    drawRect(color = Color(0xFFE7D3B1), topLeft = Offset(490f, 110f), size = Size(220f, 430f))
    val dome = Path().apply {
        moveTo(490f, 110f)
        quadraticTo(600f, 15f, 710f, 110f)
        close()
    }
    drawPath(dome, color = Color(0xFF0F766E))
    // Clockface
    drawCircle(color = Color(0xFFFFFBEB), radius = 44f, center = Offset(600f, 225f))
    drawCircle(color = Color(0xFF78350F), radius = 44f, center = Offset(600f, 225f), style = Stroke(5f))
    drawLine(color = Color(0xFF1E293B), start = Offset(600f, 225f), end = Offset(600f, 195f), strokeWidth = 4f)
    drawLine(color = Color(0xFF1E293B), start = Offset(600f, 225f), end = Offset(622f, 232f), strokeWidth = 3f)

    // Right heritage archway facade
    drawRect(color = Color(0xFFCBB089), topLeft = Offset(790f, 235f), size = Size(360f, 305f))
    for (ax in listOf(840f, 955f, 1070f)) {
        drawRoundRect(color = Color(0xFF475569), topLeft = Offset(ax, 385f), size = Size(58f, 145f), cornerRadius = CornerRadius(28f, 28f))
    }

    // Cobble plaza foreground
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFFA8A29E), Color(0xFF78716C))),
        topLeft = Offset(0f, 520f),
        size = Size(SCENE_WIDTH, 280f)
    )
    for (row in 0..4) {
        val cy = 545f + row * 48f
        drawLine(color = Color(0xFF57534E).copy(alpha = 0.35f), start = Offset(0f, cy), end = Offset(SCENE_WIDTH, cy), strokeWidth = 2f)
    }

    // Vintage streetlamps & wooden plaza bench
    for (lx in listOf(230f, 875f)) {
        drawLine(color = Color(0xFF1E293B), start = Offset(lx, 360f), end = Offset(lx, 540f), strokeWidth = 7f)
        drawCircle(color = Color(0xFFFEF08A), radius = 14f, center = Offset(lx, 355f))
    }
    drawRoundRect(color = Color(0xFF78350F), topLeft = Offset(240f, 595f), size = Size(190f, 56f), cornerRadius = CornerRadius(8f, 8f))
    drawRoundRect(color = Color(0xFF92400E), topLeft = Offset(700f, 625f), size = Size(135f, 65f), cornerRadius = CornerRadius(8f, 8f))
}

private fun DrawScope.drawLanternPierScene() {
    // Twilight harbour sky
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFF0F172A), Color(0xFF312E81), Color(0xFF9D174D))),
        topLeft = Offset.Zero,
        size = Size(SCENE_WIDTH, 470f)
    )
    // Crescent moon & stars
    drawCircle(color = Color(0xFFFEF9C3), radius = 34f, center = Offset(1010f, 110f))
    drawCircle(color = Color(0xFF0F172A), radius = 29f, center = Offset(1024f, 102f))
    for (s in listOf(Offset(140f, 85f), Offset(320f, 65f), Offset(510f, 115f), Offset(720f, 75f), Offset(855f, 145f))) {
        drawCircle(color = Color.White.copy(alpha = 0.85f), radius = 3f, center = s)
    }

    // Harbour ferris wheel silhouette
    val wheelCenter = Offset(820f, 290f)
    drawCircle(color = Color(0xFFF59E0B).copy(alpha = 0.65f), radius = 125f, center = wheelCenter, style = Stroke(5f))
    drawCircle(color = Color(0xFF38BDF8).copy(alpha = 0.4f), radius = 85f, center = wheelCenter, style = Stroke(3f))
    for (i in 0 until 10) {
        val a = i * (2.0 * kotlin.math.PI / 10.0)
        val gx = wheelCenter.x + (kotlin.math.cos(a) * 125f).toFloat()
        val gy = wheelCenter.y + (kotlin.math.sin(a) * 125f).toFloat()
        drawLine(color = Color(0xFFFBBF24).copy(alpha = 0.4f), start = wheelCenter, end = Offset(gx, gy), strokeWidth = 2f)
        drawCircle(color = Color(0xFFFDE047), radius = 8f, center = Offset(gx, gy))
    }

    // Night harbour water with reflections
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFF1E1B4B), Color(0xFF0F172A))),
        topLeft = Offset(0f, 410f),
        size = Size(SCENE_WIDTH, 160f)
    )
    for (i in 0..7) {
        drawLine(
            color = Color(0xFFF43F5E).copy(alpha = 0.35f),
            start = Offset(120f + i * 140f, 445f + (i % 2) * 28f),
            end = Offset(190f + i * 140f, 445f + (i % 2) * 28f),
            strokeWidth = 4f
        )
    }

    // Timber pier deck
    drawRect(
        brush = Brush.verticalGradient(colors = listOf(Color(0xFF44403C), Color(0xFF292524))),
        topLeft = Offset(0f, 540f),
        size = Size(SCENE_WIDTH, 260f)
    )

    // String of market lanterns across the top
    drawLine(color = Color(0xFF1E293B), start = Offset(40f, 220f), end = Offset(1160f, 250f), strokeWidth = 3f)
    for (i in 0..6) {
        val lx = 130f + i * 155f
        val ly = 248f + (i % 2) * 12f
        drawCircle(color = Color(0xFFF97316).copy(alpha = 0.25f), radius = 32f, center = Offset(lx, ly))
        drawOval(color = if (i % 2 == 0) Color(0xFFEF4444) else Color(0xFFF59E0B), topLeft = Offset(lx - 14f, ly - 18f), size = Size(28f, 36f))
    }

    // Market stall awnings & table props
    drawRect(color = Color(0xFF7C2D12), topLeft = Offset(180f, 380f), size = Size(230f, 165f))
    drawRect(color = Color(0xFFEA580C), topLeft = Offset(165f, 365f), size = Size(260f, 38f))
    drawRoundRect(color = Color(0xFF57534E), topLeft = Offset(640f, 565f), size = Size(165f, 65f), cornerRadius = CornerRadius(6f, 6f))
    drawRoundRect(color = Color(0xFF78350F), topLeft = Offset(940f, 560f), size = Size(140f, 75f), cornerRadius = CornerRadius(6f, 6f))
}

private fun DrawScope.drawCloud(center: Offset, scale: Float, color: Color) {
    drawCircle(color = color, radius = 28f * scale, center = center)
    drawCircle(color = color, radius = 22f * scale, center = Offset(center.x - 24f * scale, center.y + 6f * scale))
    drawCircle(color = color, radius = 22f * scale, center = Offset(center.x + 24f * scale, center.y + 6f * scale))
}

private fun DrawScope.drawSailRoof(origin: Offset, width: Float, height: Float, light: Color, shade: Color) {
    val leftHalf = Path().apply {
        moveTo(origin.x, origin.y)
        quadraticTo(origin.x + width * 0.2f, origin.y - height * 0.85f, origin.x + width * 0.55f, origin.y - height)
        lineTo(origin.x + width * 0.55f, origin.y)
        close()
    }
    val rightHalf = Path().apply {
        moveTo(origin.x + width * 0.55f, origin.y - height)
        quadraticTo(origin.x + width * 0.9f, origin.y - height * 0.6f, origin.x + width, origin.y)
        lineTo(origin.x + width * 0.55f, origin.y)
        close()
    }
    drawPath(leftHalf, color = light)
    drawPath(rightHalf, color = shade)
}

private fun DrawScope.drawSailboat(origin: Offset, scale: Float) {
    val hull = Path().apply {
        moveTo(origin.x - 28f * scale, origin.y)
        lineTo(origin.x + 28f * scale, origin.y)
        lineTo(origin.x + 18f * scale, origin.y + 12f * scale)
        lineTo(origin.x - 18f * scale, origin.y + 12f * scale)
        close()
    }
    drawPath(hull, color = Color(0xFF1E293B))
    val sail = Path().apply {
        moveTo(origin.x, origin.y - 4f * scale)
        lineTo(origin.x, origin.y - 54f * scale)
        lineTo(origin.x + 24f * scale, origin.y - 8f * scale)
        close()
    }
    drawPath(sail, color = Color.White)
}
