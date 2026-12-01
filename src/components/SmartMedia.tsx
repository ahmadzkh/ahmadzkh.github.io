import { useState } from "react";
import { RotateCcw } from "lucide-react";

interface SmartMediaProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  errorTitle: string;
  errorHint: string;
}

export function SmartMedia({
  src,
  alt,
  width,
  height,
  aspectClass = "aspect-[16/10]",
  imgClassName = "object-cover",
  loading = "lazy",
  errorTitle,
  errorHint,
}: SmartMediaProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const handleRetry = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setFailed(false);
    setLoaded(false);
    setAttempt((n) => n + 1);
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[var(--surface-subtle)] ${aspectClass}`}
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
            Retry
          </button>
        </div>
      ) : (
        <img
          key={`${src}-${attempt}`}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full transition-opacity duration-200 ${imgClassName} ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
