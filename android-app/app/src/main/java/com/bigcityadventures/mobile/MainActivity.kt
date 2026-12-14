package com.bigcityadventures.mobile

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import com.bigcityadventures.mobile.audio.MusicPlayer
import com.bigcityadventures.mobile.audio.MusicTrack
import com.bigcityadventures.mobile.audio.SoundEffects
import com.bigcityadventures.mobile.data.ProgressRepository
import com.bigcityadventures.mobile.model.AppDestination
import com.bigcityadventures.mobile.ui.screens.HiddenObjectScreen
import com.bigcityadventures.mobile.ui.screens.HomeScreen
import com.bigcityadventures.mobile.ui.screens.PassportScreen
import com.bigcityadventures.mobile.ui.screens.PuzzleScreen
import com.bigcityadventures.mobile.ui.theme.BigCityAdventuresTheme

class MainActivity : ComponentActivity() {
    private var musicPlayer: MusicPlayer? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }

        val progressRepo = ProgressRepository(applicationContext)
        val initialSound = progressRepo.isSoundEnabled()
        val soundEffects = SoundEffects().apply {
            enabled = initialSound
        }
        val bgm = MusicPlayer(applicationContext).apply {
            setEnabled(initialSound)
        }
        musicPlayer = bgm

        setContent {
            BigCityAdventuresTheme {
                var destination by remember { mutableStateOf<AppDestination>(AppDestination.Home) }
                var progressMap by remember { mutableStateOf(progressRepo.loadAll()) }
                var soundEnabled by remember { mutableStateOf(initialSound) }

                LaunchedEffect(destination) {
                    val track = when (destination) {
                        AppDestination.Home, AppDestination.Passport -> MusicTrack.MENU
                        is AppDestination.HiddenObject, is AppDestination.StampPuzzle -> MusicTrack.GAME
                    }
                    bgm.play(track)
                }

                DisposableEffect(Unit) {
                    onDispose {
                        soundEffects.release()
                        bgm.release()
                    }
                }

                BackHandler(enabled = destination != AppDestination.Home) {
                    destination = AppDestination.Home
                }

                Surface(modifier = Modifier.fillMaxSize()) {
                    when (val dest = destination) {
                        AppDestination.Home -> HomeScreen(
                            progressMap = progressMap,
                            soundEnabled = soundEnabled,
                            onToggleSound = {
                                soundEnabled = !soundEnabled
                                soundEffects.enabled = soundEnabled
                                bgm.setEnabled(soundEnabled)
                                progressRepo.setSoundEnabled(soundEnabled)
                            },
                            onOpenDistrict = { districtId ->
                                destination = AppDestination.HiddenObject(districtId)
                            },
                            onOpenPuzzle = { districtId ->
                                destination = AppDestination.StampPuzzle(districtId)
                            },
                            onOpenPassport = {
                                destination = AppDestination.Passport
                            }
                        )

                        is AppDestination.HiddenObject -> HiddenObjectScreen(
                            districtId = dest.districtId,
                            soundEffects = soundEffects,
                            onBack = { destination = AppDestination.Home },
                            onOpenPuzzle = { districtId ->
                                destination = AppDestination.StampPuzzle(districtId)
                            },
                            onRunCompleted = { stars, score, elapsed, goldenFound ->
                                progressRepo.saveHiddenObjectRun(
                                    districtId = dest.districtId,
                                    stars = stars,
                                    score = score,
                                    elapsedSeconds = elapsed,
                                    goldenFound = goldenFound
                                )
                                progressMap = progressRepo.loadAll()
                            }
                        )

                        is AppDestination.StampPuzzle -> PuzzleScreen(
                            districtId = dest.districtId,
                            soundEffects = soundEffects,
                            onBack = { destination = AppDestination.Home },
                            onStampEarned = {
                                progressRepo.markStampEarned(dest.districtId)
                                progressMap = progressRepo.loadAll()
                            }
                        )

                        AppDestination.Passport -> PassportScreen(
                            progressMap = progressMap,
                            onBack = { destination = AppDestination.Home },
                            onResetProgress = {
                                progressRepo.resetAll()
                                progressMap = progressRepo.loadAll()
                            }
                        )
                    }
                }
            }
        }
    }

    override fun onPause() {
        super.onPause()
        musicPlayer?.onAppPause()
    }

    override fun onResume() {
        super.onResume()
        musicPlayer?.onAppResume()
    }
}
