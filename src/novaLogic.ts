export interface CameraRigPose {
  camZ: number;
  camY: number;
  lookY: number;
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
}

export const INTRO_POSE: CameraRigPose = {
  camZ: 11.6,
  camY: 1.1,
  lookY: 0.55,
  bodyYaw: -0.42,
  headYaw: -0.6,
  headPitch: 0.16,
  headRoll: 0.22,
};

export const PRODUCT_POSE: CameraRigPose = {
  camZ: 6.9,
  camY: 1.95,
  lookY: 1.72,
  bodyYaw: -0.2,
  headYaw: -0.06,
  headPitch: 0.04,
  headRoll: 0,
};

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes the blended 3D camera + robot pose from normalized scroll progress p in [0, 2]
 * and viewport width.
 */
export function computePoseForScroll(p: number, viewportWidth: number): CameraRigPose {
  const clamped = clamp(p, 0, 2);
  const blend = clamped <= 1 ? easeInOutCubic(clamped) : 1;
  const mobileScale = viewportWidth <= 900 ? 1.25 : 1;

  return {
    camZ: lerp(INTRO_POSE.camZ, PRODUCT_POSE.camZ, blend) * mobileScale,
    camY: lerp(INTRO_POSE.camY, PRODUCT_POSE.camY, blend),
    lookY: lerp(INTRO_POSE.lookY, PRODUCT_POSE.lookY, blend),
    bodyYaw: lerp(INTRO_POSE.bodyYaw, PRODUCT_POSE.bodyYaw, blend),
    headYaw: lerp(INTRO_POSE.headYaw, PRODUCT_POSE.headYaw, blend),
    headPitch: lerp(INTRO_POSE.headPitch, PRODUCT_POSE.headPitch, blend),
    headRoll: lerp(INTRO_POSE.headRoll, PRODUCT_POSE.headRoll, blend),
  };
}

export function isQuoteFaceMode(smoothedP: number): boolean {
  return smoothedP > 1.55;
}

export function getRailOffsetPercent(sectionIndex: number): number {
  if (sectionIndex <= 0) return 0;
  if (sectionIndex === 1) return 31;
  return 62;
}

export function wrapIndex(index: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return ((index + delta) % length + length) % length;
}

export function formatPadIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}
