package com.bigcityadventures.mobile.audio

import android.media.AudioManager
import android.media.ToneGenerator

class SoundEffects {
    private var generator: ToneGenerator? = runCatching {
        ToneGenerator(AudioManager.STREAM_MUSIC, 65)
    }.getOrNull()

    var enabled: Boolean = true

    fun playFind() {
        if (!enabled) return
        runCatching { generator?.startTone(ToneGenerator.TONE_PROP_ACK, 110) }
    }

    fun playGolden() {
        if (!enabled) return
        runCatching { generator?.startTone(ToneGenerator.TONE_PROP_BEEP2, 220) }
    }

    fun playHint() {
        if (!enabled) return
        runCatching { generator?.startTone(ToneGenerator.TONE_PROP_PROMPT, 140) }
    }

    fun playMiss() {
        if (!enabled) return
        runCatching { generator?.startTone(ToneGenerator.TONE_PROP_NACK, 95) }
    }

    fun playWin() {
        if (!enabled) return
        runCatching { generator?.startTone(ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD, 260) }
    }

    fun release() {
        runCatching { generator?.release() }
        generator = null
    }
}
