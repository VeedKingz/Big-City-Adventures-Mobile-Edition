package com.bigcityadventures.mobile.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Extension
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.Place
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.VolumeOff
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bigcityadventures.mobile.R
import com.bigcityadventures.mobile.data.DistrictCatalog
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_HEIGHT
import com.bigcityadventures.mobile.data.DistrictCatalog.SCENE_WIDTH
import com.bigcityadventures.mobile.model.DistrictProgress
import com.bigcityadventures.mobile.model.DistrictSpec
import com.bigcityadventures.mobile.model.DistrictTheme
import com.bigcityadventures.mobile.ui.canvas.drawDistrictBackdrop
import com.bigcityadventures.mobile.ui.theme.HarbourAmber
import com.bigcityadventures.mobile.ui.theme.HarbourNavy
import com.bigcityadventures.mobile.ui.theme.HarbourTeal
import com.bigcityadventures.mobile.ui.theme.MutedSlate
import kotlin.math.max

@Composable
fun HomeScreen(
    progressMap: Map<String, DistrictProgress>,
    soundEnabled: Boolean,
    onToggleSound: () -> Unit,
    onOpenDistrict: (String) -> Unit,
    onOpenPuzzle: (String) -> Unit,
    onOpenPassport: () -> Unit
) {
    val totalStars = progressMap.values.sumOf { it.stars }
    val maxStars = DistrictCatalog.districts.size * 3
    val stampsCount = progressMap.values.count { it.stampEarned }

    val defaultStop = remember(progressMap) {
        DistrictCatalog.districts.firstOrNull { d ->
            val unlocked = d.orderIndex == 0 ||
                (progressMap[DistrictCatalog.districts[d.orderIndex - 1].id]?.stampEarned == true)
            unlocked && (progressMap[d.id]?.stampEarned != true)
        } ?: DistrictCatalog.districts.first()
    }
    val defaultProgress = progressMap[defaultStop.id] ?: DistrictProgress()
    val defaultNeedsPuzzle = defaultProgress.completed && !defaultProgress.stampEarned
    var showMapSelect by remember { mutableStateOf(false) }

    Box(modifier = Modifier.fillMaxSize()) {
        // Atmospheric illustrated game backdrop
        Canvas(modifier = Modifier.fillMaxSize()) {
            val scale = max(size.width / SCENE_WIDTH, size.height / SCENE_HEIGHT)
            val ox = (size.width - SCENE_WIDTH * scale) / 2f
            val oy = (size.height - SCENE_HEIGHT * scale) / 2f
            withTransform({
                translate(ox, oy)
                scale(scale, scale)
            }) {
                drawDistrictBackdrop(DistrictTheme.HARBOUR_SAILS)
            }
            drawRect(
                brush = Brush.horizontalGradient(
                    colors = listOf(
                        Color(0xD90E293B),
                        Color(0xBF0E293B),
                        Color(0xCC1E1B4B)
                    )
                )
            )
        }

        if (!showMapSelect) {
            // Classic Horizontal Game Title Screen
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 28.dp, vertical = 20.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(28.dp)
            ) {
                // Left: Framed Game Logo Emblem
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight(),
                    contentAlignment = Alignment.Center
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.game_logo),
                        contentDescription = "Big City Adventures: Mobile Edition",
                        contentScale = ContentScale.Fit,
                        modifier = Modifier
                            .fillMaxHeight(0.9f)
                            .aspectRatio(1f)
                            .clip(RoundedCornerShape(22.dp))
                            .border(3.dp, Color(0xFFF59E0B), RoundedCornerShape(22.dp))
                    )
                }

                // Right: Game Main Menu Plaque
                Surface(
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight(0.9f),
                    shape = RoundedCornerShape(22.dp),
                    color = Color(0xEBFAF5E8)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxSize()
                            .border(2.dp, Color(0xFFD97706), RoundedCornerShape(22.dp))
                            .padding(22.dp),
                        verticalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column {
                            Text(
                                text = "MAIN MENU",
                                fontSize = 12.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF9A3412)
                            )
                            Text(
                                text = "Ready for Departure",
                                style = MaterialTheme.typography.titleLarge,
                                color = HarbourNavy
                            )
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = if (defaultNeedsPuzzle) {
                                    "Next: ${defaultStop.title} Puzzle · Stars $totalStars/$maxStars · Stamps $stampsCount/${DistrictCatalog.districts.size}"
                                } else {
                                    "Next Stop: ${defaultStop.title} · Stars $totalStars/$maxStars · Stamps $stampsCount/${DistrictCatalog.districts.size}"
                                },
                                style = MaterialTheme.typography.labelMedium,
                                color = MutedSlate
                            )
                        }

                        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Button(
                                onClick = {
                                    if (defaultNeedsPuzzle) {
                                        onOpenPuzzle(defaultStop.id)
                                    } else {
                                        onOpenDistrict(defaultStop.id)
                                    }
                                },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(50.dp),
                                shape = RoundedCornerShape(14.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFB91C1C))
                            ) {
                                Icon(Icons.Rounded.PlayArrow, contentDescription = null)
                                Spacer(modifier = Modifier.width(8.dp))
                                Text(
                                    if (defaultNeedsPuzzle) "PLAY STAMP PUZZLE" else "PLAY ADVENTURE",
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 15.sp
                                )
                            }

                            Button(
                                onClick = { showMapSelect = true },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(46.dp),
                                shape = RoundedCornerShape(14.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy)
                            ) {
                                Icon(Icons.Rounded.Place, contentDescription = null)
                                Spacer(modifier = Modifier.width(8.dp))
                                Text("SELECT DISTRICT", fontWeight = FontWeight.SemiBold)
                            }

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                OutlinedButton(
                                    onClick = onOpenPassport,
                                    modifier = Modifier
                                        .weight(1f)
                                        .height(44.dp),
                                    shape = RoundedCornerShape(12.dp)
                                ) {
                                    Icon(Icons.Rounded.MenuBook, contentDescription = null, modifier = Modifier.size(18.dp))
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Text("PASSPORT")
                                }

                                OutlinedButton(
                                    onClick = onToggleSound,
                                    modifier = Modifier
                                        .weight(1f)
                                        .height(44.dp),
                                    shape = RoundedCornerShape(12.dp)
                                ) {
                                    Icon(
                                        imageVector = if (soundEnabled) Icons.Rounded.VolumeUp else Icons.Rounded.VolumeOff,
                                        contentDescription = null,
                                        modifier = Modifier.size(18.dp)
                                    )
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Text(if (soundEnabled) "SOUND ON" else "MUTED")
                                }
                            }
                        }
                    }
                }
            }
        } else {
            // Horizontal District Map Carousel
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 24.dp, vertical = 18.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = "Select City District",
                            style = MaterialTheme.typography.headlineMedium,
                            color = Color.White
                        )
                        Text(
                            text = "Stars $totalStars/$maxStars · Stamps $stampsCount/${DistrictCatalog.districts.size}",
                            style = MaterialTheme.typography.labelMedium,
                            color = Color(0xFFFDE68A)
                        )
                    }
                    OutlinedButton(
                        onClick = { showMapSelect = false },
                        colors = ButtonDefaults.outlinedButtonColors(contentColor = Color.White)
                    ) {
                        Text("Back to Title")
                    }
                }

                LazyRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f),
                    contentPadding = PaddingValues(vertical = 14.dp),
                    horizontalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    itemsIndexed(DistrictCatalog.districts) { index, district ->
                        val progress = progressMap[district.id] ?: DistrictProgress()
                        val unlocked = index == 0 ||
                            (progressMap[DistrictCatalog.districts[index - 1].id]?.stampEarned == true)
                        HorizontalDistrictCard(
                            district = district,
                            progress = progress,
                            unlocked = unlocked,
                            onPlayScene = { onOpenDistrict(district.id) },
                            onPlayPuzzle = { onOpenPuzzle(district.id) }
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun HorizontalDistrictCard(
    district: DistrictSpec,
    progress: DistrictProgress,
    unlocked: Boolean,
    onPlayScene: () -> Unit,
    onPlayPuzzle: () -> Unit
) {
    Surface(
        modifier = Modifier
            .width(270.dp)
            .fillMaxHeight()
            .border(2.dp, if (unlocked) Color(0xFFF59E0B) else Color(0xFF475569), RoundedCornerShape(18.dp))
            .clip(RoundedCornerShape(18.dp))
            .clickable(enabled = unlocked, onClick = onPlayScene),
        color = Color(0xF5FAF5E8)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "STOP ${district.orderIndex + 1}",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (unlocked) HarbourAmber else MutedSlate
                    )
                    Row {
                        for (i in 1..3) {
                            Icon(
                                imageVector = Icons.Rounded.Star,
                                contentDescription = null,
                                modifier = Modifier.size(16.dp),
                                tint = if (i <= progress.stars) HarbourAmber else Color(0xFFCBD5E1)
                            )
                        }
                    }
                }
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    text = district.title,
                    style = MaterialTheme.typography.titleMedium,
                    color = if (unlocked) HarbourNavy else MutedSlate,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = district.subtitle,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MutedSlate,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }

            if (!unlocked) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Rounded.Lock, contentDescription = null, tint = MutedSlate, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Complete previous puzzle", style = MaterialTheme.typography.labelMedium, color = MutedSlate)
                }
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    if (progress.completed) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            Text("Best ${progress.bestScore}", style = MaterialTheme.typography.labelMedium, color = HarbourNavy)
                            if (progress.stampEarned) {
                                Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = HarbourTeal, modifier = Modifier.size(14.dp))
                            }
                        }
                    }
                    Button(
                        onClick = onPlayScene,
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy),
                        shape = RoundedCornerShape(10.dp)
                    ) {
                        Icon(Icons.Rounded.PlayArrow, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(if (progress.completed) "Replay" else "Explore")
                    }
                    if (progress.completed) {
                        OutlinedButton(
                            onClick = onPlayPuzzle,
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(10.dp)
                        ) {
                            Icon(Icons.Rounded.Extension, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Stamp Puzzle")
                        }
                    }
                }
            }
        }
    }
}
