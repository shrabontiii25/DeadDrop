import { useEffect, useRef, useState } from "react";
import { CASE_047 } from "../data/caseData";

export function ImageEnhancerApp() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [brightness, setBrightness] = useState(55);
  const [contrast, setContrast] = useState(95);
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
      irMode ? "sepia(100%) hue-rotate(88deg) saturate(260%)" : ""
    }`;

    // Dark corridor backdrop
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#09090c");
    grad.addColorStop(1, "#121217");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Server rack enclosures
    ctx.fillStyle = "#14141a";
    ctx.fillRect(20, 12, 152, 132);
    ctx.fillRect(190, 12, 182, 132);

    // Rack blade units & telemetry LEDs
    for (let row = 0; row < 5; row++) {
      const y = 22 + row * 23;
      ctx.fillStyle = "#1c1c24";
      ctx.fillRect(30, y, 132, 15);
      ctx.fillStyle = row === 2 ? "#8c2740" : "#2f7354";
      ctx.fillRect(36, y + 5, 6, 5);
      ctx.fillStyle = "#2b2b36";
      ctx.fillRect(48, y + 6, 98, 3);
    }

    // Shadowed bay door plate concealing stenciled digits
    ctx.fillStyle = "#111116";
    ctx.fillRect(206, 28, 150, 98);
    ctx.strokeStyle = "#1e1e26";
    ctx.strokeRect(206, 28, 150, 98);

    // Low-contrast stencil (requires brightness/contrast boost or IR mode)
    ctx.fillStyle = irMode ? "#56a67e" : "#191920";
    ctx.font = "bold 10px JetBrains Mono, monospace";
    ctx.fillText("UNIT // SEC-B7", 220, 52);

    ctx.font = "bold 28px JetBrains Mono, monospace";
    ctx.fillText(`BAY ${CASE_047.rackSerialDigits}`, 220, 94);

    // Subtle sensor noise grain
    for (let i = 0; i < 260; i++) {
      const nx = (i * 73) % w;
      const ny = (i * 41) % h;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.18)";
      ctx.fillRect(nx, ny, 2, 2);
    }

    ctx.restore();

    // Crisp un-filtered CCTV HUD overlay
    ctx.strokeStyle = "rgba(94, 194, 143, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = "rgba(243, 239, 234, 0.65)";
    ctx.font = "10px JetBrains Mono, monospace";
    ctx.fillText("CAM-04 // 02:14:58 UTC", 16, 22);
    ctx.fillText(irMode ? "IR-NV ACTIVE" : "LOW-LIGHT RAW", w - 98, 22);
  }, [brightness, contrast, irMode]);

  const resetFilters = () => {
    setBrightness(55);
    setContrast(95);
    setIrMode(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <canvas
        ref={canvasRef}
        width={392}
        height={156}
        style={{ width: "100%", height: 156, borderRadius: 6, border: "1px solid var(--border-subtle)" }}
      />

      <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <span style={{ color: "var(--text-muted)", minWidth: 96 }}>GAIN {brightness}%</span>
        <input
          type="range"
          min={40}
          max={250}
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
          max={240}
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
            padding: "5px 10px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          IR NIGHT VISION: {irMode ? "ON" : "OFF"}
        </button>
        <button
          onClick={resetFilters}
          style={{
            background: "transparent",
            color: "var(--text-muted)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 5,
            padding: "5px 10px",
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
