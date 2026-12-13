/**
 * The tree's own little world (fundador, 13/12/2026: "dá uma melhorada tbem", mais dimensão): a floating island under
 * Minha Árvore, grass on top, rock below with strata, a thin waterfall from the tree's pool (the water it has from the
 * first day, RN-13), and fireflies around. Decoration only; nothing here depends on progress (I5).
 */
export function TreeIsland() {
  return (
    <svg className="tree-island" viewBox="0 0 600 300" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ti-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b5a4a" />
          <stop offset=".6" stopColor="#3d3242" />
          <stop offset="1" stopColor="#1e1b33" />
        </linearGradient>
        <linearGradient id="ti-rock-lit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#ffe6b0" stopOpacity=".18" />
        </linearGradient>
        <radialGradient id="ti-grass" cx=".5" cy=".3" r=".7">
          <stop offset="0" stopColor="#8fd07a" />
          <stop offset=".7" stopColor="#4f9a52" />
          <stop offset="1" stopColor="#2f6a3e" />
        </radialGradient>
        <linearGradient id="ti-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe9ff" stopOpacity=".9" />
          <stop offset="1" stopColor="#bfe9ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M40 70 Q300 40 560 70 L520 120 Q470 190 400 230 Q330 290 300 298 Q270 290 200 230 Q130 190 80 120 Z" fill="url(#ti-rock)" />
      <path d="M40 70 Q300 40 560 70 L520 120 Q470 190 400 230 Q330 290 300 298 Q270 290 200 230 Q130 190 80 120 Z" fill="url(#ti-rock-lit)" />
      {[110, 150, 190].map((y, i) => (
        <path key={y} d={`M${90 + i * 38} ${y} Q300 ${y + 18 - i * 4} ${510 - i * 38} ${y}`} stroke="#000" strokeOpacity=".18" strokeWidth="3" fill="none" />
      ))}
      <path className="tree-island__fall" d="M408 78 Q412 150 404 260" stroke="url(#ti-fall)" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx="300" cy="66" rx="262" ry="30" fill="url(#ti-grass)" />
      <ellipse cx="300" cy="60" rx="240" ry="20" fill="#9ad884" opacity=".35" />
      <ellipse cx="400" cy="70" rx="34" ry="8" fill="#8fd0f0" opacity=".85" />
      {[[120, 58], [180, 74], [470, 62], [520, 70], [250, 78]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y} q-4 -12 0 -18 M${x! + 4} ${y} q2 -10 7 -14`} stroke="#3f7a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      ))}
      {[[90, 20], [520, 10], [150, -10], [460, -24], [60, 50], [560, 40]].map(([x, y], i) => (
        <circle key={i} className="tree-island__firefly" cx={x} cy={y} r="3" fill="#fff3b0" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
    </svg>
  );
}
