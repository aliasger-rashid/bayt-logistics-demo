// Stylised route map (equirectangular crop: lon 25°–125°E, lat 0°–50°N → 1000 × 500).
// Geography never mirrors, so this stays LTR even on the Arabic site.

type Places = { china: string; kuwait: string; dubai: string; india: string; saudi: string; turkey: string };

const p = (lon: number, lat: number) => ({ x: (lon - 25) * 10, y: (50 - lat) * 10 });

export function RouteMap({ labels, title }: { labels: Places; title: string }) {
  const shanghai = p(121.5, 31.2);
  const shenzhen = p(114.1, 22.5);
  const kuwait = p(48, 29.4);
  const dubai = p(55.3, 25.2);
  const riyadh = p(46.7, 24.7);
  const istanbul = p(29, 41);
  const mumbai = p(72.9, 19.1);

  const arc = (a: { x: number; y: number }, b: { x: number; y: number }, lift = 120) => {
    const mx = (a.x + b.x) / 2;
    const my = Math.min(a.y, b.y) - lift;
    return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
  };

  const hubs = [
    { ...kuwait, label: labels.kuwait, main: true, dx: -14, anchor: "end" as const },
    { ...dubai, label: labels.dubai, main: true, dx: 14, anchor: "start" as const },
  ];
  const origins = [
    { ...shanghai, label: "Shanghai" },
    { ...shenzhen, label: "Shenzhen" },
  ];
  const others = [
    { ...riyadh, label: labels.saudi },
    { ...istanbul, label: labels.turkey },
    { ...mumbai, label: labels.india },
  ];

  return (
    <div dir="ltr" className="relative w-full">
      <svg viewBox="0 0 1000 420" role="img" aria-label={title} className="h-auto w-full">
        <defs>
          <pattern id="dotgrid" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="rgba(199,197,255,0.22)" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0%" stopColor="#F5D030" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F5D030" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="420" fill="url(#dotgrid)" />

        {/* China region hint */}
        <ellipse cx={900} cy={190} rx={120} ry={95} fill="rgba(158,154,240,0.10)" />
        <text x={880} y={120} fill="#C7C5FF" fontSize="22" fontWeight="700" textAnchor="middle" letterSpacing="2">{labels.china}</text>

        {/* Routes */}
        <g fill="none" strokeLinecap="round">
          <path d={arc(shanghai, kuwait, 150)} stroke="#9E9AF0" strokeWidth="2.5" className="route-line" />
          <path d={arc(shenzhen, dubai, 110)} stroke="#9E9AF0" strokeWidth="2.5" className="route-line" />
          <path d={arc(shenzhen, kuwait, 190)} stroke="#F5D030" strokeWidth="2" strokeOpacity="0.85" className="route-line" />
          <path d={arc(dubai, kuwait, 30)} stroke="#FDED8A" strokeWidth="2" className="route-line" />
          <path d={arc(dubai, riyadh, 20)} stroke="#746FD2" strokeWidth="1.5" className="route-line" />
          <path d={arc(dubai, mumbai, 50)} stroke="#746FD2" strokeWidth="1.5" className="route-line" />
          <path d={arc(kuwait, istanbul, 40)} stroke="#746FD2" strokeWidth="1.5" className="route-line" />
        </g>

        {others.map((o) => (
          <g key={o.label}>
            <circle cx={o.x} cy={o.y} r="5" fill="#746FD2" />
            <text x={o.x} y={o.y + 22} fill="#C7C5FF" fontSize="14" textAnchor="middle">{o.label}</text>
          </g>
        ))}

        {origins.map((o) => (
          <g key={o.label}>
            <circle cx={o.x} cy={o.y} r="7" fill="#E8E7FF" />
            <circle cx={o.x} cy={o.y} r="13" fill="none" stroke="#E8E7FF" strokeOpacity="0.4" />
            <text x={o.x - 18} y={o.y + 5} fill="#E8E7FF" fontSize="15" textAnchor="end">{o.label}</text>
          </g>
        ))}

        {hubs.map((h) => (
          <g key={h.label}>
            <circle cx={h.x} cy={h.y} r="30" fill="url(#glow)" />
            <circle cx={h.x} cy={h.y} r="8" fill="#F5D030" />
            <text x={h.x + h.dx} y={h.y - 12} fill="#FFFFFF" fontSize="18" fontWeight="700" textAnchor={h.anchor}>{h.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
