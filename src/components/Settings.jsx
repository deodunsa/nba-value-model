export default function Settings({ weights, onChange }) {
  const sliders = [
    { key:"bpm",      label:"BPM",    sub:"Overall impact per 100 possessions" },
    { key:"vorp",     label:"VORP",   sub:"Career value above replacement" },
    { key:"ws_per48", label:"WS/48",  sub:"Win shares per 48 minutes" },
    { key:"ts_pct",   label:"TS%",    sub:"True shooting percentage" },
  ]

  function handleChange(key, newVal) {
    const newWeight = newVal / 100
    const remaining = 1 - newWeight
    const otherKeys = sliders.map(s => s.key).filter(k => k !== key)
    const currentOtherTotal = otherKeys.reduce((sum, k) => sum + weights[k], 0)
    const updated = { ...weights, [key]: newWeight }
    if (currentOtherTotal > 0) {
      otherKeys.forEach(k => { updated[k] = (weights[k] / currentOtherTotal) * remaining })
    }
    onChange(updated)
  }

  return (
    <div style={{ maxWidth:"560px" }}>
      <div style={{ fontFamily:"var(--font-display)", fontSize:"22px", fontWeight:700, letterSpacing:"0.04em", color:"var(--text-primary)", marginBottom:"6px" }}>
        MODEL WEIGHTS
      </div>
      <div style={{ fontSize:"13px", color:"var(--text-muted)", marginBottom:"28px" }}>
        Drag the sliders to adjust how each stat contributes to the value score. Weights auto-balance to 100%.
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:"24px" }}>
        {sliders.map(s => (
          <div key={s.key} style={{ background:"var(--bg-raised)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:"4px" }}>
              <span style={{ fontFamily:"var(--font-display)", fontSize:"16px", fontWeight:600, letterSpacing:"0.04em", color:"var(--text-primary)" }}>
                {s.label}
              </span>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:"20px", fontWeight:500, color:"var(--accent)" }}>
                {Math.round(weights[s.key] * 100)}%
              </span>
            </div>
            <div style={{ fontSize:"12px", color:"var(--text-muted)", marginBottom:"14px" }}>{s.sub}</div>
            <input type="range" min="5" max="70" step="1"
              value={Math.round(weights[s.key] * 100)}
              onChange={e => handleChange(s.key, parseInt(e.target.value))}
            />
          </div>
        ))}
      </div>
    </div>
  )
}