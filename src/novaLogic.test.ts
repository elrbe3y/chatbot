import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INTRO_POSE,
  PRODUCT_POSE,
  clamp,
  easeInOutCubic,
  computePoseForScroll,
  isQuoteFaceMode,
  getRailOffsetPercent,
  wrapIndex,
  formatPadIndex,
} from './novaLogic';

test('easeInOutCubic handles boundaries and midpoint', () => {
  assert.equal(easeInOutCubic(-0.5), 0);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
  assert.equal(easeInOutCubic(2), 1);
});

test('computePoseForScroll blends between Intro and Product and clamps at Reviews', () => {
  const intro = computePoseForScroll(0, 1440);
  assert.equal(intro.camZ, INTRO_POSE.camZ);
  assert.equal(intro.headRoll, INTRO_POSE.headRoll);

  const product = computePoseForScroll(1, 1440);
  assert.equal(product.camZ, PRODUCT_POSE.camZ);
  assert.equal(product.headRoll, 0);

  const reviews = computePoseForScroll(2, 1440);
  assert.deepEqual(reviews, product);

  const mobileIntro = computePoseForScroll(0, 390);
  assert.equal(mobileIntro.camZ, INTRO_POSE.camZ * 1.25);
});

test('isQuoteFaceMode triggers above smoothed p 1.55', () => {
  assert.equal(isQuoteFaceMode(1.5), false);
  assert.equal(isQuoteFaceMode(1.55), false);
  assert.equal(isQuoteFaceMode(1.56), true);
  assert.equal(isQuoteFaceMode(2.0), true);
});

test('getRailOffsetPercent maps sections to 0%, 31%, 62%', () => {
  assert.equal(getRailOffsetPercent(0), 0);
  assert.equal(getRailOffsetPercent(1), 31);
  assert.equal(getRailOffsetPercent(2), 62);
});

test('wrapIndex and formatPadIndex cycle cleanly', () => {
  assert.equal(wrapIndex(0, -1, 3), 2);
  assert.equal(wrapIndex(2, 1, 3), 0);
  assert.equal(formatPadIndex(0), '01');
  assert.equal(formatPadIndex(2), '03');
  assert.equal(clamp(5, 0, 2), 2);
});
