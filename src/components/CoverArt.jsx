// Generated cover art used when a project has no screenshot.
export default function CoverArt({ kind }) {
  if (kind === "agents") {
    const nodes = [[60, 40], [200, 28], [340, 40], [60, 150], [200, 160], [340, 150]];
    return (
      <svg viewBox="0 0 400 190" role="img" aria-label="Multi-agent network illustration" className="cover-svg">
        <defs><radialGradient id="g1" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#ff6a00" stopOpacity=".28" /><stop offset="1" stopColor="#ff6a00" stopOpacity="0" /></radialGradient></defs>
        <rect width="400" height="190" fill="#0e131c" /><rect width="400" height="190" fill="url(#g1)" />
        {nodes.map(([x, y], i) => nodes.slice(i + 1).map(([x2, y2], j) => (i + j) % 2 === 0 || i === 1 ? <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#ff6a00" strokeOpacity=".25" /> : null))}
        <circle cx="200" cy="95" r="26" fill="#1c2431" stroke="#ff6a00" strokeWidth="2" />
        <text x="200" y="100" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="monospace">RAG</text>
        {nodes.map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2="200" y2="95" stroke="#ff6a00" strokeOpacity=".55" /><rect x={x - 34} y={y - 15} width="68" height="30" rx="8" fill="#161c27" stroke="#2c3646" /><circle cx={x - 22} cy={y} r="3.5" fill="#ff6a00" /><rect x={x - 12} y={y - 3} width="36" height="6" rx="3" fill="#3a475c" /></g>)}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 190" role="img" aria-label="Face detection illustration" className="cover-svg">
      <defs><radialGradient id="g2" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#ff6a00" stopOpacity=".25" /><stop offset="1" stopColor="#ff6a00" stopOpacity="0" /></radialGradient></defs>
      <rect width="400" height="190" fill="#0e131c" /><rect width="400" height="190" fill="url(#g2)" />
      <circle cx="200" cy="82" r="38" fill="#1c2431" stroke="#2c3646" /><path d="M120 190c8-48 40-62 80-62s72 14 80 62z" fill="#1c2431" stroke="#2c3646" />
      {[[158, 36], [242, 36], [158, 128], [242, 128]].map(([x, y], i) => <path key={i} d={`M${x} ${y + (y > 80 ? -14 : 14)} V${y} H${x + (x > 200 ? -14 : 14)}`} fill="none" stroke="#ff6a00" strokeWidth="3" strokeLinecap="round" />)}
      <rect x="150" y="32" width="100" height="100" rx="6" fill="none" stroke="#ff6a00" strokeOpacity=".35" strokeDasharray="4 5" />
      <circle cx="186" cy="78" r="4" fill="#ff6a00" /><circle cx="214" cy="78" r="4" fill="#ff6a00" />
      <rect x="296" y="30" width="78" height="22" rx="6" fill="#161c27" stroke="#2c3646" /><text x="335" y="45" textAnchor="middle" fill="#ff6a00" fontSize="10" fontFamily="monospace">YOLOv8</text>
    </svg>
  );
}
