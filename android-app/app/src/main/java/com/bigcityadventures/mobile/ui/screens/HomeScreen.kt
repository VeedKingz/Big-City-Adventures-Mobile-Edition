package com.bigcityadventures.mobile.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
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
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.bigcityadventures.mobile.data.DistrictCatalog
import com.bigcityadventures.mobile.model.DistrictProgress
import com.bigcityadventures.mobile.model.DistrictSpec
import com.bigcityadventures.mobile.model.DistrictTheme
import com.bigcityadventures.mobile.ui.theme.HairlineBorder
import com.bigcityadventures.mobile.ui.theme.HarbourAmber
import com.bigcityadventures.mobile.ui.theme.HarbourNavy
import com.bigcityadventures.mobile.ui.theme.HarbourTeal
import com.bigcityadventures.mobile.ui.theme.MutedSlate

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

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        // Header Banner
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.verticalGradient(
                        colors = listOf(HarbourNavy, Color(0xFF164E63))
                    )
                )
                .padding(horizontal = 20.dp, vertical = 22.dp)
        ) {
            Column {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Big City Adventures",
                            style = MaterialTheme.typography.headlineMedium,
                            color = Color.White
                        )
                        Text(
                            text = "Mobile Edition",
                            style = MaterialTheme.typography.labelMedium,
                            color = Color(0xFFFDE68A),
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        IconButton(onClick = onToggleSound) {
                            Icon(
                                imageVector = if (soundEnabled) Icons.Rounded.VolumeUp else Icons.Rounded.VolumeOff,
                                contentDescription = "Toggle sound",
                                tint = Color.White
                            )
                        }
                        IconButton(onClick = onOpenPassport) {
                            Icon(
                                imageVector = Icons.Rounded.MenuBook,
                                contentDescription = "Open Passport",
                                tint = Color(0xFFFDE68A)
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    SummaryStatTile(
                        label = "Stars",
                        value = "$totalStars / $maxStars",
                        modifier = Modifier.weight(1f)
                    )
                    SummaryStatTile(
                        label = "Stamps",
                        value = "$stampsCount / ${DistrictCatalog.districts.size}",
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }

        // District Tour List
        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            item {
                Text(
                    text = "City Tour Itinerary",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onBackground,
                    modifier = Modifier.padding(bottom = 2.dp)
                )
            }

            itemsIndexed(DistrictCatalog.districts) { index, district ->
                val progress = progressMap[district.id] ?: DistrictProgress()
                val unlocked = index == 0 || (progressMap[DistrictCatalog.districts[index - 1].id]?.completed == true)
                DistrictCard(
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

@Composable
private fun SummaryStatTile(
    label: String,
    value: String,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(12.dp))
            .background(Color.White.copy(alpha = 0.12f))
            .padding(horizontal = 14.dp, vertical = 10.dp)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = Color(0xFFBAE6FD)
        )
        Text(
            text = value,
            style = MaterialTheme.typography.titleLarge,
            color = Color.White
        )
    }
}

@Composable
private fun DistrictCard(
    district: DistrictSpec,
    progress: DistrictProgress,
    unlocked: Boolean,
    onPlayScene: () -> Unit,
    onPlayPuzzle: () -> Unit
) {
    val accentColor = when (district.theme) {
        DistrictTheme.HARBOUR_SAILS -> Color(0xFF0284C7)
        DistrictTheme.BOTANIC_CONSERVATORY -> HarbourTeal
        DistrictTheme.HERITAGE_CLOCKTOWER -> HarbourAmber
        DistrictTheme.LANTERN_PIER -> Color(0xFF4338CA)
    }

    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .border(1.dp, HairlineBorder, RoundedCornerShape(16.dp))
            .clip(RoundedCornerShape(16.dp))
            .clickable(enabled = unlocked, onClick = onPlayScene),
        color = MaterialTheme.colorScheme.surface
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier.weight(1f)
                ) {
                    Box(
                        modifier = Modifier
                            .size(44.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .background(if (unlocked) accentColor.copy(alpha = 0.14f) else Color(0xFFE2E8F0)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = if (unlocked) Icons.Rounded.Place else Icons.Rounded.Lock,
                            contentDescription = null,
                            tint = if (unlocked) accentColor else MutedSlate
                        )
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text(
                            text = "${district.orderIndex + 1}. ${district.title}",
                            style = MaterialTheme.typography.titleMedium,
                            color = if (unlocked) MaterialTheme.colorScheme.onSurface else MutedSlate,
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
                }

                // Star row
                Row(horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                    for (starIndex in 1..3) {
                        Icon(
                            imageVector = Icons.Rounded.Star,
                            contentDescription = null,
                            modifier = Modifier.size(18.dp),
                            tint = if (starIndex <= progress.stars) HarbourAmber else Color(0xFFCBD5E1)
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            if (!unlocked) {
                Text(
                    text = "Complete the previous district to unlock this stop.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MutedSlate
                )
            } else {
                if (progress.completed) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        modifier = Modifier.padding(bottom = 10.dp)
                    ) {
                        Text(
                            text = "Best Score: ${progress.bestScore}",
                            style = MaterialTheme.typography.labelMedium,
                            color = HarbourNavy
                        )
                        Text(
                            text = "·",
                            style = MaterialTheme.typography.labelMedium,
                            color = MutedSlate
                        )
                        Text(
                            text = if (progress.stampEarned) "Stamp Earned" else "Stamp Available",
                            style = MaterialTheme.typography.labelMedium,
                            color = if (progress.stampEarned) HarbourTeal else HarbourAmber
                        )
                        if (progress.stampEarned) {
                            Icon(
                                imageVector = Icons.Rounded.CheckCircle,
                                contentDescription = null,
                                tint = HarbourTeal,
                                modifier = Modifier.size(15.dp)
                            )
                        }
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Button(
                        onClick = onPlayScene,
                        modifier = Modifier.weight(1f),
                        colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy),
                        shape = RoundedCornerShape(10.dp)
                    ) {
                        Icon(Icons.Rounded.PlayArrow, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(if (progress.completed) "Replay Hunt" else "Explore Scene")
                    }

                    if (progress.completed) {
                        OutlinedButton(
                            onClick = onPlayPuzzle,
                            shape = RoundedCornerShape(10.dp)
                        ) {
                            Icon(Icons.Rounded.Extension, contentDescription = null, modifier = Modifier.size(18.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Puzzle")
                        }
                    }
                }
            }
        }
    }
}
