const COLORS = ["var(--rose-deep)", "var(--mustard)", "var(--forest)", "var(--denim)", "var(--terracotta)", "var(--rose)"];

export function Bunting({ count = 9, className = "" }: { count?: number; className?: string }) {
  const flags = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <div className="mx-auto h-px w-[92%] bg-brown/25" />
      <div className="mx-auto flex w-[92%] justify-between">
        {flags.map((i) => (
          <div
            key={i}
            className="animate-sway h-6 w-4 sm:h-9 sm:w-6"
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            <div
              className="pennant h-full w-full shadow-sm"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
