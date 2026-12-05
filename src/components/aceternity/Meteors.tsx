import { cn } from "@/lib/utils";

type MeteorStyle = React.CSSProperties;

/**
 * PRNG deterministik (LCG) agar posisi meteor sama di server & klien
 * sehingga tidak memicu hydration mismatch, tanpa perlu state/effect.
 */
function seeded(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function buildStyles(number: number): MeteorStyle[] {
  const rand = seeded(2026);
  return Array.from({ length: number }).map(() => ({
    top: "-5%",
    left: `${Math.floor(rand() * 100)}%`,
    animationDelay: `${(rand() * 5).toFixed(2)}s`,
    animationDuration: `${Math.floor(rand() * 4) + 5}s`,
  }));
}

/** Efek meteor jatuh ala Magic UI. */
export function Meteors({
  number = 14,
  className,
}: {
  number?: number;
  className?: string;
}) {
  const styles = buildStyles(number);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {styles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className="animate-meteor absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-sky-300 shadow-[0_0_0_1px_#ffffff10] before:absolute before:top-1/2 before:h-px before:w-[60px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-sky-300 before:to-transparent before:content-['']"
        />
      ))}
    </div>
  );
}
