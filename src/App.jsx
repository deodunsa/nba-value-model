import Compare from "./components/Compare"
import { useState, useEffect, useMemo } from "react"
import { loadPlayers } from "./data/loadPlayers"
import { rankAllPlayers } from "./model/valueModel"
import Sidebar from "./components/Sidebar"
import StatCards from "./components/StatCards"
import PlayerRadar from "./components/RadarChart"
import Rankings from "./components/Rankings"
import Settings from "./components/Settings"

const DEFAULT_WEIGHTS = {
  bpm: 0.30, vorp: 0.25, ws_per48: 0.25, ts_pct: 0.20,
}

export default function App() {
  const [rawPlayers, setRawPlayers] = useState([])
  const [loading, setLoading]       = useState(true)
  const [selectedId, setSelectedId] = useState(null)
  const [activeTab, setActiveTab]   = useState("profile")
  const [weights, setWeights]       = useState(DEFAULT_WEIGHTS)

  useEffect(() => {
    loadPlayers()
      .then(players => { setRawPlayers(players); setLoading(false) })
      .catch(err => { console.error(err); setLoading(false) })
  }, [])

  const rankedPlayers = useMemo(() => {
    if (!rawPlayers.length) return []
    const ranked = rankAllPlayers(rawPlayers, weights)
    if (!selectedId) setSelectedId(ranked[0].id)
    return ranked
  }, [rawPlayers, weights])

  const selectedPlayer = rankedPlayers.find(p => p.id === selectedId)

const tabs = [
  { id: "profile",  label: "Profile" },
  { id: "rankings", label: "Rankings" },
  { id: "compare",  label: "Compare" },
  { id: "settings", label: "Model" },
]

  if (loading) return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", flexDirection:"column", gap:"12px" }}>
      <div style={{ fontFamily:"var(--font-display)", fontSize:"28px", fontWeight:700, color:"var(--accent)", letterSpacing:"0.05em" }}>
        NBA VALUE MODEL
      </div>
      <div style={{ color:"var(--text-secondary)", fontSize:"13px" }}>Loading player data...</div>
    </div>
  )

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh", background:"var(--bg-base)" }}>

      {/* Nav */}
      <nav style={{
        display:"flex", alignItems:"center", gap:"32px",
        padding:"0 24px", height:"52px", flexShrink:0,
        borderBottom:"1px solid var(--border)",
        background:"var(--bg-surface)"
      }}>
        <div style={{ fontFamily:"var(--font-display)", fontSize:"18px", fontWeight:700, color:"var(--accent)", letterSpacing:"0.08em", flexShrink:0 }}>
          NBA VALUE MODEL
        </div>
        <div style={{ display:"flex", gap:"2px" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding:"6px 16px", borderRadius:"var(--radius-md)",
              border:"none", fontSize:"13px", fontWeight:500,
              background: activeTab === t.id ? "var(--accent-dim)" : "transparent",
              color: activeTab === t.id ? "var(--accent)" : "var(--text-secondary)",
              transition:"all 0.15s",
              letterSpacing:"0.02em"
            }}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{ marginLeft:"auto", fontFamily:"var(--font-mono)", fontSize:"11px", color:"var(--text-muted)" }}>
          {rankedPlayers.length.toLocaleString()} players · all eras
        </div>
      </nav>

      {/* Body */}
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        <Sidebar players={rankedPlayers} selectedId={selectedId}
          onSelect={id => { setSelectedId(id); setActiveTab("profile") }} />

        <main style={{ flex:1, overflowY:"auto", padding:"28px 32px" }}>

          {activeTab === "profile" && selectedPlayer && (
            <>
              {/* Player header */}
              <div style={{ marginBottom:"24px", paddingBottom:"20px", borderBottom:"1px solid var(--border)" }}>
                <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
                  <div>
                    <h1 style={{ fontFamily:"var(--font-display)", fontSize:"36px", fontWeight:700, color:"var(--text-primary)", letterSpacing:"0.02em", lineHeight:1 }}>
                      {selectedPlayer.name.toUpperCase()}
                    </h1>
                    <div style={{ display:"flex", gap:"16px", marginTop:"8px", alignItems:"center" }}>
                      <span style={{ fontSize:"13px", color:"var(--text-secondary)" }}>{selectedPlayer.position}</span>
                      <span style={{ color:"var(--border-strong)" }}>·</span>
                      <span style={{ fontSize:"13px", color:"var(--text-secondary)" }}>{selectedPlayer.era}</span>
                      <span style={{ color:"var(--border-strong)" }}>·</span>
                      <span style={{ fontSize:"13px", color:"var(--text-secondary)" }}>{selectedPlayer.seasons}</span>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontFamily:"var(--font-mono)", fontSize:"48px", fontWeight:500, color:"var(--accent)", lineHeight:1 }}>
                      {selectedPlayer.result.score}
                    </div>
                    <div style={{ fontSize:"11px", color:"var(--text-muted)", marginTop:"4px", letterSpacing:"0.06em", textTransform:"uppercase" }}>
                      Value score · Rank #{selectedPlayer.rank}
                    </div>
                  </div>
                </div>
              </div>

              <StatCards player={selectedPlayer} />
              <PlayerRadar player={selectedPlayer} />
            </>
          )}

          {activeTab === "rankings" && (
            <Rankings players={rankedPlayers} selectedId={selectedId}
              onSelect={id => { setSelectedId(id); setActiveTab("profile") }} />
          )}


          {activeTab === "compare" && (
          <Compare players={rankedPlayers} />
          )}

          {activeTab === "settings" && (
            <Settings weights={weights} onChange={setWeights} />
          )}
        </main>
      </div>
    </div>
  )
}