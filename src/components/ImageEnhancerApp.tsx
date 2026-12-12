import { useEffect, useRef, useState } from "react";
import { CASE_047 } from "../data/caseData";

export function ImageEnhancerApp() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [brightness, setBrightness] = useState(65);
  const [contrast, setContrast] = useState(100);
  const [irMode, setIrMode] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.save();
    ctx.clearRect(0, 0, w, h);

    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) ${
      irMode ? "hue-rotate(95deg) saturate(190%)" : ""
    }`;

    // Dark server room frame
    ctx.fillStyle = "#0b0b0e";
    ctx.fillRect(0, 0, w, h);

    // Rack chassis columns
    ctx.fillStyle = "#141419";
    ctx.fillRect(24, 14, 150, 126);
    ctx.fillRect(196, 14, 172, 126);

    // Server blade slots & subtle LEDs
    for (let row = 0; row < 5; row++) {
      const y = 24 + row * 22;
      ctx.fillStyle = "#1c1c23";
      ctx.fillRect(34, y, 130, 14);
      ctx.fillStyle = row % 2 === 0 ? "#2e6f52" : "#6e2639";
      ctx.fillRect(40, y + 5, 5, 4);
    }

    // Shadowed bay plate hiding the 2-digit serial stencil
    ctx.fillStyle = "#16161b";
    ctx.fillRect(212, 34, 140, 86);
    ctx.strokeStyle = "#222229";
    ctx.strokeRect(212, 34, 140, 86);

    ctx.fillStyle = irMode ? "#4c8f6e" : "#26262f";
    ctx.font = "bold 11px JetBrains Mono, monospace";
    ctx.fillText("RACK UNIT // SEC-B", 224, 58);

    ctx.font = "bold 26px JetBrains Mono, monospace";
    ctx.fillText(`BAY ${CASE_047.rackSerialDigits}`, 224, 96);

    ctx.restore();
  }, [brightness, contrast, irMode]);

  const resetFilters = () => {
    setBrightness(65);
    setContrast(100);
    setIrMode(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <canvas
        ref={canvasRef}
        width={392}
        height={150}
        style={{ width: "100%", height: 150, borderRadius: 6, border: "1px solid var(--border-subtle)" }}
      />

      <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <span style={{ color: "var(--text-muted)", minWidth: 96 }}>BRIGHT {brightness}%</span>
        <input
          type="range"
          min={40}
          max={240}
          value={brightness}
          onChange={(e) => setBrightness(Number(e.target.value))}
          style={{ flex: 1 }}
        />
      </label>

      <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <span style={{ color: "var(--text-muted)", minWidth: 96 }}>CONTRAST {contrast}%</span>
        <input
          type="range"
          min={80}
          max={220}
          value={contrast}
          onChange={(e) => setContrast(Number(e.target.value))}
          style={{ flex: 1 }}
        />
      </label>

      <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
        <button
          onClick={() => setIrMode((v) => !v)}
          style={{
            background: irMode ? "var(--accent-mint)" : "var(--bg-elevated)",
            color: irMode ? "#111113" : "var(--text-primary)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 5,
            padding: "4px 10px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          IR FILTER: {irMode ? "ON" : "OFF"}
        </button>
        <button
          onClick={resetFilters}
          style={{
            background: "transparent",
            color: "var(--text-muted)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 5,
            padding: "4px 10px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          RESET
        </button>
      </div>
    </div>
  );
}
