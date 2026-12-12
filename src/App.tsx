import { useEffect, useState } from "react";
import { CASE_047 } from "./data/caseData";
import { AppId, GamePhase, WindowState } from "./types/os";
import { audioEngine } from "./utils/audioSynth";

const INITIAL_WINDOWS: WindowState[] = [
  { id: "audio", title: "Acoustic Analyzer", fileName: "beacon_capture.wav", isOpen: true, isMinimized: false, x: 48, y: 64, width: 420, height: 270, zIndex: 2 },
  { id: "image", title: "IR Photo Enhancer", fileName: "server_rack.png", isOpen: false, isMinimized: false, x: 110, y: 92, width: 420, height: 300, zIndex: 1 },
  { id: "logs", title: "Journal Telemetry", fileName: "syslog.auth", isOpen: true, isMinimized: false, x: 500, y: 64, width: 460, height: 270, zIndex: 3 },
  { id: "comms", title: "Local Relay", fileName: "comms.msg", isOpen: false, isMinimized: false, x: 180, y: 130, width: 400, height: 260, zIndex: 1 },
  { id: "vault", title: "Dead-Man Override", fileName: "vault.lock", isOpen: true, isMinimized: false, x: 500, y: 356, width: 340, height: 260, zIndex: 4 },
];

export function App() {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [secondsLeft, setSecondsLeft] = useState<number>(CASE_047.wipeDurationSec);
  const [phase] = useState<GamePhase>("active");
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  useEffect(() => {
    document.body.classList.toggle("crt-overlay", crtEnabled);
  }, [crtEnabled]);

  useEffect(() => {
    if (phase !== "active") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const toggleApp = (id: AppId) => {
    audioEngine.playTone(520, 0.05);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: !w.isOpen, isMinimized: false } : w))
    );
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setMuted(next);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const timerColor = secondsLeft <= 60 ? "var(--accent-maroon)" : secondsLeft <= 180 ? "var(--accent-amber)" : "var(--accent-mint)";

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          height: 40,
          padding: "0 16px",
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
        }}
      >
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <strong style={{ color: "var(--accent-mint)" }}>DEAD//DROP OS v2.4</strong>
          <span style={{ color: "var(--text-muted)" }}>{CASE_047.caseId}</span>
          <span style={{ color: "var(--text-muted)" }}>{CASE_047.workstation}</span>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ color: timerColor, fontWeight: 700 }}>
            WIPE IN {mins}:{secs}
          </span>
          <button
            onClick={() => setCrtEnabled((v) => !v)}
            style={{ background: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-subtle)", padding: "3px 8px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}
          >
            CRT: {crtEnabled ? "ON" : "OFF"}
          </button>
          <button
            onClick={toggleMute}
            style={{ background: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-subtle)", padding: "3px 8px", borderRadius: 4, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}
          >
            AUDIO: {muted ? "MUTED" : "ON"}
          </button>
        </div>
      </header>

      <main style={{ flex: 1, position: "relative", padding: 20 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {windows
            .filter((w) => w.isOpen && !w.isMinimized)
            .map((win) => (
              <section
                key={win.id}
                style={{
                  width: win.width,
                  minHeight: 180,
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: 8,
                  padding: 14,
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, borderBottom: "1px solid var(--border-subtle)", paddingBottom: 6 }}>
                  <span>{win.fileName}</span>
                  <span style={{ color: "var(--text-muted)" }}>{win.title}</span>
                </div>
                <p style={{ color: "var(--text-muted)" }}>Module scaffold ready — interactive view next.</p>
              </section>
            ))}
        </div>
      </main>

      <footer
        style={{
          height: 46,
          background: "var(--bg-surface)",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {windows.map((win) => (
          <button
            key={win.id}
            onClick={() => toggleApp(win.id)}
            style={{
              background: win.isOpen ? "var(--bg-elevated)" : "transparent",
              color: win.isOpen ? "var(--accent-mint)" : "var(--text-muted)",
              border: "1px solid var(--border-subtle)",
              padding: "5px 12px",
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
            }}
          >
            {win.fileName}
          </button>
        ))}
      </footer>
    </div>
  );
}
