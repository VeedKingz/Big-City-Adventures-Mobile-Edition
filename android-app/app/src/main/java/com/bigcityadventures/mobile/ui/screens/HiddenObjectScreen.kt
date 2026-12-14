package com.bigcityadventures.mobile.ui.screens

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.calculatePan
import androidx.compose.foundation.gestures.calculateZoom
import androidx.compose.ui.input.pointer.positionChanged
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.CenterFocusStrong
import androidx.compose.material.icons.rounded.Extension
import androidx.compose.material.icons.rounded.Lightbulb
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.ZoomIn
import androidx.compose.material.icons.rounded.ZoomOut
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import com.bigcityadventures.mobile.audio.SoundEffects
import com.bigcityadventures.mobile.data.DistrictCatalog
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_HEIGHT
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_WIDTH
import com.bigcityadventures.mobile.ui.canvas.drawDistrictBackdrop
import com.bigcityadventures.mobile.ui.canvas.drawHiddenItem
import com.bigcityadventures.mobile.ui.theme.HairlineBorder
import com.bigcityadventures.mobile.ui.theme.HarbourAmber
import com.bigcityadventures.mobile.ui.theme.HarbourNavy
import com.bigcityadventures.mobile.ui.theme.HarbourTeal
import com.bigcityadventures.mobile.ui.theme.MutedSlate
import kotlinx.coroutines.delay
import java.util.Locale
import kotlin.math.hypot
import kotlin.math.min

private data class TapPulse(
    val x: Float,
    val y: Float,
    val isHit: Boolean
)

