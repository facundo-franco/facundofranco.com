// Decorative diagrams for /engineering. Pure SVG, server-rendered, no data:
// they illustrate how the systems work, not results. Hidden from assistive
// tech; the text beside each one carries the meaning.

// Hero: a place at the centre of concentric search rings, linked to the
// sources and evidence around it.
type HeroLabels = {
  query: string;
  queryDetail: string;
  evidence: string;
  evidenceDetail: string;
  candidates: string;
  place: string;
};

export function HeroDiagram({ labels }: { labels: HeroLabels }) {
  const c = 260;
  // Nodes on the rings: [angle in degrees, ring radius, verified?]
  const nodes: [number, number, boolean][] = [
    [-62, 110, true],
    [18, 110, false],
    [128, 110, true],
    [-150, 170, false],
    [-18, 170, true],
    [72, 170, false],
    [196, 170, true],
    [-104, 225, false],
    [40, 225, true],
    [150, 225, false],
  ];
  const pt = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return [c + r * Math.cos(a), c + r * Math.sin(a)] as const;
  };

  return (
    <svg className="eng-hero-svg" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="eng-hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5B45FF" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#5B45FF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#5B45FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Frame corners */}
      <g className="eng-svg-frame">
        <path d="M8 40V8h32M480 8h32v32M512 480v32h-32M40 512H8v-32" />
      </g>

      <circle cx={c} cy={c} r="200" fill="url(#eng-hero-glow)" />

      {/* Crosshair */}
      <g className="eng-svg-grid">
        <line x1={c} y1="30" x2={c} y2="490" />
        <line x1="30" y1={c} x2="490" y2={c} />
      </g>

      {/* Rings */}
      <g className="eng-svg-ring">
        <circle cx={c} cy={c} r="60" />
        <circle cx={c} cy={c} r="110" />
        <circle cx={c} cy={c} r="225" />
      </g>
      <g className="eng-orbit">
        <circle className="eng-svg-ring-dashed" cx={c} cy={c} r="170" />
      </g>

      {/* Links from the centre to each node */}
      {nodes.map(([deg, r, ok], i) => {
        const [x, y] = pt(deg, r);
        return (
          <line
            key={`l${i}`}
            className={ok ? "eng-svg-link-ok" : "eng-svg-link"}
            x1={c}
            y1={c}
            x2={x}
            y2={y}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map(([deg, r, ok], i) => {
        const [x, y] = pt(deg, r);
        return ok ? (
          <g key={`n${i}`}>
            <circle className="eng-svg-node-halo" cx={x} cy={y} r="9" />
            <circle className="eng-svg-node-ok" cx={x} cy={y} r="4" />
          </g>
        ) : (
          <rect key={`n${i}`} className="eng-svg-node" x={x - 3.5} y={y - 3.5} width="7" height="7" />
        );
      })}

      {/* The place */}
      <circle className="eng-svg-center-ring" cx={c} cy={c} r="22" />
      <circle className="eng-svg-center" cx={c} cy={c} r="7" />

      <g className="eng-svg-label">
        <text x="40" y="58">{labels.query}</text>
        <text x="40" y="74" className="eng-svg-label-dim">{labels.queryDetail}</text>
        <text x="480" y="58" textAnchor="end">{labels.evidence}</text>
        <text x="480" y="74" textAnchor="end" className="eng-svg-label-dim">{labels.evidenceDetail}</text>
        <text x="40" y="486">{labels.candidates}</text>
        <text x="480" y="486" textAnchor="end">{labels.place}</text>
      </g>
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
