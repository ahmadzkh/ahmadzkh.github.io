interface CompanyWatermarkProps {
  label: string;
}

const WATERMARK_URL = "/images/jababeka-watermark.webp";

/**
 * Corporate Jababeka & Co. watermark overlay stamped across internal previews.
 * Uses CSS background layers (instead of draggable <img> tags) at calibrated low
 * opacity so the underlying UI remains legible while protecting every quadrant.
 */
export function CompanyWatermark({ label }: CompanyWatermarkProps) {
  return (
    <div
      aria-hidden="true"
      data-watermark={label}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {/* Tiled diagonal crest layer across all edges */}
      <div
        style={{
          backgroundImage: `url("${WATERMARK_URL}")`,
          backgroundRepeat: "repeat",
          backgroundSize: "175px auto",
        }}
        className="absolute -inset-1/2 -rotate-[22deg] opacity-[0.13]"
      />

      {/* Centered focal crest anchor */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div
          style={{
            backgroundImage: `url("${WATERMARK_URL}")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
          }}
          className="aspect-[400/303] w-36 opacity-[0.22] sm:w-48"
        />
      </div>
    </div>
  );
}
