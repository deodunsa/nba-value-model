import { useState } from "react"

export default function Sidebar({ players, selectedId, onSelect }) {
  const [query, setQuery] = useState("")

  const filtered = players.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase())
  )

  const eraColor = {
    "Modern":    "#4a9eff",
    "2000s":     "#3ecf8e",
    "1980s–90s": "#f5a623",
    "1970s–80s": "#c084fc",
    "1960s–70s": "#f87171",
  }

  return (
    <aside style={{
      width:"260px", flexShrink:0,
      borderRight:"1px solid var(--border)",
      background:"var(--bg-surface)",
      display:"flex", flexDirection:"column",
      overflow:"hidden"
    }}>
      {/* Search */}
      <div style={{ padding:"16px", borderBottom:"1px solid var(--border)" }}>
        <input
          placeholder="Search players..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {/* Count */}
      <div style={{ padding:"8px 16px", borderBottom:"1px solid var(--border)" }}>
        <span style={{ fontFamily:"var(--font-mono)", fontSize:"11px", color:"var(--text-muted)" }}>
          {filtered.length.toLocaleString()} players
        </span>
      </div>

      {/* List */}
      <div style={{ overflowY:"auto", flex:1 }}>
        {filtered.map(player => {
          const isSelected = player.id === selectedId
          const initials = player.name.split(" ").map(w => w[0]).join("").slice(0, 2)
          const color = eraColor[player.era] || "#8a8a96"

          return (
            <div key={player.id} onClick={() => onSelect(player.id)} style={{
              display:"flex", alignItems:"center", gap:"10px",
              padding:"10px 16px", cursor:"pointer",
              borderLeft: isSelected ? `2px solid var(--accent)` : "2px solid transparent",
              background: isSelected ? "var(--accent-dim)" : "transparent",
              transition:"background 0.1s",
            }}>
              {/* Avatar */}
              <div style={{
                width:"30px", height:"30px", borderRadius:"50%", flexShrink:0,
                background:`${color}18`, border:`1px solid ${color}40`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontFamily:"var(--font-mono)", fontSize:"10px", fontWeight:500, color
              }}>
                {initials}
              </div>

              {/* Info */}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:"13px", fontWeight:500, color: isSelected ? "var(--text-primary)" : "var(--text-secondary)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                  {player.name}
                </div>
                <div style={{ fontSize:"10px", color:"var(--text-muted)", marginTop:"1px" }}>
                  {player.position} · {player.era}
                </div>
              </div>

              {/* Score */}
              <div style={{ fontFamily:"var(--font-mono)", fontSize:"13px", fontWeight:500, color: isSelected ? "var(--accent)" : "var(--text-muted)", flexShrink:0 }}>
                {player.result.score}
              </div>
            </div>
          )
        })}
      </div>
    </aside>
  )
}