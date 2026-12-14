package com.bigcityadventures.mobile.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.bigcityadventures.mobile.audio.SoundEffects
import com.bigcityadventures.mobile.data.DistrictCatalog
import com.bigcityadventures.mobile.ui.theme.HairlineBorder
import com.bigcityadventures.mobile.ui.theme.HarbourAmber
import com.bigcityadventures.mobile.ui.theme.HarbourNavy
import com.bigcityadventures.mobile.ui.theme.HarbourTeal
import com.bigcityadventures.mobile.ui.theme.MutedSlate
import kotlin.math.abs
import kotlin.random.Random

private fun createSolvableBoard(): List<Int> {
    val board = MutableList(16) { index -> if (index == 15) 0 else index + 1 }
    var emptyIdx = 15
    var prevIdx = -1
    repeat(80) {
        val row = emptyIdx / 4
        val col = emptyIdx % 4
        val neighbors = buildList {
            if (row > 0) add(emptyIdx - 4)
            if (row < 3) add(emptyIdx + 4)
            if (col > 0) add(emptyIdx - 1)
            if (col < 3) add(emptyIdx + 1)
        }.filter { it != prevIdx }
        val next = neighbors[Random.nextInt(neighbors.size)]
        board[emptyIdx] = board[next]
        board[next] = 0
        prevIdx = emptyIdx
        emptyIdx = next
    }
    return board
}

private fun isSolved(board: List<Int>): Boolean {
    for (i in 0 until 15) {
        if (board[i] != i + 1) return false
    }
    return board[15] == 0
}

@Composable
fun PuzzleScreen(
    districtId: String,
    soundEffects: SoundEffects,
    onBack: () -> Unit,
    onStampEarned: () -> Unit
) {
    val district = remember(districtId) { DistrictCatalog.findById(districtId) }
    var board by remember(districtId) { mutableStateOf(createSolvableBoard()) }
    var moves by remember(districtId) { mutableIntStateOf(0) }
    var solved by remember(districtId) { mutableStateOf(false) }
    val haptics = LocalHapticFeedback.current

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
    ) {
        // Top App Bar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(HarbourNavy)
                .padding(horizontal = 8.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                IconButton(onClick = onBack) {
                    Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = Color.White)
                }
                Column {
                    Text(
                        text = "${district.stampTitle} Stamp",
                        style = MaterialTheme.typography.titleMedium,
                        color = Color.White
                    )
                    Text(
                        text = "Moves: $moves",
                        style = MaterialTheme.typography.labelMedium,
                        color = Color(0xFFBAE6FD)
                    )
                }
            }
            IconButton(
                onClick = {
                    board = createSolvableBoard()
                    moves = 0
                    solved = false
                }
            ) {
                Icon(Icons.Rounded.Refresh, contentDescription = "Shuffle", tint = Color.White)
            }
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = district.puzzleHint,
                style = MaterialTheme.typography.bodyMedium,
                color = MutedSlate
            )

            // 4x4 Sliding Grid
            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .aspectRatio(1f),
                shape = RoundedCornerShape(18.dp),
                color = Color(0xFFE7E2D6)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(10.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    for (row in 0 until 4) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .weight(1f),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            for (col in 0 until 4) {
                                val idx = row * 4 + col
                                val tileValue = board[idx]
                                val isCorrectSlot = tileValue == idx + 1

                                if (tileValue == 0) {
                                    Box(
                                        modifier = Modifier
                                            .weight(1f)
                                            .fillMaxSize()
                                            .clip(RoundedCornerShape(12.dp))
                                            .background(Color(0xFFD6CFC0))
                                    )
                                } else {
                                    Box(
                                        modifier = Modifier
                                            .weight(1f)
                                            .fillMaxSize()
                                            .clip(RoundedCornerShape(12.dp))
                                            .background(if (isCorrectSlot) HarbourTeal else HarbourNavy)
                                            .border(
                                                1.dp,
                                                if (isCorrectSlot) Color(0xFF5EEAD4) else Color(0xFF334155),
                                                RoundedCornerShape(12.dp)
                                            )
                                            .clickable(enabled = !solved) {
                                                val emptyIdx = board.indexOf(0)
                                                val emptyRow = emptyIdx / 4
                                                val emptyCol = emptyIdx % 4
                                                val isAdjacent = abs(row - emptyRow) + abs(col - emptyCol) == 1
                                                if (isAdjacent) {
                                                    val next = board.toMutableList()
                                                    next[emptyIdx] = tileValue
                                                    next[idx] = 0
                                                    board = next
                                                    moves += 1
                                                    soundEffects.playFind()
                                                    haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                                                    if (isSolved(next)) {
                                                        solved = true
                                                        soundEffects.playWin()
                                                        onStampEarned()
                                                    }
                                                }
                                            },
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            text = tileValue.toString(),
                                            color = Color.White,
                                            fontSize = 24.sp,
                                            fontWeight = FontWeight.Bold
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }

            if (solved) {
                Surface(
                    modifier = Modifier
                        .fillMaxWidth()
                        .border(1.dp, HairlineBorder, RoundedCornerShape(16.dp)),
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface
                ) {
                    Column(
                        modifier = Modifier.padding(18.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = HarbourTeal)
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = "Passport Stamp Unlocked!",
                                style = MaterialTheme.typography.titleMedium,
                                color = HarbourTeal
                            )
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            text = "${district.stampTitle} solved in $moves moves.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MutedSlate
                        )
                        Spacer(modifier = Modifier.height(12.dp))
                        Button(
                            onClick = onBack,
                            modifier = Modifier.fillMaxWidth(),
                            colors = ButtonDefaults.buttonColors(containerColor = HarbourNavy)
                        ) {
                            Text("Return to City Map")
                        }
                    }
                }
            } else {
                OutlinedButton(
                    onClick = onBack,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Back to Tour Map")
                }
            }
        }
    }
}
