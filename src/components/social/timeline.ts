// Shared by SocialReel.vue (picture) and scripts/record-social.mjs (sound), so cuts and sounds
// line up. Times in seconds.
export const FPS = 60;
export const DURATION = 17.5;

export const FORMATS = {
  tall: { width: 1080, height: 1350 },
  wide: { width: 1920, height: 1080 },
};

// [time, sound]. The recorder synthesises each one; see scripts/record-social.mjs.
export const CUES = [
  [0.0, "alert"], [0.42, "alert"], [0.66, "alert"],
  [2.5, "whoosh"],
  [3.05, "click"], [3.15, "whoosh-short"], [4.1, "slam"],
  [4.95, "whoosh-short"], [5.85, "crunch"], [5.95, "crunch"], [6.05, "crunch"], [6.15, "crunch"],
  [6.55, "whoosh-short"], [7.4, "swell"],
  [8.3, "whoosh-short"], [9.25, "click"], [9.3, "chime"],
  [10.0, "whoosh"], [10.4, "swipe"],
  [10.95, "key"], [11.0, "key"], [11.05, "key"], [11.1, "key"],
  [11.3, "pop"], [12.3, "click"], [12.45, "pop"],
  [13.75, "whoosh"], [13.95, "impact"],
];
// The beat runs under the product shots and stops for the end card.
export const BEAT = { from: 2.5, to: 13.75, every: 0.5 };
