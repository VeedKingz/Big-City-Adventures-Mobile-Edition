package com.bigcityadventures.mobile.ui.canvas

import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import com.bigcityadventures.mobile.model.HiddenObjectSpec
import com.bigcityadventures.mobile.model.ItemShape
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

fun DrawScope.drawHiddenItem(
    item: HiddenObjectSpec,
    isFound: Boolean,
    isHinted: Boolean,
    hintPulse: Float
) {
    val alpha = if (isFound) 0.25f else 0.96f
    val baseColor = Color(item.tintHex).copy(alpha = alpha)
    val outline = Color(0xFF0F172A).copy(alpha = alpha * 0.8f)

    if (isHinted && !isFound) {
        val pulseRadius = 38f + hintPulse * 24f
        drawCircle(
            color = Color(0xFFFACC15).copy(alpha = 0.25f * (1f - hintPulse)),
            radius = pulseRadius,
            center = Offset(item.x, item.y)
        )
        drawCircle(
            color = Color(0xFFF59E0B).copy(alpha = 0.85f),
            radius = 34f + hintPulse * 8f,
            center = Offset(item.x, item.y),
            style = Stroke(width = 3.5f)
        )
    }

    withTransform({
        translate(left = item.x, top = item.y)
        rotate(degrees = item.rotationDeg, pivot = Offset.Zero)
        scale(scaleX = item.scale, scaleY = item.scale, pivot = Offset.Zero)
    }) {
        // Subtle grounding shadow so item sits naturally in the scene
        drawOval(
            color = Color.Black.copy(alpha = 0.16f * alpha),
            topLeft = Offset(-18f, 10f),
            size = Size(36f, 10f)
        )

        when (item.shape) {
            ItemShape.COMPASS -> {
                drawCircle(color = baseColor, radius = 17f, center = Offset.Zero)
                drawCircle(color = Color(0xFFFFFBEB).copy(alpha = alpha), radius = 13f, center = Offset.Zero)
                drawCircle(color = outline, radius = 17f, center = Offset.Zero, style = Stroke(2f))
                drawCircle(color = baseColor, radius = 3.5f, center = Offset(0f, -20f), style = Stroke(2f))
                val needle = Path().apply {
                    moveTo(0f, -10f)
                    lineTo(4f, 0f)
                    lineTo(0f, 10f)
                    lineTo(-4f, 0f)
                    close()
                }
                drawPath(needle, color = Color(0xFFDC2626).copy(alpha = alpha))
                drawCircle(color = outline, radius = 2.5f, center = Offset.Zero)
            }

            ItemShape.KEY -> {
                drawCircle(color = baseColor, radius = 7.5f, center = Offset(-11f, 0f), style = Stroke(3.5f))
                drawLine(color = baseColor, start = Offset(-4f, 0f), end = Offset(17f, 0f), strokeWidth = 4f, cap = StrokeCap.Round)
                drawLine(color = baseColor, start = Offset(10f, 0f), end = Offset(10f, 7f), strokeWidth = 3f, cap = StrokeCap.Round)
                drawLine(color = baseColor, start = Offset(15f, 0f), end = Offset(15f, 6f), strokeWidth = 3f, cap = StrokeCap.Round)
            }

            ItemShape.TEACUP -> {
                drawOval(color = Color(0xFFE2E8F0).copy(alpha = alpha), topLeft = Offset(-18f, 8f), size = Size(36f, 9f))
                drawArc(
                    color = baseColor,
                    startAngle = 0f,
                    sweepAngle = 180f,
                    useCenter = true,
                    topLeft = Offset(-13f, -8f),
                    size = Size(26f, 24f)
                )
                drawArc(
                    color = outline,
                    startAngle = 0f,
                    sweepAngle = 180f,
                    useCenter = false,
                    topLeft = Offset(-13f, -8f),
                    size = Size(26f, 24f),
                    style = Stroke(2f)
                )
                drawCircle(color = outline, radius = 5f, center = Offset(14f, 1f), style = Stroke(2.2f))
                drawLine(color = outline, start = Offset(-13f, 4f), end = Offset(13f, 4f), strokeWidth = 1.8f)
            }

            ItemShape.SEASHELL -> {
                val fan = Path().apply {
                    moveTo(0f, 14f)
                    lineTo(-16f, -4f)
                    quadraticTo(-8f, -16f, 0f, -15f)
                    quadraticTo(8f, -16f, 16f, -4f)
                    close()
                }
                drawPath(fan, color = baseColor)
                drawPath(fan, color = outline, style = Stroke(1.8f))
                drawLine(color = outline, start = Offset(0f, 13f), end = Offset(-8f, -11f), strokeWidth = 1.4f)
                drawLine(color = outline, start = Offset(0f, 13f), end = Offset(0f, -14f), strokeWidth = 1.4f)
                drawLine(color = outline, start = Offset(0f, 13f), end = Offset(8f, -11f), strokeWidth = 1.4f)
            }

            ItemShape.ORIGAMI_CRANE -> {
                val wing = Path().apply {
                    moveTo(-18f, 4f)
                    lineTo(-2f, -15f)
                    lineTo(7f, 2f)
                    lineTo(19f, -9f)
                    lineTo(15f, 8f)
                    lineTo(-4f, 12f)
                    close()
                }
                drawPath(wing, color = baseColor)
                drawPath(wing, color = outline, style = Stroke(1.6f))
                drawLine(color = outline, start = Offset(-2f, -15f), end = Offset(-4f, 12f), strokeWidth = 1.4f)
            }

            ItemShape.POCKET_WATCH -> {
                drawArc(
                    color = baseColor,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = false,
                    topLeft = Offset(-7f, -24f),
                    size = Size(14f, 10f),
                    style = Stroke(2.4f)
                )
                drawCircle(color = baseColor, radius = 15f, center = Offset.Zero)
                drawCircle(color = Color(0xFFFFFBEB).copy(alpha = alpha), radius = 11.5f, center = Offset.Zero)
                drawCircle(color = outline, radius = 15f, center = Offset.Zero, style = Stroke(1.8f))
                drawLine(color = outline, start = Offset.Zero, end = Offset(0f, -8f), strokeWidth = 2f, cap = StrokeCap.Round)
                drawLine(color = outline, start = Offset.Zero, end = Offset(6f, 2f), strokeWidth = 2f, cap = StrokeCap.Round)
            }

            ItemShape.CAMERA -> {
                drawRoundRect(
                    color = baseColor,
                    topLeft = Offset(-18f, -11f),
                    size = Size(36f, 22f),
                    cornerRadius = CornerRadius(4f, 4f)
                )
                drawRect(color = Color(0xFFCBD5E1).copy(alpha = alpha), topLeft = Offset(-18f, -11f), size = Size(36f, 6f))
                drawCircle(color = Color(0xFF0F172A).copy(alpha = alpha), radius = 8f, center = Offset(2f, 1f))
                drawCircle(color = Color(0xFF38BDF8).copy(alpha = alpha * 0.7f), radius = 4.5f, center = Offset(2f, 1f))
                drawRect(color = baseColor, topLeft = Offset(-12f, -15f), size = Size(8f, 4f))
            }

            ItemShape.BINOCULARS -> {
                drawRoundRect(color = baseColor, topLeft = Offset(-16f, -12f), size = Size(12f, 24f), cornerRadius = CornerRadius(3f, 3f))
                drawRoundRect(color = baseColor, topLeft = Offset(4f, -12f), size = Size(12f, 24f), cornerRadius = CornerRadius(3f, 3f))
                drawRect(color = outline, topLeft = Offset(-5f, -3f), size = Size(10f, 5f))
                drawCircle(color = Color(0xFF38BDF8).copy(alpha = alpha * 0.75f), radius = 4f, center = Offset(-10f, 8f))
                drawCircle(color = Color(0xFF38BDF8).copy(alpha = alpha * 0.75f), radius = 4f, center = Offset(10f, 8f))
            }

            ItemShape.FOUNTAIN_PEN -> {
                drawRoundRect(color = baseColor, topLeft = Offset(-18f, -4f), size = Size(28f, 8f), cornerRadius = CornerRadius(3f, 3f))
                val nib = Path().apply {
                    moveTo(10f, -4f)
                    lineTo(20f, 0f)
                    lineTo(10f, 4f)
                    close()
                }
                drawPath(nib, color = Color(0xFFF59E0B).copy(alpha = alpha))
                drawLine(color = Color(0xFFF59E0B).copy(alpha = alpha), start = Offset(-15f, -4f), end = Offset(-4f, -4f), strokeWidth = 2f)
            }

            ItemShape.LANTERN -> {
                drawArc(color = outline, startAngle = 180f, sweepAngle = 180f, useCenter = false, topLeft = Offset(-7f, -22f), size = Size(14f, 10f), style = Stroke(2f))
                drawRoundRect(color = baseColor, topLeft = Offset(-12f, -14f), size = Size(24f, 26f), cornerRadius = CornerRadius(6f, 6f))
                drawCircle(color = Color(0xFFFEF08A).copy(alpha = alpha * 0.85f), radius = 6f, center = Offset(0f, -1f))
                drawLine(color = outline, start = Offset(-12f, -7f), end = Offset(12f, -7f), strokeWidth = 1.6f)
                drawLine(color = outline, start = Offset(-12f, 5f), end = Offset(12f, 5f), strokeWidth = 1.6f)
            }

            ItemShape.ANCHOR -> {
                drawCircle(color = baseColor, radius = 4f, center = Offset(0f, -15f), style = Stroke(2.6f))
                drawLine(color = baseColor, start = Offset(0f, -11f), end = Offset(0f, 14f), strokeWidth = 4f, cap = StrokeCap.Round)
                drawLine(color = baseColor, start = Offset(-10f, -6f), end = Offset(10f, -6f), strokeWidth = 3.5f, cap = StrokeCap.Round)
                drawArc(
                    color = baseColor,
                    startAngle = 15f,
                    sweepAngle = 150f,
                    useCenter = false,
                    topLeft = Offset(-14f, -2f),
                    size = Size(28f, 18f),
                    style = Stroke(3.6f, cap = StrokeCap.Round)
                )
            }

            ItemShape.POSTCARD_STAMP -> {
                drawRoundRect(
                    color = Color(0xFFFEF9C3).copy(alpha = alpha),
                    topLeft = Offset(-17f, -13f),
                    size = Size(34f, 26f),
                    cornerRadius = CornerRadius(3f, 3f)
                )
                drawRoundRect(
                    color = baseColor,
                    topLeft = Offset(-17f, -13f),
                    size = Size(34f, 26f),
                    cornerRadius = CornerRadius(3f, 3f),
                    style = Stroke(2.4f)
                )
                // Star emblem inside golden stamp
                val star = Path()
                for (i in 0 until 10) {
                    val r = if (i % 2 == 0) 9f else 4f
                    val angle = (-90.0 + i * 36.0) * PI / 180.0
                    val px = (cos(angle) * r).toFloat()
                    val py = (sin(angle) * r).toFloat()
                    if (i == 0) star.moveTo(px, py) else star.lineTo(px, py)
                }
                star.close()
                drawPath(star, color = baseColor)
            }

            ItemShape.SUNGLASSES -> {
                drawRoundRect(color = baseColor, topLeft = Offset(-17f, -7f), size = Size(14f, 11f), cornerRadius = CornerRadius(3f, 3f))
                drawRoundRect(color = baseColor, topLeft = Offset(3f, -7f), size = Size(14f, 11f), cornerRadius = CornerRadius(3f, 3f))
                drawLine(color = baseColor, start = Offset(-3f, -4f), end = Offset(3f, -4f), strokeWidth = 2.6f)
                drawLine(color = Color(0xFF38BDF8).copy(alpha = alpha * 0.5f), start = Offset(-14f, -4f), end = Offset(-9f, 1f), strokeWidth = 1.6f)
                drawLine(color = Color(0xFF38BDF8).copy(alpha = alpha * 0.5f), start = Offset(6f, -4f), end = Offset(11f, 1f), strokeWidth = 1.6f)
            }

            ItemShape.MAGNIFIER -> {
                drawLine(color = baseColor, start = Offset(6f, 6f), end = Offset(17f, 17f), strokeWidth = 4.5f, cap = StrokeCap.Round)
                drawCircle(color = Color(0xFFE0F2FE).copy(alpha = alpha * 0.75f), radius = 11f, center = Offset(-3f, -3f))
                drawCircle(color = baseColor, radius = 11f, center = Offset(-3f, -3f), style = Stroke(3.2f))
            }

            ItemShape.BELL -> {
                val bell = Path().apply {
                    moveTo(0f, -14f)
                    quadraticTo(11f, -12f, 12f, 5f)
                    lineTo(15f, 10f)
                    lineTo(-15f, 10f)
                    lineTo(-12f, 5f)
                    quadraticTo(-11f, -12f, 0f, -14f)
                    close()
                }
                drawPath(bell, color = baseColor)
                drawPath(bell, color = outline, style = Stroke(1.8f))
                drawCircle(color = outline, radius = 3.5f, center = Offset(0f, 13f))
            }

            ItemShape.MAP_SCROLL -> {
                drawRoundRect(color = baseColor, topLeft = Offset(-15f, -11f), size = Size(30f, 22f), cornerRadius = CornerRadius(4f, 4f))
                drawRoundRect(color = outline, topLeft = Offset(-15f, -11f), size = Size(30f, 22f), cornerRadius = CornerRadius(4f, 4f), style = Stroke(1.6f))
                drawLine(color = Color(0xFFDC2626).copy(alpha = alpha), start = Offset(-8f, 3f), end = Offset(6f, -4f), strokeWidth = 2f)
                drawLine(color = outline, start = Offset(4f, -6f), end = Offset(10f, 0f), strokeWidth = 1.8f)
                drawLine(color = outline, start = Offset(10f, -6f), end = Offset(4f, 0f), strokeWidth = 1.8f)
            }
        }
    }
}
