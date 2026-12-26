/**
 * The camera and garment path. One entry per story position (see store.chapter).
 * x and y are fractions of the half viewport, h is a fraction of viewport height.
 * Tweak these numbers to restage a chapter.
 */
export type Pose = { x: number; y: number; h: number; ry: number; rz: number; o: number };
export type Frame = { camZ: number; hero: Pose; wind: number; curve: number; rings: number; dark: number };

/** Distance at which poses are measured. */
export const VIEW_DISTANCE = 4.4;
/** Depth of each garment in the capsule fly-through: Midnight, Stone, Moss. */
export const DEPTHS = [0, -3.2, -6.4];

const pose = (x: number, y: number, h: number, ry = 0, rz = 0, o = 1): Pose => ({ x, y, h, ry, rz, o });

export const DESKTOP: Frame[] = [
  { camZ: 5.0, hero: pose(0.02, 0.03, 0.82), wind: 0.035, curve: 0.16, rings: 1, dark: 0 },
  { camZ: 4.4, hero: pose(-0.42, 0, 0.78, 0.42), wind: 0.045, curve: 0.24, rings: 1, dark: 0 },
  { camZ: 4.4, hero: pose(0.42, 0, 0.74, -0.3), wind: 0.045, curve: 0.2, rings: 0.3, dark: 0 },
  { camZ: 1.2, hero: pose(0.42, 0, 0.74, -0.5), wind: 0.055, curve: 0.2, rings: 0, dark: 0 },
  { camZ: -2.0, hero: pose(0.42, 0, 0.74, -0.5), wind: 0.055, curve: 0.2, rings: 0, dark: 0 },
  { camZ: 4.0, hero: pose(0.48, -0.04, 0.82, -0.28, 0.04), wind: 0.11, curve: 0.26, rings: 0.15, dark: 1 },
  { camZ: 4.8, hero: pose(0.05, 2.7, 0.7, 0.3, -0.2, 0.9), wind: 0.07, curve: 0.2, rings: 0, dark: 0 },
];

/** Narrow screens: garment centred in the upper half, text below. */
export const MOBILE: Frame[] = DESKTOP.map((f, i) => ({
  ...f,
  hero: {
    ...f.hero,
    x: 0,
    y: i === 6 ? 2.7 : i === 5 ? 0.42 : i === 0 ? 0.26 : 0.4,
    h: i === 0 ? 0.42 : 0.4,
    ry: f.hero.ry * 0.7,
  },
}));
