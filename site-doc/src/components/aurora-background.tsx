export interface AuroraBackgroundProps {
  className?: string;
  fullViewport?: boolean;
  starCount?: number;
  gradientColors?: [string, string];
  pulseDuration?: number;
  ariaLabel?: string;
}

const defaultGradientColors: [string, string] = [
  "rgba(28,74,55,0.18)",
  "rgba(156,196,113,0.16)",
];

export function AuroraBackground({
  className = "",
  fullViewport = false,
  starCount = 50,
  gradientColors = defaultGradientColors,
  pulseDuration = 10,
  ariaLabel,
}: AuroraBackgroundProps) {
  const [colorA, colorB] = gradientColors;
  const count = Math.max(0, Math.floor(starCount));
  const duration = pulseDuration > 0 ? pulseDuration : 10;

  return (
    <div
      className={`aurora-background pointer-events-none ${fullViewport ? "fixed" : "absolute"} inset-0 overflow-hidden ${className}`}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      style={{
        "--aurora-color-a": colorA,
        "--aurora-color-b": colorB,
      } as any}
    >
      <div
        className="aurora-gradients absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 18% 22%, ${colorA} 0%, transparent 58%),
            radial-gradient(circle at 82% 76%, ${colorB} 0%, transparent 60%)
          `,
          animationDuration: `${duration}s`,
        }}
      />
      <div className="absolute inset-0 mix-blend-screen">
        <div className="aurora-blob aurora-blob-a absolute -left-1/4 -top-1/4 h-1/2 w-1/2 rounded-full blur-3xl" />
        <div className="aurora-blob aurora-blob-b absolute -bottom-1/4 -right-1/4 h-1/2 w-1/2 rounded-full blur-3xl" />
        <div className="aurora-blob aurora-blob-c absolute left-1/3 top-1/3 h-1/3 w-1/3 rounded-full blur-3xl" />
      </div>
      <div className="absolute inset-0">
        {Array.from({ length: count }, (_, index) => {
          const left = (index * 37 + 11) % 100;
          const top = (index * 61 + 17) % 100;
          const starDuration = 2 + ((index * 7) % 30) / 10;
          const starDelay = ((index * 13) % 50) / 10;

          return (
            <span
              key={index}
              className="aurora-star absolute h-0.5 w-0.5 rounded-full bg-white/70"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDuration: `${starDuration}s`,
                animationDelay: `${starDelay}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
