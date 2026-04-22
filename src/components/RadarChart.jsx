import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts"

export default function PlayerRadar({ player }) {
  const { dimensions } = player.result

  const data = [
    { dimension: "Scoring",    value: dimensions.scoring },
    { dimension: "Playmaking", value: dimensions.playmaking },
    { dimension: "Defense",    value: dimensions.defense },
    { dimension: "Rebounding", value: dimensions.rebounding },
    { dimension: "Efficiency", value: dimensions.efficiency },
  ]

  return (
    <div style={{
      background:"var(--bg-raised)", border:"1px solid var(--border)",
      borderRadius:"var(--radius-lg)", padding:"20px", marginBottom:"24px"
    }}>
      <div style={{ fontSize:"11px", color:"var(--text-muted)", letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:"16px" }}>
        Stat profile
      </div>

      <div style={{ display:"flex", gap:"32px", alignItems:"center" }}>
        <div style={{ width:"240px", height:"240px", flexShrink:0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="dimension"
                tick={{ fontSize:11, fill:"#4a4a56", fontFamily:"var(--font-ui)" }} />
              <Radar dataKey="value" stroke="#f5a623" fill="#f5a623" fillOpacity={0.15} strokeWidth={1.5} />
              <Tooltip
                contentStyle={{ background:"var(--bg-raised)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)", fontSize:"12px" }}
                labelStyle={{ color:"var(--text-secondary)" }}
                itemStyle={{ color:"var(--accent)", fontFamily:"var(--font-mono)" }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex:1 }}>
          {data.map(item => (
            <div key={item.dimension} style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"12px" }}>
              <span style={{ fontSize:"12px", color:"var(--text-secondary)", width:"80px", flexShrink:0 }}>
                {item.dimension}
              </span>
              <div style={{ flex:1, height:"4px", background:"var(--bg-surface)", borderRadius:"2px", overflow:"hidden" }}>
                <div style={{
                  width:`${item.value}%`, height:"100%", borderRadius:"2px",
                  background:`linear-gradient(90deg, #f5a623, #f5a62388)`
                }} />
              </div>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:"12px", fontWeight:500, color:"var(--text-primary)", width:"28px", textAlign:"right" }}>
                {Math.round(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}