@Composable
fun HiddenObjectScreen(
    districtId: String,
    soundEffects: SoundEffects,
    onBack: () -> Unit,
    onOpenPuzzle: (String) -> Unit,
    onRunCompleted: (stars: Int, score: Int, elapsedSeconds: Int, goldenFound: Boolean) -> Unit
) {
    val district = remember(districtId) { DistrictCatalog.findById(districtId) }
    val primaryItems = remember(district) { district.items.filter { !it.isGoldenBonus } }
    val goldenItem = remember(district) { district.items.firstOrNull { it.isGoldenBonus } }

    var roundKey by remember { mutableIntStateOf(0) }
    val foundIds = remember(roundKey, districtId) { mutableStateListOf<String>() }
    var timeLeft by remember(roundKey, districtId) { mutableIntStateOf(district.timeLimitSeconds) }
    var score by remember(roundKey, districtId) { mutableIntStateOf(0) }
    var combo by remember(roundKey, districtId) { mutableIntStateOf(1) }
    var lastFindMs by remember(roundKey, districtId) { mutableStateOf(0L) }
    var hintsRemaining by remember(roundKey, districtId) { mutableIntStateOf(3) }
    var hintedItemId by remember(roundKey, districtId) { mutableStateOf<String?>(null) }
    var isPaused by remember(roundKey, districtId) { mutableStateOf(false) }
    var isGameOver by remember(roundKey, districtId) { mutableStateOf(false) }
    var isVictory by remember(roundKey, districtId) { mutableStateOf(false) }
    var feedbackBanner by remember(roundKey, districtId) { mutableStateOf<String?>(null) }
    var tapPulse by remember { mutableStateOf<TapPulse?>(null) }

    var zoom by remember(roundKey, districtId) { mutableFloatStateOf(1f) }
    var panX by remember(roundKey, districtId) { mutableFloatStateOf(0f) }
    var panY by remember(roundKey, districtId) { mutableFloatStateOf(0f) }
    var canvasSize by remember { mutableStateOf(IntSize(1, 1)) }

    val haptics = LocalHapticFeedback.current
    val activeTargets = remember(foundIds.size, primaryItems) {
        primaryItems.filter { it.id !in foundIds }.take(4)
    }
    val goldenFound = goldenItem != null && goldenItem.id in foundIds

    LaunchedEffect(roundKey, isPaused, isGameOver, isVictory) {
        while (!isPaused && !isGameOver && !isVictory) {
            delay(1000L)
            if (timeLeft > 0) {
                timeLeft -= 1
            } else {
                isGameOver = true
                soundEffects.playMiss()
            }
        }
    }

    LaunchedEffect(feedbackBanner) {
        if (feedbackBanner != null) {
            delay(1800L)
            feedbackBanner = null
        }
    }
    LaunchedEffect(tapPulse) {
        if (tapPulse != null) {
            delay(450L)
            tapPulse = null
        }
    }

    val infiniteTransition = rememberInfiniteTransition(label = "hintPulse")
    val hintPulse by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1000),
            repeatMode = RepeatMode.Restart
        ),
        label = "hintPulseFloat"
    )

    fun computeTransform(): Triple<Float, Float, Float> {
        val w = canvasSize.width.toFloat().coerceAtLeast(1f)
        val h = canvasSize.height.toFloat().coerceAtLeast(1f)
        val baseScale = min(w / SCENE_WIDTH, h / SCENE_HEIGHT)
        val totalScale = baseScale * zoom
        val originX = (w - SCENE_WIDTH * totalScale) / 2f + panX
        val originY = (h - SCENE_HEIGHT * totalScale) / 2f + panY
        return Triple(totalScale, originX, originY)
    }

    fun clampPan(newPanX: Float, newPanY: Float, targetZoom: Float): Pair<Float, Float> {
        val w = canvasSize.width.toFloat().coerceAtLeast(1f)
        val h = canvasSize.height.toFloat().coerceAtLeast(1f)
        val baseScale = min(w / SCENE_WIDTH, h / SCENE_HEIGHT)
        val totalScale = baseScale * targetZoom
        val maxOffsetX = ((SCENE_WIDTH * totalScale - w).coerceAtLeast(0f) / 2f) + 80f
        val maxOffsetY = ((SCENE_HEIGHT * totalScale - h).coerceAtLeast(0f) / 2f) + 80f
        return newPanX.coerceIn(-maxOffsetX, maxOffsetX) to newPanY.coerceIn(-maxOffsetY, maxOffsetY)
    }

    fun handleCanvasTap(tapOffset: Offset) {
        if (isPaused || isGameOver || isVictory) return
        val (totalScale, originX, originY) = computeTransform()
        val worldX = (tapOffset.x - originX) / totalScale
        val worldY = (tapOffset.y - originY) / totalScale
        if (worldX < 0f || worldX > SCENE_WIDTH || worldY < 0f || worldY > SCENE_HEIGHT) return

        val currentActiveTargets = primaryItems.filter { it.id !in foundIds }.take(4)
        val clickable = currentActiveTargets + listOfNotNull(goldenItem?.takeIf { it.id !in foundIds })
        val hit = clickable
            .map { item ->
                item to hypot((worldX - item.x).toDouble(), (worldY - item.y).toDouble()).toFloat()
            }
            .filter { (item, dist) -> dist <= maxOf(item.hitRadius, 62f) }
            .minByOrNull { (_, dist) -> dist }
            ?.first

        if (hit != null) {
            foundIds.add(hit.id)
            if (hintedItemId == hit.id) hintedItemId = null
            val now = System.currentTimeMillis()
            combo = if (now - lastFindMs <= 6500L) (combo + 1).coerceAtMost(4) else 1
            lastFindMs = now

            val gained = if (hit.isGoldenBonus) 300 else 100 * combo
            score += gained
            feedbackBanner = if (hit.isGoldenBonus) {
                soundEffects.playGolden()
                "Golden Stamp! +$gained"
            } else {
                soundEffects.playFind()
                if (combo > 1) "${hit.name} · x$combo (+$gained)" else "${hit.name} (+$gained)"
            }
            haptics.performHapticFeedback(HapticFeedbackType.LongPress)
            tapPulse = TapPulse(hit.x, hit.y, isHit = true)

            val allPrimaryFound = primaryItems.all { it.id in foundIds }
            if (allPrimaryFound) {
                val finalScore = score + timeLeft * 5
                score = finalScore
                val elapsed = district.timeLimitSeconds - timeLeft
                val stars = when {
                    timeLeft >= district.timeLimitSeconds * 0.5f -> 3
                    timeLeft >= district.timeLimitSeconds * 0.25f -> 2
                    else -> 1
                }
                isVictory = true
                soundEffects.playWin()
                onRunCompleted(stars, finalScore, elapsed, goldenItem?.id in foundIds)
            }
        } else {
            timeLeft = (timeLeft - 5).coerceAtLeast(0)
            combo = 1
            feedbackBanner = "Missed! -5s"
            soundEffects.playMiss()
            tapPulse = TapPulse(worldX, worldY, isHit = false)
        }
    }

    // Horizontal Split: Left Panoramic Scene + Right Side Quest Panel
    Row(
        modifier = Modifier
            .fillMaxSize()
            .background(HarbourNavy)
    ) {
        // Scene Canvas Area
        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxHeight()
                .background(Color(0xFF0F172A))
                .clipToBounds()
                .onSizeChanged { canvasSize = it }
        ) {
            Canvas(
                modifier = Modifier
                    .fillMaxSize()
                    .pointerInput(roundKey, districtId, canvasSize) {
                        awaitEachGesture {
                            val down = awaitFirstDown(requireUnconsumed = false)
                            if (isPaused || isGameOver || isVictory) return@awaitEachGesture
                            var totalDrag = 0f
                            var wasMultiTouch = false
                            var lastPos = down.position

                            while (true) {
                                val event = awaitPointerEvent()
                                val pressed = event.changes.filter { it.pressed }
                                if (pressed.size >= 2) {
                                    wasMultiTouch = true
                                    val gestureZoom = event.calculateZoom()
                                    val pan = event.calculatePan()
                                    val nextZoom = (zoom * gestureZoom).coerceIn(1f, 2.8f)
                                    val (cx, cy) = clampPan(panX + pan.x, panY + pan.y, nextZoom)
                                    zoom = nextZoom
                                    panX = cx
                                    panY = cy
                                    event.changes.forEach { if (it.positionChanged()) it.consume() }
                                } else if (pressed.size == 1) {
                                    val p = pressed.first()
                                    val delta = p.position - lastPos
                                    totalDrag += hypot(delta.x.toDouble(), delta.y.toDouble()).toFloat()
                                    lastPos = p.position
                                    if (totalDrag > 18f && !wasMultiTouch) {
                                        val (cx, cy) = clampPan(panX + delta.x, panY + delta.y, zoom)
                                        panX = cx
                                        panY = cy
                                        p.consume()
                                    }
                                } else {
                                    if (!wasMultiTouch && totalDrag <= 22f) {
                                        val releasePos = event.changes.firstOrNull()?.position ?: lastPos
                                        handleCanvasTap(releasePos)
                                    }
                                    break
                                }
                            }
                        }
                    }
            ) {
                val (totalScale, originX, originY) = computeTransform()
                withTransform({
                    translate(left = originX, top = originY)
                    scale(scaleX = totalScale, scaleY = totalScale, pivot = Offset.Zero)
                }) {
                    drawDistrictBackdrop(district.theme)
                    district.items.forEach { item ->
                        drawHiddenItem(
                            item = item,
                            isFound = item.id in foundIds,
                            isHinted = hintedItemId == item.id,
                            hintPulse = hintPulse
                        )
                    }
                    tapPulse?.let { pulse ->
                        drawCircle(
                            color = if (pulse.isHit) Color(0xFF10B981) else Color(0xFFEF4444),
                            radius = 36f,
                            center = Offset(pulse.x, pulse.y),
                            style = Stroke(width = 4f)
                        )
                    }
                }
            }

            // Zoom Controls (top-right inside scene)
            Row(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(10.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                ZoomControlButton(Icons.Rounded.ZoomIn, "Zoom In") {
                    zoom = (zoom + 0.4f).coerceAtMost(2.8f)
                }
                ZoomControlButton(Icons.Rounded.ZoomOut, "Zoom Out") {
                    val nextZoom = (zoom - 0.4f).coerceAtLeast(1f)
                    val (cx, cy) = clampPan(panX, panY, nextZoom)
                    zoom = nextZoom
                    panX = cx
                    panY = cy
                }
                ZoomControlButton(Icons.Rounded.CenterFocusStrong, "Reset View") {
                    zoom = 1f
                    panX = 0f
                    panY = 0f
                }
            }

            feedbackBanner?.let { msg ->
                Surface(
                    modifier = Modifier
                        .align(Alignment.TopCenter)
                        .padding(top = 12.dp),
                    shape = RoundedCornerShape(10.dp),
                    color = Color(0xE60F172A)
                ) {
                    Text(
                        text = msg,
                        color = Color.White,
                        style = MaterialTheme.typography.labelMedium,
                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                    )
                }
            }

            if (isPaused || isGameOver || isVictory) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Color(0xB30F172A)),
                    contentAlignment = Alignment.Center
                ) {
                    Surface(
                        modifier = Modifier
                            .width(420.dp)
                            .padding(16.dp),
                        shape = RoundedCornerShape(20.dp),
                        color = MaterialTheme.colorScheme.surface
                    ) {
                        Column(
                            modifier = Modifier.padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            when {
                                isVictory -> {
                                    val stars = when {
                                        timeLeft >= district.timeLimitSeconds * 0.5f -> 3
                                        timeLeft >= district.timeLimitSeconds * 0.25f -> 2
                                        else -> 1
                                    }
                                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                        for (i in 1..3) {
                                            Icon(
                                                imageVector = Icons.Rounded.Star,
                                                contentDescription = null,
                                                modifier = Modifier.size(30.dp),
                                                tint = if (i <= stars) HarbourAmber else Color(0xFFCBD5E1)
                                            )
                                        }
                                    }
                                    Spacer(modifier = Modifier.height(8.dp))
                                    Text("District Complete!", style = MaterialTheme.typography.titleLarge)
                                    Text(
                                        text = "Score: $score${if (goldenFound) " · Golden Stamp Found" else ""}",
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = HarbourTeal,
                                        fontWeight = FontWeight.SemiBold
                                    )
                                    Spacer(modifier = Modifier.height(8.dp))
                                    Text(district.triviaFact, style = MaterialTheme.typography.bodyMedium, color = MutedSlate)
                                    Spacer(modifier = Modifier.height(14.dp))
                                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                        Button(
                                            onClick = { onOpenPuzzle(district.id) },
                                            modifier = Modifier.weight(1f),
                                            colors = ButtonDefaults.buttonColors(containerColor = HarbourTeal)
                                        ) {
                                            Icon(Icons.Rounded.Extension, contentDescription = null, modifier = Modifier.size(16.dp))
                                            Spacer(modifier = Modifier.width(6.dp))
                                            Text("Puzzle")
                                        }
                                        OutlinedButton(
                                            onClick = { roundKey += 1 },
                                            modifier = Modifier.weight(1f)
                                        ) {
                                            Icon(Icons.Rounded.Refresh, contentDescription = null, modifier = Modifier.size(16.dp))
                                            Spacer(modifier = Modifier.width(6.dp))
                                            Text("Replay")
                                        }
                                    }
                                }

                                isGameOver -> {
                                    Text("Time Expired", style = MaterialTheme.typography.titleLarge)
                                    Spacer(modifier = Modifier.height(8.dp))
                                    Text("Pinch to zoom in on props or use Hint when stuck.", style = MaterialTheme.typography.bodyMedium, color = MutedSlate)
                                    Spacer(modifier = Modifier.height(14.dp))
                                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                        Button(
                                            onClick = { roundKey += 1 },
                                            modifier = Modifier.weight(1f),
                                            colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy)
                                        ) {
                                            Text("Try Again")
                                        }
                                        OutlinedButton(onClick = onBack, modifier = Modifier.weight(1f)) {
                                            Text("Main Menu")
                                        }
                                    }
                                }

                                else -> {
                                    Text("Game Paused", style = MaterialTheme.typography.titleLarge)
                                    Spacer(modifier = Modifier.height(14.dp))
                                    Button(
                                        onClick = { isPaused = false },
                                        modifier = Modifier.fillMaxWidth(),
                                        colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy)
                                    ) {
                                        Text("Resume")
                                    }
                                    Spacer(modifier = Modifier.height(8.dp))
                                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                        OutlinedButton(onClick = { roundKey += 1 }, modifier = Modifier.weight(1f)) {
                                            Text("Restart")
                                        }
                                        OutlinedButton(onClick = onBack, modifier = Modifier.weight(1f)) {
                                            Text("Main Menu")
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // Right Side Quest & Controls Sidebar (Horizontal Mobile Ergonomics)
        Surface(
            modifier = Modifier
                .width(230.dp)
                .fillMaxHeight(),
            color = Color(0xFFFAF5E8)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .border(1.dp, HairlineBorder)
                    .padding(12.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        IconButton(onClick = onBack, modifier = Modifier.size(36.dp)) {
                            Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = HarbourNavy)
                        }
                        val mins = timeLeft / 60
                        val secs = timeLeft % 60
                        Text(
                            text = String.format(Locale.US, "%d:%02d", mins, secs),
                            style = MaterialTheme.typography.titleMedium,
                            color = if (timeLeft <= 25) Color(0xFFDC2626) else HarbourNavy,
                            fontWeight = FontWeight.Bold
                        )
                        IconButton(onClick = { isPaused = !isPaused }, modifier = Modifier.size(36.dp)) {
                            Icon(
                                imageVector = if (isPaused) Icons.Rounded.PlayArrow else Icons.Rounded.Pause,
                                contentDescription = "Pause",
                                tint = HarbourNavy
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = district.title,
                        style = MaterialTheme.typography.titleMedium,
                        color = HarbourNavy,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = "${foundIds.count { id -> primaryItems.any { it.id == id } }}/${primaryItems.size} found · $score pts",
                        style = MaterialTheme.typography.labelMedium,
                        color = MutedSlate
                    )
                }

                // 4 Active Target Cards
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = if (goldenFound) "Golden Stamp Collected" else "Bonus: Golden Stamp",
                        style = MaterialTheme.typography.labelMedium,
                        color = if (goldenFound) HarbourTeal else HarbourAmber,
                        fontWeight = FontWeight.SemiBold
                    )
                    activeTargets.forEach { target ->
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(10.dp))
                                .background(if (hintedItemId == target.id) Color(0xFFFEF3C7) else Color.White)
                                .border(
                                    1.dp,
                                    if (hintedItemId == target.id) HarbourAmber else HairlineBorder,
                                    RoundedCornerShape(10.dp)
                                )
                                .padding(horizontal = 10.dp, vertical = 9.dp)
                        ) {
                            Text(
                                text = target.name,
                                style = MaterialTheme.typography.labelMedium,
                                color = HarbourNavy,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }

                Button(
                    onClick = {
                        if (hintsRemaining > 0 && activeTargets.isNotEmpty()) {
                            val nextTarget = activeTargets.first()
                            hintedItemId = nextTarget.id
                            hintsRemaining -= 1
                            soundEffects.playHint()
                            val (cx, cy) = clampPan(
                                (SCENE_WIDTH / 2f - nextTarget.x) * 0.6f,
                                (SCENE_HEIGHT / 2f - nextTarget.y) * 0.6f,
                                zoom
                            )
                            panX = cx
                            panY = cy
                        }
                    },
                    enabled = hintsRemaining > 0 && activeTargets.isNotEmpty() && !isPaused && !isVictory && !isGameOver,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(containerColor = HarbourAmber),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Icon(Icons.Rounded.Lightbulb, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Hint ($hintsRemaining)")
                }
            }
        }
    }
}

@Composable
private fun ZoomControlButton(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    description: String,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier.size(38.dp),
        shape = CircleShape,
        color = Color(0xCC0F172A)
    ) {
        IconButton(onClick = onClick) {
            Icon(imageVector = icon, contentDescription = description, tint = Color.White, modifier = Modifier.size(18.dp))
        }
    }
}
