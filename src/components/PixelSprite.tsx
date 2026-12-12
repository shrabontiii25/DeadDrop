interface PixelSpriteProps {
  variant: "operator" | "analyst" | "bot";
  size?: number;
  animate?: boolean;
}

const PALETTES: Record<PixelSpriteProps["variant"], { primary: string; secondary: string; eye: string }> = {
  operator: { primary: "#5ec28f", secondary: "#27252c", eye: "#f3efea" },
  analyst: { primary: "#e09f3e", secondary: "#27252c", eye: "#f3efea" },
  bot: { primary: "#9e2a47", secondary: "#222026", eye: "#5ec28f" },
};

export function PixelSprite({ variant, size = 24, animate = true }: PixelSpriteProps) {
  const colors = PALETTES[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className={animate ? "pixel-bob" : undefined}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      {/* Hair / hood / antenna */}
      <rect x="3" y="1" width="6" height="1" fill={colors.primary} />
      <rect x="2" y="2" width="8" height="1" fill={colors.primary} />
      {/* Head */}
      <rect x="3" y="3" width="6" height="4" fill="#d9cfc4" />
      {/* Eyes */}
      <rect x="4" y="4" width="1" height="1" fill={colors.eye} />
      <rect x="7" y="4" width="1" height="1" fill={colors.eye} />
      {/* Torso */}
      <rect x="2" y="7" width="8" height="3" fill={colors.secondary} />
      <rect x="4" y="7" width="4" height="2" fill={colors.primary} />
      {/* Feet */}
      <rect x="3" y="10" width="2" height="1" fill={colors.primary} />
      <rect x="7" y="10" width="2" height="1" fill={colors.primary} />
    </svg>
  );
}
