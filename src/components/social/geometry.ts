// Regions inside the captured settings page (CaptureMock), in em of the capture (62.8 × 37em).
// Same cells as RedactReel, measured from the capture's corner instead of the stage's.
export type Region = { x: number; y: number; w: number; h: number };
export const CAPTURE = { w: 62.8, h: 37 };
export const EMAIL: Region = { x: 21, y: 14.4, w: 15, h: 3.2 };
export const PHONE: Region = { x: 21, y: 20, w: 14.6, h: 3.2 };
export const KEY: Region = { x: 21, y: 25.6, w: 24.4, h: 3.2 };
