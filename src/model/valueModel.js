// Era multipliers — older eras had lower pace, less data, and different
// competition. We bump up older players slightly to account for this.
const ERA_MULTIPLIERS = {
  "1960s–70s": 1.08,
  "1970s–80s": 1.05,
  "1980s–90s": 1.03,
  "2000s":     1.01,
  "Modern":    1.00,
}

// These weights control how much each stat contributes to the final score.
// They add up to 1.0 (100%). You can tune these later in the UI.
const DEFAULT_WEIGHTS = {
  bpm:       0.30,  // overall impact per 100 possessions — most important
  vorp:      0.25,  // career value above replacement — rewards longevity
  ws_per48:  0.25,  // efficiency per 48 minutes — rewards consistency
  ts_pct:    0.20,  // scoring efficiency — rewards smart shot selection
}

// These are the realistic min/max ranges for each stat across all eras.
// We use them to convert raw numbers into 0–100 scores.
const STAT_RANGES = {
  bpm:      { min: 3.0,  max: 12.0 },
  vorp:     { min: 50.0, max: 150.0 },
  ws_per48: { min: 0.15, max: 0.28 },
  ts_pct:   { min: 0.50, max: 0.65 },
}

// Converts a raw stat value into a 0–100 score using the ranges above.
// A player at the max gets 100, at the min gets 0.
function normalize(value, min, max) {
  const clamped = Math.min(Math.max(value, min), max)
  return ((clamped - min) / (max - min)) * 100
}

// The main function — takes a player object and returns their value score.
export function calculateValueScore(player, weights = DEFAULT_WEIGHTS) {
  const { stats, era } = player

  // Normalize each stat to a 0–100 scale
  const scores = {
    bpm:      normalize(stats.bpm,      STAT_RANGES.bpm.min,      STAT_RANGES.bpm.max),
    vorp:     normalize(stats.vorp,     STAT_RANGES.vorp.min,     STAT_RANGES.vorp.max),
    ws_per48: normalize(stats.ws_per48, STAT_RANGES.ws_per48.min, STAT_RANGES.ws_per48.max),
    ts_pct:   normalize(stats.ts_pct,   STAT_RANGES.ts_pct.min,   STAT_RANGES.ts_pct.max),
  }

  // Multiply each normalized score by its weight and sum them up
  const raw =
    scores.bpm      * weights.bpm +
    scores.vorp     * weights.vorp +
    scores.ws_per48 * weights.ws_per48 +
    scores.ts_pct   * weights.ts_pct

  // Apply the era multiplier
  const eraMultiplier = ERA_MULTIPLIERS[era] ?? 1.00
  const final = Math.min(raw * eraMultiplier, 99.9)

  // Also return the individual dimension scores for the radar chart
  return {
    score: parseFloat(final.toFixed(1)),
    dimensions: {
      scoring:     parseFloat(normalize(stats.pts,      15, 32).toFixed(1)),
      playmaking:  parseFloat(normalize(stats.ast,       2, 12).toFixed(1)),
      defense:     parseFloat(normalize(stats.dbpm,     -1,  4).toFixed(1)),
      rebounding:  parseFloat(normalize(stats.reb,       2, 23).toFixed(1)),
      efficiency:  parseFloat(normalize(stats.ts_pct, 0.50, 0.65).toFixed(1)),
    }
  }
}

// Runs the model on every player and returns them sorted best to worst.
export function rankAllPlayers(players, weights = DEFAULT_WEIGHTS) {
  return players
    .map(player => ({
      ...player,
      result: calculateValueScore(player, weights)
    }))
    .sort((a, b) => b.result.score - a.result.score)
    .map((player, index) => ({
      ...player,
      rank: index + 1
    }))
}