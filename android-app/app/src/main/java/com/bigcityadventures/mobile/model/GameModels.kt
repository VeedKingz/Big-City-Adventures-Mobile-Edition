package com.bigcityadventures.mobile.model

enum class DistrictTheme {
    HARBOUR_SAILS,
    BOTANIC_CONSERVATORY,
    HERITAGE_CLOCKTOWER,
    LANTERN_PIER
}

enum class ItemShape {
    COMPASS,
    KEY,
    TEACUP,
    SEASHELL,
    ORIGAMI_CRANE,
    POCKET_WATCH,
    CAMERA,
    BINOCULARS,
    FOUNTAIN_PEN,
    LANTERN,
    ANCHOR,
    POSTCARD_STAMP,
    SUNGLASSES,
    MAGNIFIER,
    BELL,
    MAP_SCROLL
}

data class HiddenObjectSpec(
    val id: String,
    val name: String,
    val shape: ItemShape,
    val x: Float,
    val y: Float,
    val scale: Float = 1f,
    val rotationDeg: Float = 0f,
    val hitRadius: Float = 44f,
    val tintHex: Long,
    val isGoldenBonus: Boolean = false
)

data class DistrictSpec(
    val id: String,
    val orderIndex: Int,
    val title: String,
    val subtitle: String,
    val theme: DistrictTheme,
    val timeLimitSeconds: Int,
    val stampTitle: String,
    val triviaFact: String,
    val puzzleHint: String,
    val items: List<HiddenObjectSpec>
)

data class DistrictProgress(
    val completed: Boolean = false,
    val stars: Int = 0,
    val bestScore: Int = 0,
    val bestTimeSeconds: Int = 0,
    val goldenFound: Boolean = false,
    val stampEarned: Boolean = false
)

sealed class AppDestination {
    data object Home : AppDestination()
    data class HiddenObject(val districtId: String) : AppDestination()
    data class StampPuzzle(val districtId: String) : AppDestination()
    data object Passport : AppDestination()
}
