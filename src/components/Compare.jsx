import { useState } from "react"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, Legend } from "recharts"

export default function Compare({ players }) {
  const [playerAId, setPlayerAId] = useState(players[0]?.id)
  const [playerBId, setPlayerBId] = useState(players[1]?.id)
  const [queryA, setQueryA] = useState("")
  const [queryB, setQueryB] = useState("")
  const [dropdownA, setDropdownA] = useState(false)
  const [dropdownB, setDropdownB] = useState(false)

  const playerA = players.find(p => p.id === playerAId)
  const playerB = players.find(p => p.id === playerBId)

  const filteredA = players.filter(p => p.name.toLowerCase().includes(queryA.toLowerCase())).slice(0, 8)
  const filteredB = players.filter(p => p.name.toLowerCase().includes(queryB.toLowerCase())).slice(0, 8)

  const radarData = playerA && playerB ? [
    { dimension: "Scoring",    a: playerA.result.dimensions.scoring,    b: playerB.result.dimensions.scoring },
    { dimension: "Playmaking", a: playerA.result.dimensions.playmaking, b: playerB.result.dimensions.playmaking },
    { dimension: "Defense",    a: playerA.result.dimensions.defense,    b: playerB.result.dimensions.defense },
    { dimension: "Rebounding", a: playerA.result.dimensions.rebounding, b: playerB.result.dimensions.rebounding },
    { dimension: "Efficiency", a: playerA.result.dimensions.efficiency, b: playerB.result.dimensions.efficiency },
  ] : []

  const statRows = [
    { label: "Value score", keyA: p => p.result.score,                    keyB: p => p.result.score,                    mono: true },
    { label: "Rank",        keyA: p => `#${p.rank}`,                      keyB: p => `#${p.rank}`,                      mono: true },
    { label: "BPM",         keyA: p => p.stats.bpm.toFixed(1),            keyB: p => p.stats.bpm.toFixed(1),            mono: true },
    { label: "VORP",        keyA: p => p.stats.vorp.toFixed(1),           keyB: p => p.stats.vorp.toFixed(1),           mono: true },
    { label: "Win shares",  keyA: p => p.stats.ws.toFixed(1),             keyB: p => p.stats.ws.toFixed(1),             mono: true },
    { label: "WS/48",       keyA: p => p.stats.ws_per48.toFixed(3),       keyB: p => p.stats.ws_per48.toFixed(3),       mono: true },
    { label: "TS%",         keyA: p => `${(p.stats.ts_pct*100).toFixed(1)}%`, keyB: p => `${(p.stats.ts_pct*100).toFixed(1)}%`, mono: true },
    { label: "PPG",         keyA: p => p.stats.pts.toFixed(1),            keyB: p => p.stats.pts.toFixed(1),            mono: true },
    { label: "RPG",         keyA: p => p.stats.reb.toFixed(1),            keyB: p => p.stats.reb.toFixed(1),            mono: true },
    { label: "APG",         keyA: p => p.stats.ast.toFixed(1),            keyB: p => p.stats.ast.toFixed(1),            mono: true },
  ]

  function winner(keyFn, pA, pB) {
    const a = parseFloat(keyFn(pA))
    const b = parseFloat(keyFn(pB))
    if (isNaN(a) || isNaN(b)) return null
    if (a > b) return "a"
    if (b > a) return "b"
    return "tie"
  }

  const PlayerPicker = ({ player, query, setQuery, dropdown, setDropdown, filtered, onSelect, color }) => (
    <div style={{ flex: 1, position: "relative" }}>
      <div style={{
        background: "var(--bg-raised)", border: `1px solid ${color}40`,
        borderRadius: "var(--radius-lg)", padding: "20px", marginBottom: "12px"
      }}>
        <div style={{ fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>
          Player
        </div>
        {player && (
          <div style={{ marginBottom: "12px" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.02em" }}>
              {player.name.toUpperCase()}
            </div>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
              {player.position} · {player.era} · {player.seasons}
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "32px", fontWeight: 500, color, marginTop: "8px", lineHeight: 1 }}>
              {player.result.score}
            </div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "2px", letterSpacing: "0.06em" }}>
              RANK #{player.rank}
            </div>
          </div>
        )}
        <input
          placeholder="Search to change player..."
          value={query}
          onChange={e => { setQuery(e.target.value); setDropdown(true) }}
          onFocus={() => setDropdown(true)}
          style={{ fontSize: "12px" }}
        />
      </div>

      {/* Dropdown */}
      {dropdown && query && filteredA && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0, zIndex: 10,
          background: "var(--bg-raised)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)", overflow: "hidden", marginTop: "4px"
        }}>
          {filtered.map(p => (
            <div key={p.id} onClick={() => { onSelect(p.id); setQuery(""); setDropdown(false) }}
              style={{
                padding: "10px 14px", cursor: "pointer", fontSize: "13px",
                color: "var(--text-secondary)", borderBottom: "1px solid var(--border)",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--bg-hover)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span>{p.name}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color }}>{p.result.score}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div onClick={() => { setDropdownA(false); setDropdownB(false) }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: 700, letterSpacing: "0.04em", color: "var(--text-primary)", marginBottom: "20px" }}>
        HEAD-TO-HEAD
      </div>

      {/* Player pickers */}
      <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }} onClick={e => e.stopPropagation()}>
        <PlayerPicker
          player={playerA} query={queryA} setQuery={setQueryA}
          dropdown={dropdownA} setDropdown={setDropdownA}
          filtered={filteredA} onSelect={setPlayerAId} color="#f5a623"
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, color: "var(--text-muted)", paddingBottom: "60px" }}>
          VS
        </div>
        <PlayerPicker
          player={playerB} query={queryB} setQuery={setQueryB}
          dropdown={dropdownB} setDropdown={setDropdownB}
          filtered={filteredB} onSelect={setPlayerBId} color="#4a9eff"
        />
      </div>

      {playerA && playerB && (
        <>
          {/* Radar chart */}
          <div style={{ background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "20px", marginBottom: "24px" }}>
            <div style={{ fontSize: "10px", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>
              Stat profile overlay
            </div>
            <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
              <div style={{ width: "280px", height: "280px", flexShrink: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="dimension"
                      tick={{ fontSize: 11, fill: "#4a4a56", fontFamily: "var(--font-ui)" }} />
                    <Radar name={playerA.name} dataKey="a" stroke="#f5a623" fill="#f5a623" fillOpacity={0.15} strokeWidth={1.5} />
                    <Radar name={playerB.name} dataKey="b" stroke="#4a9eff" fill="#4a9eff" fillOpacity={0.15} strokeWidth={1.5} />
                    <Tooltip
                      contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", fontSize: "12px" }}
                      labelStyle={{ color: "var(--text-secondary)" }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: "12px", fontFamily: "var(--font-ui)", paddingTop: "8px" }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Dimension bars side by side */}
              <div style={{ flex: 1 }}>
                {radarData.map(item => (
                  <div key={item.dimension} style={{ marginBottom: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--text-muted)", marginBottom: "5px" }}>
                      <span>{item.dimension}</span>
                      <div style={{ display: "flex", gap: "12px" }}>
                        <span style={{ color: "#f5a623", fontFamily: "var(--font-mono)" }}>{Math.round(item.a)}</span>
                        <span style={{ color: "#4a9eff", fontFamily: "var(--font-mono)" }}>{Math.round(item.b)}</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      <div style={{ height: "4px", background: "var(--bg-surface)", borderRadius: "2px", overflow: "hidden" }}>
                        <div style={{ width: `${item.a}%`, height: "100%", background: "#f5a623", borderRadius: "2px" }} />
                      </div>
                      <div style={{ height: "4px", background: "var(--bg-surface)", borderRadius: "2px", overflow: "hidden" }}>
                        <div style={{ width: `${item.b}%`, height: "100%", background: "#4a9eff", borderRadius: "2px" }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stat comparison table */}
          <div style={{ background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", borderBottom: "1px solid var(--border)" }}>
              <div style={{ padding: "12px 16px", fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 600, color: "#f5a623", letterSpacing: "0.04em" }}>
                {playerA.name.toUpperCase()}
              </div>
              <div style={{ padding: "12px 16px", fontSize: "10px", color: "var(--text-muted)", textAlign: "center", letterSpacing: "0.08em", textTransform: "uppercase", alignSelf: "center" }}>
                Stat
              </div>
              <div style={{ padding: "12px 16px", fontFamily: "var(--font-display)", fontSize: "13px", fontWeight: 600, color: "#4a9eff", letterSpacing: "0.04em", textAlign: "right" }}>
                {playerB.name.toUpperCase()}
              </div>
            </div>

            {statRows.map((row, i) => {
              const valA = row.keyA(playerA)
              const valB = row.keyB(playerB)
              const w = winner(row.keyA, playerA, playerB)
              return (
                <div key={row.label} style={{
                  display: "grid", gridTemplateColumns: "1fr 120px 1fr",
                  borderBottom: i < statRows.length - 1 ? "1px solid var(--border)" : "none",
                  background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)"
                }}>
                  <div style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: w === "a" ? 500 : 400, color: w === "a" ? "#f5a623" : "var(--text-secondary)" }}>
                    {valA}
                    {w === "a" && <span style={{ marginLeft: "6px", fontSize: "10px", color: "#f5a623" }}>▲</span>}
                  </div>
                  <div style={{ padding: "11px 16px", fontSize: "11px", color: "var(--text-muted)", textAlign: "center", letterSpacing: "0.06em", textTransform: "uppercase", alignSelf: "center" }}>
                    {row.label}
                  </div>
                  <div style={{ padding: "11px 16px", fontFamily: "var(--font-mono)", fontSize: "14px", fontWeight: w === "b" ? 500 : 400, color: w === "b" ? "#4a9eff" : "var(--text-secondary)", textAlign: "right" }}>
                    {w === "b" && <span style={{ marginRight: "6px", fontSize: "10px", color: "#4a9eff" }}>▲</span>}
                    {valB}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}