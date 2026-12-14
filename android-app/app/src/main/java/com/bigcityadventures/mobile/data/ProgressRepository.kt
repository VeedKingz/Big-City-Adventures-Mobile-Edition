package com.bigcityadventures.mobile.data

import android.content.Context
import com.bigcityadventures.mobile.model.DistrictProgress

class ProgressRepository(context: Context) {
    private val prefs = context.getSharedPreferences("big_city_adventures_prefs", Context.MODE_PRIVATE)

    fun loadAll(): Map<String, DistrictProgress> {
        return DistrictCatalog.districts.associate { district ->
            district.id to loadDistrict(district.id)
        }
    }

    fun loadDistrict(districtId: String): DistrictProgress {
        return DistrictProgress(
            completed = prefs.getBoolean("${districtId}_completed", false),
            stars = prefs.getInt("${districtId}_stars", 0),
            bestScore = prefs.getInt("${districtId}_bestScore", 0),
            bestTimeSeconds = prefs.getInt("${districtId}_bestTime", 0),
            goldenFound = prefs.getBoolean("${districtId}_golden", false),
            stampEarned = prefs.getBoolean("${districtId}_stamp", false)
        )
    }

    fun saveHiddenObjectRun(
        districtId: String,
        stars: Int,
        score: Int,
        elapsedSeconds: Int,
        goldenFound: Boolean
    ) {
        val current = loadDistrict(districtId)
        val bestTime = if (current.bestTimeSeconds == 0) {
            elapsedSeconds
        } else {
            minOf(current.bestTimeSeconds, elapsedSeconds)
        }
        prefs.edit()
            .putBoolean("${districtId}_completed", true)
            .putInt("${districtId}_stars", maxOf(current.stars, stars))
            .putInt("${districtId}_bestScore", maxOf(current.bestScore, score))
            .putInt("${districtId}_bestTime", bestTime)
            .putBoolean("${districtId}_golden", current.goldenFound || goldenFound)
            .apply()
    }

    fun markStampEarned(districtId: String) {
        prefs.edit()
            .putBoolean("${districtId}_stamp", true)
            .apply()
    }

    fun isSoundEnabled(): Boolean = prefs.getBoolean("sound_enabled", true)

    fun setSoundEnabled(enabled: Boolean) {
        prefs.edit().putBoolean("sound_enabled", enabled).apply()
    }

    fun resetAll() {
        prefs.edit().clear().apply()
    }
}
