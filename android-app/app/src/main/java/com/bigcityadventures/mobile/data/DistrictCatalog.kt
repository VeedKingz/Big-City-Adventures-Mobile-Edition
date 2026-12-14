package com.bigcityadventures.mobile.data

import com.bigcityadventures.mobile.model.DistrictSpec
import com.bigcityadventures.mobile.model.DistrictTheme
import com.bigcityadventures.mobile.model.HiddenObjectSpec
import com.bigcityadventures.mobile.model.ItemShape

object DistrictCatalog {
    const val SCENE_WIDTH = 1200f
    const val SCENE_HEIGHT = 800f

    val districts: List<DistrictSpec> = listOf(
        DistrictSpec(
            id = "harbour_sails",
            orderIndex = 0,
            title = "Harbour Sail Pavilion",
            subtitle = "Morning Ferry Quay",
            theme = DistrictTheme.HARBOUR_SAILS,
            timeLimitSeconds = 180,
            stampTitle = "Harbour Navigator",
            triviaFact = "Timber ferry wharves along coastal bays often rely on cast-iron mooring bollards and brass compasses calibrated for tidal currents.",
            puzzleHint = "Arrange the 4x4 Harbour Postcard tiles in ascending order from 1 to 15.",
            items = listOf(
                HiddenObjectSpec("hs_compass", "Brass Compass", ItemShape.COMPASS, 210f, 645f, 1.0f, -12f, 44f, 0xFFD97706),
                HiddenObjectSpec("hs_shell", "Spiral Seashell", ItemShape.SEASHELL, 455f, 705f, 1.0f, 18f, 44f, 0xFFFDE68A),
                HiddenObjectSpec("hs_anchor", "Harbour Anchor", ItemShape.ANCHOR, 895f, 620f, 1.05f, 8f, 46f, 0xFF334155),
                HiddenObjectSpec("hs_key", "Boathouse Key", ItemShape.KEY, 650f, 668f, 1.0f, -25f, 44f, 0xFFB45309),
                HiddenObjectSpec("hs_binoculars", "Deck Binoculars", ItemShape.BINOCULARS, 130f, 520f, 1.0f, 10f, 46f, 0xFF1E293B),
                HiddenObjectSpec("hs_teacup", "Pier Teacup", ItemShape.TEACUP, 1040f, 565f, 0.95f, 0f, 44f, 0xFFF8FAFC),
                HiddenObjectSpec("hs_sunglasses", "Sun Glasses", ItemShape.SUNGLASSES, 345f, 585f, 1.0f, -8f, 44f, 0xFF0F172A),
                HiddenObjectSpec("hs_camera", "Film Camera", ItemShape.CAMERA, 770f, 540f, 0.95f, 14f, 44f, 0xFF475569),
                HiddenObjectSpec("hs_crane", "Paper Sail Crane", ItemShape.ORIGAMI_CRANE, 520f, 470f, 0.95f, -10f, 44f, 0xFFE2E8F0),
                HiddenObjectSpec("hs_bell", "Ferry Bell", ItemShape.BELL, 1085f, 385f, 0.95f, 6f, 44f, 0xFFF59E0B),
                HiddenObjectSpec("hs_golden", "Golden Postcard Stamp", ItemShape.POSTCARD_STAMP, 305f, 325f, 1.0f, -6f, 44f, 0xFFFACC15, isGoldenBonus = true)
            )
        ),
        DistrictSpec(
            id = "botanic_conservatory",
            orderIndex = 1,
            title = "Botanic Conservatory",
            subtitle = "Glasshouse & Koi Terrace",
            theme = DistrictTheme.BOTANIC_CONSERVATORY,
            timeLimitSeconds = 180,
            stampTitle = "Glasshouse Botanist",
            triviaFact = "Victorian-era iron glasshouses use arched glazing bars to collect morning condensation and shelter rare coastal ferns.",
            puzzleHint = "Slide the Conservatory Postcard tiles into order to stamp your passport.",
            items = listOf(
                HiddenObjectSpec("bc_magnifier", "Botanist Lens", ItemShape.MAGNIFIER, 240f, 650f, 1.0f, 22f, 44f, 0xFFB45309),
                HiddenObjectSpec("bc_teacup", "Garden Teacup", ItemShape.TEACUP, 580f, 615f, 0.95f, -5f, 44f, 0xFFECFEFF),
                HiddenObjectSpec("bc_pen", "Field Journal Pen", ItemShape.FOUNTAIN_PEN, 835f, 695f, 1.0f, -35f, 44f, 0xFF1E3A8A),
                HiddenObjectSpec("bc_watch", "Pocket Watch", ItemShape.POCKET_WATCH, 425f, 530f, 0.95f, 12f, 44f, 0xFFD97706),
                HiddenObjectSpec("bc_crane", "Origami Crane", ItemShape.ORIGAMI_CRANE, 995f, 520f, 0.95f, 8f, 44f, 0xFFF1F5F9),
                HiddenObjectSpec("bc_key", "Gatehouse Key", ItemShape.KEY, 145f, 465f, 1.0f, 15f, 44f, 0xFFA16207),
                HiddenObjectSpec("bc_camera", "Macro Camera", ItemShape.CAMERA, 725f, 495f, 0.95f, -12f, 44f, 0xFF334155),
                HiddenObjectSpec("bc_map", "Garden Map Scroll", ItemShape.MAP_SCROLL, 1085f, 665f, 1.0f, 18f, 46f, 0xFFFDE68A),
                HiddenObjectSpec("bc_lantern", "Glass Lantern", ItemShape.LANTERN, 330f, 360f, 0.95f, 0f, 44f, 0xFF0F766E),
                HiddenObjectSpec("bc_shell", "Fountain Shell", ItemShape.SEASHELL, 610f, 710f, 0.95f, -15f, 44f, 0xFFFED7AA),
                HiddenObjectSpec("bc_golden", "Golden Postcard Stamp", ItemShape.POSTCARD_STAMP, 875f, 320f, 1.0f, 9f, 44f, 0xFFFACC15, isGoldenBonus = true)
            )
        ),
        DistrictSpec(
            id = "heritage_clocktower",
            orderIndex = 2,
            title = "Observatory Quarter",
            subtitle = "Sandstone Clocktower Plaza",
            theme = DistrictTheme.HERITAGE_CLOCKTOWER,
            timeLimitSeconds = 190,
            stampTitle = "Chronicle Keeper",
            triviaFact = "Coastal hilltop observatories historically dropped a time ball at 1:00 PM sharp so ships in the bay could synchronize marine chronometers.",
            puzzleHint = "Complete the Observatory tile puzzle to unlock the Night Market Pier.",
            items = listOf(
                HiddenObjectSpec("hc_watch", "Chronometer Watch", ItemShape.POCKET_WATCH, 285f, 625f, 1.0f, -10f, 44f, 0xFFD97706),
                HiddenObjectSpec("hc_compass", "Survey Compass", ItemShape.COMPASS, 740f, 660f, 1.0f, 16f, 44f, 0xFFB45309),
                HiddenObjectSpec("hc_map", "Star Chart Scroll", ItemShape.MAP_SCROLL, 495f, 690f, 1.0f, -14f, 46f, 0xFFFEF3C7),
                HiddenObjectSpec("hc_binoculars", "Brass Opera Glasses", ItemShape.BINOCULARS, 1020f, 595f, 1.0f, 6f, 46f, 0xFF451A03),
                HiddenObjectSpec("hc_pen", "Archivist Pen", ItemShape.FOUNTAIN_PEN, 155f, 680f, 1.0f, 25f, 44f, 0xFF1E293B),
                HiddenObjectSpec("hc_bell", "Tramway Bell", ItemShape.BELL, 875f, 450f, 0.95f, -8f, 44f, 0xFFF59E0B),
                HiddenObjectSpec("hc_magnifier", "Lens Loupe", ItemShape.MAGNIFIER, 610f, 520f, 0.95f, -20f, 44f, 0xFF78350F),
                HiddenObjectSpec("hc_key", "Belfry Key", ItemShape.KEY, 415f, 455f, 0.95f, 32f, 44f, 0xFFD97706),
                HiddenObjectSpec("hc_sunglasses", "Heritage Shades", ItemShape.SUNGLASSES, 945f, 690f, 1.0f, -6f, 44f, 0xFF1E293B),
                HiddenObjectSpec("hc_lantern", "Tram Lantern", ItemShape.LANTERN, 230f, 370f, 0.95f, 0f, 44f, 0xFFEA580C),
                HiddenObjectSpec("hc_golden", "Golden Postcard Stamp", ItemShape.POSTCARD_STAMP, 600f, 285f, 1.0f, -4f, 44f, 0xFFFACC15, isGoldenBonus = true)
            )
        ),
        DistrictSpec(
            id = "lantern_pier",
            orderIndex = 3,
            title = "Night Market Pier",
            subtitle = "Twilight Lantern Boardwalk",
            theme = DistrictTheme.LANTERN_PIER,
            timeLimitSeconds = 200,
            stampTitle = "Twilight Voyager",
            triviaFact = "Harbourside night markets blend street brass bands, paper lanterns, and late-evening ferry arrivals beneath the waterfront skyline.",
            puzzleHint = "Solve the final Lantern Pier postcard puzzle to complete your City Passport!",
            items = listOf(
                HiddenObjectSpec("lp_lantern", "Paper Lantern", ItemShape.LANTERN, 260f, 360f, 1.0f, 5f, 44f, 0xFFEF4444),
                HiddenObjectSpec("lp_camera", "Night Camera", ItemShape.CAMERA, 470f, 625f, 1.0f, -12f, 44f, 0xFF334155),
                HiddenObjectSpec("lp_teacup", "Spiced Chai Cup", ItemShape.TEACUP, 710f, 585f, 0.95f, 0f, 44f, 0xFFFEF08A),
                HiddenObjectSpec("lp_crane", "Festival Crane", ItemShape.ORIGAMI_CRANE, 920f, 495f, 0.95f, -15f, 44f, 0xFFFDA4AF),
                HiddenObjectSpec("lp_anchor", "Pier Cleat Anchor", ItemShape.ANCHOR, 145f, 675f, 1.0f, 12f, 46f, 0xFF64748B),
                HiddenObjectSpec("lp_shell", "Moonlight Shell", ItemShape.SEASHELL, 1060f, 700f, 1.0f, -18f, 44f, 0xFFFDE68A),
                HiddenObjectSpec("lp_compass", "Pocket Compass", ItemShape.COMPASS, 830f, 675f, 0.95f, 20f, 44f, 0xFFF59E0B),
                HiddenObjectSpec("lp_watch", "Midnight Watch", ItemShape.POCKET_WATCH, 340f, 695f, 0.95f, -20f, 44f, 0xFFFBBF24),
                HiddenObjectSpec("lp_bell", "Brass Stage Bell", ItemShape.BELL, 595f, 445f, 0.95f, 8f, 44f, 0xFFF59E0B),
                HiddenObjectSpec("lp_map", "Ferry Timetable", ItemShape.MAP_SCROLL, 1020f, 580f, 0.95f, 10f, 46f, 0xFFFEF3C7),
                HiddenObjectSpec("lp_golden", "Golden Postcard Stamp", ItemShape.POSTCARD_STAMP, 755f, 290f, 1.0f, 7f, 44f, 0xFFFACC15, isGoldenBonus = true)
            )
        )
    )

    fun findById(id: String): DistrictSpec =
        districts.firstOrNull { it.id == id } ?: districts.first()
}
