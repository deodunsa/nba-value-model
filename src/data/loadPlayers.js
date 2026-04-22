import Papa from "papaparse"

function getEra(lastSeason) {
  if (lastSeason >= 2010) return "Modern"
  if (lastSeason >= 1994) return "2000s"
  if (lastSeason >= 1980) return "1980s–90s"
  if (lastSeason >= 1970) return "1970s–80s"
  return "1960s–70s"
}

function fetchCSV(filename) {
  return new Promise((resolve, reject) => {
    Papa.parse(`/${filename}`, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: results => resolve(results.data),
      error: err => reject(err)
    })
  })
}

function safe(val) {
  const n = parseFloat(val)
  return isNaN(n) ? 0 : n
}

export async function loadPlayers() {
  const [advanced, perGame] = await Promise.all([
    fetchCSV("Player Advanced.csv"),
    fetchCSV("Player Per Game.csv")
  ])

  // Build per game lookup keyed by player_id + season for accuracy
  const perGameMap = {}
  perGame.forEach(row => {
    const key = `${row.player_id}_${row.season}`
    perGameMap[key] = row
  })

  const playerMap = {}

  advanced.forEach(row => {
    const name = row.player
    if (!name) return

    const season = parseInt(row.season)
    if (isNaN(season)) return

    const bpm   = safe(row.bpm)
    const vorp  = safe(row.vorp)
    const ws    = safe(row.ws)
    const tsPct = safe(row.ts_percent)
    const ws48  = safe(row.ws_48)
    const obpm  = safe(row.obpm)
    const dbpm  = safe(row.dbpm)

    if (!playerMap[name]) {
      playerMap[name] = {
        name,
        position: row.pos || "?",
        firstSeason: season,
        lastSeason: season,
        totalVorp: 0,
        totalWs: 0,
        seasons: 0,
        bestBpm: bpm,
        bestTs: tsPct || 0.5,
        bestWs48: ws48 || 0.1,
        bestObpm: obpm,
        bestDbpm: dbpm,
        pts: 0, reb: 0, ast: 0,
      }
    }

    const p = playerMap[name]
    p.lastSeason  = Math.max(p.lastSeason, season)
    p.firstSeason = Math.min(p.firstSeason, season)
    p.totalVorp  += vorp
    p.totalWs    += ws
    p.seasons    += 1
    p.bestBpm     = Math.max(p.bestBpm, bpm)
    p.bestObpm    = Math.max(p.bestObpm, obpm)
    p.bestDbpm    = Math.max(p.bestDbpm, dbpm)
    if (tsPct > 0) p.bestTs   = Math.max(p.bestTs,   tsPct)
    if (ws48  > 0) p.bestWs48 = Math.max(p.bestWs48, ws48)

    // Look up per game stats using player_id + season
    const pg = perGameMap[`${row.player_id}_${row.season}`]
    if (pg) {
      const pts = safe(pg.pts_per_game)
      const reb = safe(pg.trb_per_game)
      const ast = safe(pg.ast_per_game)
      if (pts > 0) p.pts = Math.max(p.pts, pts)
      if (reb > 0) p.reb = Math.max(p.reb, reb)
      if (ast > 0) p.ast = Math.max(p.ast, ast)
    }
  })

  return Object.values(playerMap)
    .filter(p => p.seasons >= 3 && p.totalVorp > 0)
    .map((p, i) => ({
      id: i + 1,
      name: p.name,
      position: p.position,
      era: getEra(p.lastSeason),
      seasons: `${p.firstSeason}–${p.lastSeason}`,
      stats: {
        pts:      parseFloat(p.pts.toFixed(1)),
        reb:      parseFloat(p.reb.toFixed(1)),
        ast:      parseFloat(p.ast.toFixed(1)),
        ts_pct:   parseFloat((p.bestTs || 0.5).toFixed(3)),
        bpm:      parseFloat(p.bestBpm.toFixed(1)),
        vorp:     parseFloat(p.totalVorp.toFixed(1)),
        ws:       parseFloat(p.totalWs.toFixed(1)),
        ws_per48: parseFloat((p.bestWs48 || 0.1).toFixed(3)),
        obpm:     parseFloat(p.bestObpm.toFixed(1)),
        dbpm:     parseFloat(p.bestDbpm.toFixed(1)),
      }
    }))
}