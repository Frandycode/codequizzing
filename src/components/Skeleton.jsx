/**
 * Skeleton.jsx — Reusable skeleton loading primitives.
 *
 * Exports:
 *   SkeletonLine        — single shimmering line (width, height configurable)
 *   SkeletonTopicCard   — matches the topic card shape used in Quiz/Tutorial/Puzzle lists
 *   SkeletonStatCard    — matches the stat row shape used in PlayerStats
 *   SkeletonHero        — matches the Home hero / snapshot block
 *   SkeletonList        — renders N SkeletonTopicCards with staggered delay
 */

// ── Single line ───────────────────────────────────────────────────────────────
export function SkeletonLine({ width = "100%", height = 12, radius = 6, style = {} }) {
  return (
    <div className="skel-line" style={{ width, height, borderRadius: radius, ...style }} />
  );
}

// ── Topic card (Quiz / Tutorial / Puzzle) ─────────────────────────────────────
export function SkeletonTopicCard({ delay = 0 }) {
  return (
    <div className="skel-card" style={{ animationDelay: `${delay}ms` }}>
      {/* Number badge */}
      <div className="skel-badge" />
      {/* Text body */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
        <SkeletonLine width="60%" height={13} />
        <SkeletonLine width="40%" height={9}  />
      </div>
      {/* Chevron placeholder */}
      <div className="skel-chevron" />
    </div>
  );
}

// ── Stat row (PlayerStats) ────────────────────────────────────────────────────
export function SkeletonStatCard({ delay = 0 }) {
  return (
    <div className="skel-stat" style={{ animationDelay: `${delay}ms` }}>
      <SkeletonLine width="30%" height={11} />
      <SkeletonLine width="55%" height={9}  style={{ marginTop: 6 }} />
    </div>
  );
}

// ── Home hero / snapshot ──────────────────────────────────────────────────────
export function SkeletonHero() {
  return (
    <>
      {/* Hero: greeting + date + rank line */}
      <div style={{ padding: "22px 20px 10px", display: "flex", flexDirection: "column", gap: 9 }}>
        <SkeletonLine width="55%" height={18} radius={6} />
        <SkeletonLine width="32%" height={10} radius={5} />
        <SkeletonLine width="72%" height={10} radius={5} />
      </div>
      {/* Snapshot: 4-column grid matching home-snapshot */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", padding: "12px 18px 6px", gap: 0 }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <SkeletonLine width="60%" height={16} radius={5} />
            <SkeletonLine width="75%" height={9}  radius={4} />
          </div>
        ))}
      </div>
    </>
  );
}

// ── List of N topic cards ─────────────────────────────────────────────────────
export function SkeletonList({ count = 5 }) {
  return (
    <div style={{ padding: "8px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
      {Array.from({ length: count }, (_, i) => (
        <SkeletonTopicCard key={i} delay={i * 40} />
      ))}
    </div>
  );
}
