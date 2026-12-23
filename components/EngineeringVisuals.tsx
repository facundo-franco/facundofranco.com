// Visuals for /engineering. Pure SVG, server-rendered, hidden from assistive
// tech; the text beside each one carries the meaning.

// KYRON ONE's mark, the same path as kyron.one's own icon. Do not redraw it.
export function KyronMark() {
  return (
    <svg viewBox="0 0 576.8 552.8" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M0 61.8L107.1 0L107.1 229.1L471.8 1.2L576.8 61.8L162.8 276.4L576.8 491L471.8 551.6L107.1 323.7L107.1 552.8L0 491z" />
    </svg>
  );
}

// Landmark visibility: candidate places around a landmark, each with a line
// of sight that is confirmed, unverified or obstructed.
export function LandmarkDiagram({ label }: { label: string }) {
  const L = { x: 330, y: 92 };
  const confirmed = [
    { x: 92, y: 232 },
    { x: 560, y: 210 },
    { x: 214, y: 300 },
  ];
  const unverified = [
    { x: 470, y: 300 },
    { x: 610, y: 296 },
  ];
  const obstructed = { x: 120, y: 120, hit: { x: 228, y: 107 } };

  return (
    <svg className="eng-landmark-svg" viewBox="0 0 660 340" aria-hidden="true" focusable="false">
      {/* Ground grid */}
      <g className="eng-svg-grid">
        {[60, 120, 180, 240, 300].map((y) => (
          <line key={y} x1="0" y1={y} x2="660" y2={y} />
        ))}
        {[110, 220, 330, 440, 550].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="340" />
        ))}
      </g>

      {/* Visibility cone */}
      <path className="eng-svg-cone" d={`M${L.x} ${L.y} L40 340 L640 340 Z`} />

      {/* Obstruction: a building between the candidate and the landmark */}
      <rect className="eng-svg-block" x="222" y="74" width="34" height="80" />

      {/* Sightlines */}
      {confirmed.map((p, i) => (
        <line key={`c${i}`} className="eng-svg-sight-ok" x1={p.x} y1={p.y} x2={L.x} y2={L.y + 30} />
      ))}
      {unverified.map((p, i) => (
        <line key={`u${i}`} className="eng-svg-sight" x1={p.x} y1={p.y} x2={L.x} y2={L.y + 30} />
      ))}
      <line
        className="eng-svg-sight-blocked"
        x1={obstructed.x}
        y1={obstructed.y}
        x2={obstructed.hit.x}
        y2={obstructed.hit.y}
      />
      <path
        className="eng-svg-x"
        d={`M${obstructed.hit.x - 6} ${obstructed.hit.y - 6}l12 12m0 -12l-12 12`}
      />

      {/* The landmark */}
      <g className="eng-svg-landmark">
        <rect x={L.x - 14} y={L.y + 12} width="28" height="58" />
        <rect x={L.x - 9} y={L.y - 4} width="18" height="16" />
        <rect x={L.x - 5} y={L.y - 16} width="10" height="12" />
        <line x1={L.x} y1={L.y - 16} x2={L.x} y2={L.y - 40} />
      </g>
      <circle className="eng-svg-landmark-ring" cx={L.x} cy={L.y + 30} r="56" />

      {/* Candidates */}
      {confirmed.map((p, i) => (
        <g key={`cp${i}`}>
          <circle className="eng-svg-node-halo" cx={p.x} cy={p.y} r="11" />
          <circle className="eng-svg-node-ok" cx={p.x} cy={p.y} r="5" />
        </g>
      ))}
      {unverified.map((p, i) => (
        <circle key={`up${i}`} className="eng-svg-node-open" cx={p.x} cy={p.y} r="5" />
      ))}
      <rect
        className="eng-svg-node"
        x={obstructed.x - 4}
        y={obstructed.y - 4}
        width="8"
        height="8"
      />

      <g className="eng-svg-label">
        <text x={L.x + 22} y={L.y - 26}>{label}</text>
      </g>
    </svg>
  );
}
