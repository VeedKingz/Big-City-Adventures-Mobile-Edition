package com.bigcityadventures.mobile.audio

import android.content.Context
import android.media.MediaPlayer
import com.bigcityadventures.mobile.R

enum class MusicTrack {
    MENU,
    GAME
}

class MusicPlayer(private val context: Context) {
    private var player: MediaPlayer? = null
    private var currentTrack: MusicTrack? = null
    var enabled: Boolean = true
        private set

    fun setEnabled(isEnabled: Boolean) {
        enabled = isEnabled
        if (!isEnabled) {
            runCatching {
                if (player?.isPlaying == true) {
                    player?.pause()
                }
            }
        } else {
            val target = currentTrack ?: MusicTrack.MENU
            if (player == null) {
                play(target)
            } else {
                runCatching {
                    if (player?.isPlaying == false) {
                        player?.start()
                    }
                }
            }
        }
    }

    fun play(track: MusicTrack) {
        if (currentTrack == track && player != null) {
            if (enabled) {
                runCatching {
                    if (player?.isPlaying == false) player?.start()
                }
            }
            return
        }

        currentTrack = track
        releasePlayerOnly()

        val resId = when (track) {
            MusicTrack.MENU -> R.raw.menu_theme
            MusicTrack.GAME -> R.raw.game_theme
        }

        runCatching {
            player = MediaPlayer.create(context.applicationContext, resId)?.apply {
                isLooping = true
                setVolume(0.42f, 0.42f)
                if (enabled) {
                    start()
                }
            }
        }
    }

    fun onAppPause() {
        runCatching {
            if (player?.isPlaying == true) {
                player?.pause()
            }
        }
    }

    fun onAppResume() {
        if (!enabled) return
        runCatching {
            if (player != null && player?.isPlaying == false) {
                player?.start()
            }
        }
    }

    private fun releasePlayerOnly() {
        runCatching {
            player?.stop()
        }
        runCatching {
            player?.release()
        }
        player = null
    }

    fun release() {
        releasePlayerOnly()
        currentTrack = null
    }
}
