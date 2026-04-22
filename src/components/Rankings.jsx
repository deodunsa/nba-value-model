export default function Rankings({ players, selectedId, onSelect }) {
  const cols = ["Rank", "Player", "Era", "Pos", "BPM", "VORP", "WS", "TS%", "Score"]

  return (
    <div>
      <div style={{ fontFamily:"var(--font-display)", fontSize:"22px", fontWeight:700, letterSpacing:"0.04em", color:"var(--text-primary)", marginBottom:"20px" }}>
        ALL-TIME RANKINGS
      </div>
      <div style={{ background:"var(--bg-raised)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", tableLayout:"fixed" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--border)" }}>
              {cols.map(col => (
                <th key={col} style={{
                  padding:"10px 14px", fontSize:"10px", fontWeight:500,
                  color:"var(--text-muted)", textAlign: col === "Rank" ? "center" : "left",
                  letterSpacing:"0.08em", textTransform:"uppercase",
                  background:"var(--bg-surface)"
                }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {players.map(player => {
              const isSelected = player.id === selectedId
              return (
                <tr key={player.id} onClick={() => onSelect(player.id)} style={{
                  cursor:"pointer",
                  background: isSelected ? "var(--accent-dim)" : "transparent",
                  borderBottom:"1px solid var(--border)",
                  transition:"background 0.1s"
                }}>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"12px", color:"var(--text-muted)", textAlign:"center" }}>
                    {player.rank <= 3
                      ? ["🥇","🥈","🥉"][player.rank - 1]
                      : player.rank}
                  </td>
                  <td style={{ padding:"12px 14px" }}>
                    <div style={{ fontSize:"13px", fontWeight:500, color: isSelected ? "var(--text-primary)" : "var(--text-secondary)" }}>
                      {player.name}
                    </div>
                    <div style={{ fontSize:"11px", color:"var(--text-muted)", marginTop:"1px" }}>{player.seasons}</div>
                  </td>
                  <td style={{ padding:"12px 14px", fontSize:"12px", color:"var(--text-muted)" }}>{player.era}</td>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"12px", color:"var(--text-muted)" }}>{player.position}</td>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"13px", color:"var(--text-primary)" }}>{player.stats.bpm.toFixed(1)}</td>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"13px", color:"var(--text-primary)" }}>{player.stats.vorp.toFixed(1)}</td>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"13px", color:"var(--text-primary)" }}>{player.stats.ws.toFixed(1)}</td>
                  <td style={{ padding:"12px 14px", fontFamily:"var(--font-mono)", fontSize:"13px", color:"var(--text-primary)" }}>{(player.stats.ts_pct * 100).toFixed(1)}%</td>
                  <td style={{ padding:"12px 14px" }}>
                    <span style={{
                      fontFamily:"var(--font-mono)", fontSize:"13px", fontWeight:500,
                      color:"var(--accent)", background:"var(--accent-dim)",
                      padding:"3px 8px", borderRadius:"var(--radius-sm)",
                      border:"1px solid var(--accent-border)"
                    }}>
                      {player.result.score}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}