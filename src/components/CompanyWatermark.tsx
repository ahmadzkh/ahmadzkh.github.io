import { useMemo } from "react";

interface CompanyWatermarkProps {
  label: string;
}

/**
 * Diagonal tiled corporate watermark overlay stamped above internal previews.
 * Uses an inline SVG data-URI pattern so it scales cleanly at any zoom level.
 */
export function CompanyWatermark({ label }: CompanyWatermarkProps) {
  const bgStyle = useMemo(() => {
    const safeLabel = label
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="210" viewBox="0 0 340 210">
      <g transform="rotate(-24 170 105)" fill="none">
        <rect x="26" y="76" width="288" height="44" rx="4" stroke="#DC2626" stroke-opacity="0.24" stroke-width="1.5"/>
        <text x="170" y="96" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="800" letter-spacing="1.4" fill="#111114" fill-opacity="0.22">${safeLabel}</text>
        <text x="170" y="112" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" letter-spacing="2" fill="#DC2626" fill-opacity="0.26">CONFIDENTIAL · DO NOT DISTRIBUTE</text>
      </g>
    </svg>`;

    return {
      backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
      backgroundRepeat: "repeat",
      backgroundSize: "340px 210px",
    } as const;
  }, [label]);

  return (
    <div
      aria-hidden="true"
      style={bgStyle}
      className="pointer-events-none absolute inset-0 z-10 select-none"
    />
  );
}
