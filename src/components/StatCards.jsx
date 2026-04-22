export default function StatCards({ player }) {
  const { stats, result, rank } = player

  const cards = [
    { label: "Career VORP",  value: stats.vorp.toFixed(1),          sub: "Value over replacement" },
    { label: "BPM",          value: `+${stats.bpm.toFixed(1)}`,     sub: "Box plus/minus" },
    { label: "Win shares",   value: stats.ws.toFixed(1),            sub: "Career total" },
    { label: "True shooting",value: `${(stats.ts_pct*100).toFixed(1)}%`, sub: "Scoring efficiency" },
  ]

  return (
    <div style={{ display:"grid", gridTemplateColumns:"repeat(4, minmax(0,1fr))", gap:"12px", marginBottom:"24px" }}>
      {cards.map(card => (
        <div key={card.label} style={{
          background:"var(--bg-raised)", borderRadius:"var(--radius-lg)",
          border:"1px solid var(--border)", padding:"16px"
        }}>
          <div style={{ fontSize:"11px", color:"var(--text-muted)", letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:"8px" }}>
            {card.label}
          </div>
          <div style={{ fontFamily:"var(--font-mono)", fontSize:"26px", fontWeight:500, color:"var(--text-primary)", lineHeight:1 }}>
            {card.value}
          </div>
          <div style={{ fontSize:"11px", color:"var(--text-muted)", marginTop:"6px" }}>
            {card.sub}
          </div>
        </div>
      ))}
    </div>
  )
}