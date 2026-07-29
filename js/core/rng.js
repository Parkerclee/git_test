/* Seeded PRNG — mulberry32 */

(function (global) {
  'use strict';

  const RNG = {};

  /**
   * Mulberry32 — fast, seeded PRNG that produces deterministic sequences
   * Seed should be a 32-bit integer. Same seed always produces same sequence.
   */
  RNG.mulberry32 = function (seed) {
    return function () {
      let t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /**
   * Create a seeded RNG from a string (e.g., playerId + caseId)
   */
  RNG.seed = function (str) {
    const numericSeed = Util.hash(str) >>> 0; // Ensure 32-bit unsigned
    return RNG.mulberry32(numericSeed);
  };

  /**
   * Convenience: return a seeded RNG bound to a specific seed
   */
  RNG.create = function (seed) {
    if (typeof seed === 'string') {
      seed = Util.hash(seed) >>> 0;
    }
    return RNG.mulberry32(seed);
  };

  global.RNG = RNG;
})(window);
