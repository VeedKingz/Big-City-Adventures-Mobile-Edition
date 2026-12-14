export type DistrictTheme =
  | 'HARBOUR_SAILS'
  | 'BOTANIC_CONSERVATORY'
  | 'HERITAGE_CLOCKTOWER'
  | 'LANTERN_PIER';

export type ItemShape =
  | 'COMPASS'
  | 'KEY'
  | 'TEACUP'
  | 'SEASHELL'
  | 'ORIGAMI_CRANE'
  | 'POCKET_WATCH'
  | 'CAMERA'
  | 'BINOCULARS'
  | 'FOUNTAIN_PEN'
  | 'LANTERN'
  | 'ANCHOR'
  | 'POSTCARD_STAMP'
  | 'SUNGLASSES'
  | 'MAGNIFIER'
  | 'BELL'
  | 'MAP_SCROLL';

export interface HiddenObjectSpec {
  id: string;
  name: string;
  shape: ItemShape;
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  hitRadius?: number;
  tintHex: string;
  isGoldenBonus?: boolean;
}

export interface DistrictSpec {
  id: string;
  orderIndex: number;
  title: string;
  subtitle: string;
  theme: DistrictTheme;
  timeLimitSeconds: number;
  stampTitle: string;
  triviaFact: string;
  puzzleHint: string;
  accentColor: string;
  items: HiddenObjectSpec[];
}

export interface DistrictProgress {
  completed: boolean;
  stars: number;
  bestScore: number;
  bestTimeSeconds: number;
  goldenFound: boolean;
  stampEarned: boolean;
}

export const SCENE_WIDTH = 1200;
export const SCENE_HEIGHT = 800;

