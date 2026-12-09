// Bayt Solution mark (from the design system, unmodified paths) + a "Bayt Logistics" wordmark.
// `inverse` uses the design system's light (primary-50) version for dark backgrounds.

export function BaytMark({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  const fill = inverse ? "#E8E7FF" : "#0C0644";
  return (
    <svg viewBox="160 110 400 500" className={className} aria-hidden="true">
      <path d="M529.912 135.057C511.645 115.406 470.068 123.08 448.997 149.135C434.201 167.432 430.267 193.865 433.173 217.372C410.033 215.64 384.103 214.747 359.363 213.901C302.874 211.961 184.057 207.889 180.103 233.614C176.782 255.235 254.287 299.995 334.467 304.006C414.518 308.016 492.364 271.177 506.493 247.346C508.153 245.575 509.365 244.19 509.991 243.497C535.506 214.116 551.466 158.257 529.912 135.057Z" fill={fill} />
      <path d="M457.418 323.94C468.983 342.519 449.973 381.582 434.639 381.582C419.305 381.582 400.289 342.519 411.854 323.94C421.008 309.212 448.251 309.212 457.418 323.94Z" fill={fill} />
      <path d="M259.572 589.699C225.673 570.797 231.123 561.876 237.262 470.171C243.049 384.122 248.335 316.148 283.82 305.668C299.744 300.968 314.866 309.867 316.685 310.977C345.134 328.239 337.572 370.748 335.858 475.473C334.069 584.484 338.531 573.887 311.61 589.699C296.225 598.772 274.567 598.047 259.572 589.699Z" fill={fill} />
    </svg>
  );
}

export function Logo({ name, tagline, inverse = false }: { name: string; tagline?: string; inverse?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <BaytMark inverse={inverse} className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`font-heading text-lg font-bold ${inverse ? "text-white" : "text-primary-900"}`}>{name}</span>
        {tagline && (
          <span className={`text-[11px] ${inverse ? "text-primary-100" : "text-ink-muted"}`}>{tagline}</span>
        )}
      </span>
    </span>
  );
}
