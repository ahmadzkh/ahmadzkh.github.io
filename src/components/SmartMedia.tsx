import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CompanyWatermark } from "./CompanyWatermark";

interface SmartMediaProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  protectedWatermark?: string;
  errorTitle: string;
  errorHint: string;
  retryLabel: string;
}

export function SmartMedia({
  src,
  alt,
  width,
  height,
  aspectClass = "aspect-[16/10]",
  imgClassName = "object-cover",
  loading = "lazy",
  protectedWatermark,
  errorTitle,
  errorHint,
  retryLabel,
}: SmartMediaProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, attempt]);

  const isProtected = Boolean(protectedWatermark);

  const handleRetry = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setFailed(false);
    setLoaded(false);
    setAttempt((n) => n + 1);
  };

  return (
    <div
      onContextMenu={isProtected ? (e) => e.preventDefault() : undefined}
      onDragStart={isProtected ? (e) => e.preventDefault() : undefined}
      className={`relative w-full overflow-hidden bg-[var(--surface-subtle)] ${aspectClass} ${
        isProtected ? "protected-media select-none" : ""
      }`}
    >
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[var(--surface-subtle)]"
        />
      )}

      {failed ? (
        <div
          role="status"
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
        >
          <p className="font-mono text-xs font-bold uppercase text-[var(--accent-vermilion)]">
            {errorTitle}
          </p>
          <p className="max-w-[34ch] text-xs text-[var(--ink-muted)]">{errorHint}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-1 inline-flex min-h-9 items-center gap-1.5 border-2 border-[var(--ink-border)] bg-[var(--surface-panel)] px-3 text-xs font-bold text-[var(--ink-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {retryLabel}
          </button>
        </div>
      ) : (
        <>
          <img
            ref={imgRef}
            key={`${src}-${attempt}`}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={loading}
            decoding="async"
            draggable={!isProtected}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full transition-opacity duration-300 ${imgClassName} ${
              loaded ? "opacity-100" : "opacity-0"
            } ${isProtected ? "pointer-events-none select-none" : ""}`}
          />
          {protectedWatermark && <CompanyWatermark label={protectedWatermark} />}
        </>
      )}
    </div>
  );
}
