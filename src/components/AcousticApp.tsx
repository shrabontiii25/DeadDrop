import { useEffect, useMemo, useRef, useState } from "react";
import { CaseConfig } from "../types/os";
import { audioEngine } from "../utils/audioSynth";

interface AcousticAppProps {
  activeCase: CaseConfig;
}

const TOTAL_SEC = 3.8;

function buildSpikeTimes(pattern: [number, number]): number[] {
  const [first, second] = pattern;
  const times: number[] = [];
  for (let i = 0; i < first; i++) times.push(0.4 + i * 0.3);
  for (let j = 0; j < second; j++) times.push(2.1 + j * 0.3);
  return times;
}

export function AcousticApp({ activeCase }: AcousticAppProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<1 | 0.5>(1);
  const [progress, setProgress] = useState(0);

  const spikes = useMemo(() => buildSpikeTimes(activeCase.knockPattern), [activeCase.knockPattern]);

  useEffect(() => {
    setProgress(0);
    setIsPlaying(false);
  }, [activeCase.caseId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "#111113";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(243, 239, 234, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }

    const midY = h / 2;
    ctx.strokeStyle = "rgba(156, 152, 157, 0.35)";
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();

    for (let px = 4; px < w - 4; px += 4) {
      const t = (px / w) * TOTAL_SEC;
      let amp = 4 + ((px * 17) % 7);
      let isSpike = false;
      for (const s of spikes) {
        if (Math.abs(t - s) < 0.05) {
          amp = 42;
          isSpike = true;
          break;
        }
      }
      const passed = progress > 0 && px / w <= progress;
      ctx.fillStyle = isSpike
        ? passed
          ? "#9e2a47"
          : "#5ec28f"
        : "rgba(156, 152, 157, 0.35)";
      ctx.fillRect(px, midY - amp, 2.5, amp * 2);
    }

    if (progress > 0) {
      const cursorX = progress * w;
      ctx.strokeStyle = "#f3efea";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cursorX, 4);
      ctx.lineTo(cursorX, h - 4);
      ctx.stroke();
    }
  }, [progress, spikes]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startPlayback = (rate: 1 | 0.5) => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setSpeed(rate);
    setIsPlaying(true);
    setProgress(0);

    for (const t of spikes) {
      audioEngine.playKnock(t / rate);
    }

    const durationMs = (TOTAL_SEC / rate) * 1000;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / durationMs);
      setProgress(ratio);
      if (ratio < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setIsPlaying(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)" }}>
        <span>SAMPLE: 44.1kHz MONO // MIC0</span>
        <span>{isPlaying ? `PLAYING (${speed}x)` : "READY"}</span>
      </div>

      <canvas
        ref={canvasRef}
        width={382}
        height={110}
        style={{ width: "100%", height: 110, borderRadius: 6, border: "1px solid var(--border-subtle)" }}
      />

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button
          onClick={() => startPlayback(1)}
          style={{
            background: "var(--accent-mint)",
            color: "#111113",
            border: "none",
            borderRadius: 5,
            padding: "5px 10px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          ▶ PLAY 1.0x
        </button>
        <button
          onClick={() => startPlayback(0.5)}
          style={{
            background: "var(--bg-elevated)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 5,
            padding: "5px 10px",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          ▶ 0.5x SLOW
        </button>
        <span style={{ marginLeft: "auto", color: "var(--text-muted)" }}>COUNT BURST SPIKES</span>
      </div>
    </div>
  );
}
