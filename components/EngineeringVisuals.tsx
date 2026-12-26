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

// Agent Operator's mark, "Two Hands": the same paths as agentoperator.io's own.
// Colors come from the brand's dark palette, in CSS. Do not redraw it.
export function TwoHandsMark() {
  return (
    <svg viewBox="273 226 534 628" fill="currentColor" aria-hidden="true" focusable="false">
      <circle cx="540" cy="351.6" r="94.1" fill="none" stroke="currentColor" strokeWidth="62.7" />
      <path d="M423.4 456.7A156.9 156.9 0 0 0 524.3 507.7V602.6L398.8 853.8H273.2Z" />
      <path className="eng-ao-mark-teal" d="M656.6 456.7A156.9 156.9 0 0 1 555.7 507.7V602.6L681.2 853.8H806.8Z" />
    </svg>
  );
}