export const DISTRICTS: DistrictSpec[] = [
  {
    id: 'harbour_sails',
    orderIndex: 0,
    title: 'Harbour Sail Pavilion',
    subtitle: 'Morning Ferry Quay',
    theme: 'HARBOUR_SAILS',
    timeLimitSeconds: 180,
    stampTitle: 'Harbour Navigator',
    triviaFact:
      'Timber ferry wharves along coastal bays rely on cast-iron mooring bollards and brass compasses calibrated for tidal currents.',
    puzzleHint: 'Arrange the 4x4 Harbour Postcard tiles in ascending order from 1 to 15.',
    accentColor: '#0284C7',
    items: [
      { id: 'hs_compass', name: 'Brass Compass', shape: 'COMPASS', x: 210, y: 645, scale: 1, rotationDeg: -12, hitRadius: 44, tintHex: '#D97706' },
      { id: 'hs_shell', name: 'Spiral Seashell', shape: 'SEASHELL', x: 455, y: 705, scale: 1, rotationDeg: 18, hitRadius: 44, tintHex: '#FDE68A' },
      { id: 'hs_anchor', name: 'Harbour Anchor', shape: 'ANCHOR', x: 895, y: 620, scale: 1.05, rotationDeg: 8, hitRadius: 46, tintHex: '#334155' },
      { id: 'hs_key', name: 'Boathouse Key', shape: 'KEY', x: 650, y: 668, scale: 1, rotationDeg: -25, hitRadius: 44, tintHex: '#B45309' },
      { id: 'hs_binoculars', name: 'Deck Binoculars', shape: 'BINOCULARS', x: 130, y: 520, scale: 1, rotationDeg: 10, hitRadius: 46, tintHex: '#1E293B' },
      { id: 'hs_teacup', name: 'Pier Teacup', shape: 'TEACUP', x: 1040, y: 565, scale: 0.95, rotationDeg: 0, hitRadius: 44, tintHex: '#F8FAFC' },
      { id: 'hs_sunglasses', name: 'Sun Glasses', shape: 'SUNGLASSES', x: 345, y: 585, scale: 1, rotationDeg: -8, hitRadius: 44, tintHex: '#0F172A' },
      { id: 'hs_camera', name: 'Film Camera', shape: 'CAMERA', x: 770, y: 540, scale: 0.95, rotationDeg: 14, hitRadius: 44, tintHex: '#475569' },
      { id: 'hs_crane', name: 'Paper Sail Crane', shape: 'ORIGAMI_CRANE', x: 520, y: 470, scale: 0.95, rotationDeg: -10, hitRadius: 44, tintHex: '#E2E8F0' },
      { id: 'hs_bell', name: 'Ferry Bell', shape: 'BELL', x: 1085, y: 385, scale: 0.95, rotationDeg: 6, hitRadius: 44, tintHex: '#F59E0B' },
      { id: 'hs_golden', name: 'Golden Postcard Stamp', shape: 'POSTCARD_STAMP', x: 305, y: 325, scale: 1, rotationDeg: -6, hitRadius: 44, tintHex: '#FACC15', isGoldenBonus: true },
    ],
  },
  {
    id: 'botanic_conservatory',
    orderIndex: 1,
    title: 'Botanic Conservatory',
    subtitle: 'Glasshouse & Koi Terrace',
    theme: 'BOTANIC_CONSERVATORY',
    timeLimitSeconds: 180,
    stampTitle: 'Glasshouse Botanist',
    triviaFact:
      'Victorian-era iron glasshouses use arched glazing bars to collect morning condensation and shelter rare coastal ferns.',
    puzzleHint: 'Slide the Conservatory Postcard tiles into order to stamp your passport.',
    accentColor: '#0F766E',
    items: [
      { id: 'bc_magnifier', name: 'Botanist Lens', shape: 'MAGNIFIER', x: 240, y: 650, scale: 1, rotationDeg: 22, hitRadius: 44, tintHex: '#B45309' },
      { id: 'bc_teacup', name: 'Garden Teacup', shape: 'TEACUP', x: 580, y: 615, scale: 0.95, rotationDeg: -5, hitRadius: 44, tintHex: '#ECFEFF' },
      { id: 'bc_pen', name: 'Field Journal Pen', shape: 'FOUNTAIN_PEN', x: 835, y: 695, scale: 1, rotationDeg: -35, hitRadius: 44, tintHex: '#1E3A8A' },
      { id: 'bc_watch', name: 'Pocket Watch', shape: 'POCKET_WATCH', x: 425, y: 530, scale: 0.95, rotationDeg: 12, hitRadius: 44, tintHex: '#D97706' },
      { id: 'bc_crane', name: 'Origami Crane', shape: 'ORIGAMI_CRANE', x: 995, y: 520, scale: 0.95, rotationDeg: 8, hitRadius: 44, tintHex: '#F1F5F9' },
      { id: 'bc_key', name: 'Gatehouse Key', shape: 'KEY', x: 145, y: 465, scale: 1, rotationDeg: 15, hitRadius: 44, tintHex: '#A16207' },
      { id: 'bc_camera', name: 'Macro Camera', shape: 'CAMERA', x: 725, y: 495, scale: 0.95, rotationDeg: -12, hitRadius: 44, tintHex: '#334155' },
      { id: 'bc_map', name: 'Garden Map Scroll', shape: 'MAP_SCROLL', x: 1085, y: 665, scale: 1, rotationDeg: 18, hitRadius: 46, tintHex: '#FDE68A' },
      { id: 'bc_lantern', name: 'Glass Lantern', shape: 'LANTERN', x: 330, y: 360, scale: 0.95, rotationDeg: 0, hitRadius: 44, tintHex: '#0F766E' },
      { id: 'bc_shell', name: 'Fountain Shell', shape: 'SEASHELL', x: 610, y: 710, scale: 0.95, rotationDeg: -15, hitRadius: 44, tintHex: '#FED7AA' },
      { id: 'bc_golden', name: 'Golden Postcard Stamp', shape: 'POSTCARD_STAMP', x: 875, y: 320, scale: 1, rotationDeg: 9, hitRadius: 44, tintHex: '#FACC15', isGoldenBonus: true },
    ],
  },
  {
    id: 'heritage_clocktower',
    orderIndex: 2,
    title: 'Observatory Quarter',
    subtitle: 'Sandstone Clocktower Plaza',
    theme: 'HERITAGE_CLOCKTOWER',
    timeLimitSeconds: 190,
    stampTitle: 'Chronicle Keeper',
    triviaFact:
      'Coastal hilltop observatories historically dropped a time ball at 1:00 PM sharp so ships in the bay could synchronize marine chronometers.',
    puzzleHint: 'Complete the Observatory tile puzzle to unlock the Night Market Pier.',
    accentColor: '#D97706',
    items: [
      { id: 'hc_watch', name: 'Chronometer Watch', shape: 'POCKET_WATCH', x: 285, y: 625, scale: 1, rotationDeg: -10, hitRadius: 44, tintHex: '#D97706' },
      { id: 'hc_compass', name: 'Survey Compass', shape: 'COMPASS', x: 740, y: 660, scale: 1, rotationDeg: 16, hitRadius: 44, tintHex: '#B45309' },
      { id: 'hc_map', name: 'Star Chart Scroll', shape: 'MAP_SCROLL', x: 495, y: 690, scale: 1, rotationDeg: -14, hitRadius: 46, tintHex: '#FEF3C7' },
      { id: 'hc_binoculars', name: 'Brass Opera Glasses', shape: 'BINOCULARS', x: 1020, y: 595, scale: 1, rotationDeg: 6, hitRadius: 46, tintHex: '#451A03' },
      { id: 'hc_pen', name: 'Archivist Pen', shape: 'FOUNTAIN_PEN', x: 155, y: 680, scale: 1, rotationDeg: 25, hitRadius: 44, tintHex: '#1E293B' },
      { id: 'hc_bell', name: 'Tramway Bell', shape: 'BELL', x: 875, y: 450, scale: 0.95, rotationDeg: -8, hitRadius: 44, tintHex: '#F59E0B' },
      { id: 'hc_magnifier', name: 'Lens Loupe', shape: 'MAGNIFIER', x: 610, y: 520, scale: 0.95, rotationDeg: -20, hitRadius: 44, tintHex: '#78350F' },
      { id: 'hc_key', name: 'Belfry Key', shape: 'KEY', x: 415, y: 455, scale: 0.95, rotationDeg: 32, hitRadius: 44, tintHex: '#D97706' },
      { id: 'hc_sunglasses', name: 'Heritage Shades', shape: 'SUNGLASSES', x: 945, y: 690, scale: 1, rotationDeg: -6, hitRadius: 44, tintHex: '#1E293B' },
      { id: 'hc_lantern', name: 'Tram Lantern', shape: 'LANTERN', x: 230, y: 370, scale: 0.95, rotationDeg: 0, hitRadius: 44, tintHex: '#EA580C' },
      { id: 'hc_golden', name: 'Golden Postcard Stamp', shape: 'POSTCARD_STAMP', x: 600, y: 285, scale: 1, rotationDeg: -4, hitRadius: 44, tintHex: '#FACC15', isGoldenBonus: true },
    ],
  },
  {
    id: 'lantern_pier',
    orderIndex: 3,
    title: 'Night Market Pier',
    subtitle: 'Twilight Lantern Boardwalk',
    theme: 'LANTERN_PIER',
    timeLimitSeconds: 200,
    stampTitle: 'Twilight Voyager',
    triviaFact:
      'Harbourside night markets blend street brass bands, paper lanterns, and late-evening ferry arrivals beneath the waterfront skyline.',
    puzzleHint: 'Solve the final Lantern Pier postcard puzzle to complete your City Passport!',
    accentColor: '#4338CA',
    items: [
      { id: 'lp_lantern', name: 'Paper Lantern', shape: 'LANTERN', x: 260, y: 360, scale: 1, rotationDeg: 5, hitRadius: 44, tintHex: '#EF4444' },
      { id: 'lp_camera', name: 'Night Camera', shape: 'CAMERA', x: 470, y: 625, scale: 1, rotationDeg: -12, hitRadius: 44, tintHex: '#334155' },
      { id: 'lp_teacup', name: 'Spiced Chai Cup', shape: 'TEACUP', x: 710, y: 585, scale: 0.95, rotationDeg: 0, hitRadius: 44, tintHex: '#FEF08A' },
      { id: 'lp_crane', name: 'Festival Crane', shape: 'ORIGAMI_CRANE', x: 920, y: 495, scale: 0.95, rotationDeg: -15, hitRadius: 44, tintHex: '#FDA4AF' },
      { id: 'lp_anchor', name: 'Pier Cleat Anchor', shape: 'ANCHOR', x: 145, y: 675, scale: 1, rotationDeg: 12, hitRadius: 46, tintHex: '#64748B' },
      { id: 'lp_shell', name: 'Moonlight Shell', shape: 'SEASHELL', x: 1060, y: 700, scale: 1, rotationDeg: -18, hitRadius: 44, tintHex: '#FDE68A' },
      { id: 'lp_compass', name: 'Pocket Compass', shape: 'COMPASS', x: 830, y: 675, scale: 0.95, rotationDeg: 20, hitRadius: 44, tintHex: '#F59E0B' },
      { id: 'lp_watch', name: 'Midnight Watch', shape: 'POCKET_WATCH', x: 340, y: 695, scale: 0.95, rotationDeg: -20, hitRadius: 44, tintHex: '#FBBF24' },
      { id: 'lp_bell', name: 'Brass Stage Bell', shape: 'BELL', x: 595, y: 445, scale: 0.95, rotationDeg: 8, hitRadius: 44, tintHex: '#F59E0B' },
      { id: 'lp_map', name: 'Ferry Timetable', shape: 'MAP_SCROLL', x: 1020, y: 580, scale: 0.95, rotationDeg: 10, hitRadius: 46, tintHex: '#FEF3C7' },
      { id: 'lp_golden', name: 'Golden Postcard Stamp', shape: 'POSTCARD_STAMP', x: 755, y: 290, scale: 1, rotationDeg: 7, hitRadius: 44, tintHex: '#FACC15', isGoldenBonus: true },
    ],
  },
];

const STORAGE_KEY = 'big_city_adventures_mobile_v1';

export function loadProgressMap(): Record<string, DistrictProgress> {
  const empty: Record<string, DistrictProgress> = {};
  for (const d of DISTRICTS) {
    empty[d.id] = {
      completed: false,
      stars: 0,
      bestScore: 0,
      bestTimeSeconds: 0,
      goldenFound: false,
      stampEarned: false,
    };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Record<string, Partial<DistrictProgress>>;
    for (const d of DISTRICTS) {
      if (parsed[d.id]) {
        empty[d.id] = { ...empty[d.id], ...parsed[d.id] };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return empty;
}

export function saveProgressMap(map: Record<string, DistrictProgress>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage write errors
  }
}
