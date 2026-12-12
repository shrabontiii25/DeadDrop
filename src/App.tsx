import { useEffect, useRef, useState } from "react";
import { AcousticApp } from "./components/AcousticApp";
import { CommsApp } from "./components/CommsApp";
import { DesktopIcon } from "./components/DesktopIcon";
import { EndScreenModal } from "./components/EndScreenModal";
import { ImageEnhancerApp } from "./components/ImageEnhancerApp";
import { LogsApp } from "./components/LogsApp";
import { VaultApp } from "./components/VaultApp";
import { WindowFrame } from "./components/WindowFrame";
import { CASE_047 } from "./data/caseData";
import { AppId, GamePhase, WindowState } from "./types/os";
import { audioEngine } from "./utils/audioSynth";

const INITIAL_WINDOWS: WindowState[] = [
  { id: "audio", title: "Acoustic Analyzer", fileName: "beacon_capture.wav", isOpen: true, isMinimized: false, x: 156, y: 58, width: 420, height: 245, zIndex: 2 },
  { id: "image", title: "IR Photo Enhancer", fileName: "server_rack.png", isOpen: false, isMinimized: false, x: 184, y: 326, width: 420, height: 295, zIndex: 3 },
  { id: "logs", title: "Journal Telemetry", fileName: "syslog.auth", isOpen: true, isMinimized: false, x: 604, y: 58, width: 450, height: 260, zIndex: 3 },
  { id: "comms", title: "Local Relay", fileName: "comms.msg", isOpen: false, isMinimized: false, x: 220, y: 120, width: 400, height: 250, zIndex: 2 },
  { id: "vault", title: "Dead-Man Override", fileName: "vault.lock", isOpen: true, isMinimized: false, x: 604, y: 336, width: 340, height: 260, zIndex: 4 },
];

const ICON_SUBTITLES: Record<AppId, string> = {
  audio: "Audio Capture",
  image: "Bay Still",
  logs: "Auth Journal",
  comms: "Relay Thread",
  vault: "PIN Override",
};

export function App() {
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const topZRef = useRef<number>(5);
  const [focusedId, setFocusedId] = useState<AppId>("vault");
  const [secondsLeft, setSecondsLeft] = useState<number>(CASE_047.wipeDurationSec);
  const [phase, setPhase] = useState<GamePhase>("active");
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  useEffect(() => {
    document.body.classList.toggle("crt-overlay", crtEnabled);
  }, [crtEnabled]);

  useEffect(() => {
    if (phase !== "active") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPhase("wiped");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const focusWindow = (id: AppId) => {
    setFocusedId(id);
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  };

  const openOrFocusApp = (id: AppId) => {
    audioEngine.playTone(540, 0.045);
    setFocusedId(id);
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: nextZ } : w))
    );
  };

  const handleDockClick = (id: AppId) => {
    const target = windows.find((w) => w.id === id);
    if (!target) return;
    if (target.isOpen && !target.isMinimized && focusedId === id) {
      minimizeWindow(id);
    } else {
      openOrFocusApp(id);
    }
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  };

  const minimizeWindow = (id: AppId) => {
    audioEngine.playTone(360, 0.04);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
  };

  const closeWindow = (id: AppId) => {
    audioEngine.playTone(280, 0.05);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMinimized: false } : w)));
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setMuted(next);
  };

  const resetWorkstation = () => {
    topZRef.current = 5;
    setWindows(INITIAL_WINDOWS);
    setFocusedId("vault");
    setSecondsLeft(CASE_047.wipeDurationSec);
    setPhase("active");
  };

  const renderWindowContent = (id: AppId) => {
    switch (id) {
      case "audio":
        return <AcousticApp />;
      case "image":
        return <ImageEnhancerApp />;
      case "logs":
        return <LogsApp />;
      case "comms":
        return <CommsApp />;
      case "vault":
        return <VaultApp onUnlock={() => setPhase("unlocked")} />;
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const timerColor =
    secondsLeft <= 60 ? "var(--accent-maroon)" : secondsLeft <= 180 ? "var(--accent-amber)" : "var(--accent-mint)";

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
          zIndex: 500,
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

      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <aside
          style={{
            position: "absolute",
            left: 18,
            top: 18,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            zIndex: 1,
          }}
        >
          {windows.map((win) => (
            <DesktopIcon
              key={win.id}
              id={win.id}
              fileName={win.fileName}
              subtitle={ICON_SUBTITLES[win.id]}
              isOpen={win.isOpen}
              onOpen={openOrFocusApp}
            />
          ))}
        </aside>

        {windows
          .filter((w) => w.isOpen && !w.isMinimized)
          .map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              isFocused={focusedId === win.id}
              onFocus={focusWindow}
              onMove={moveWindow}
              onMinimize={minimizeWindow}
              onClose={closeWindow}
            >
              {renderWindowContent(win.id)}
            </WindowFrame>
          ))}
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
          zIndex: 500,
        }}
      >
        {windows.map((win) => (
          <button
            key={win.id}
            onClick={() => handleDockClick(win.id)}
            style={{
              background: win.isOpen ? "var(--bg-elevated)" : "transparent",
              color: win.isOpen && !win.isMinimized ? "var(--accent-mint)" : "var(--text-muted)",
              border: `1px solid ${focusedId === win.id && win.isOpen ? "rgba(94, 194, 143, 0.45)" : "var(--border-subtle)"}`,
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

      <EndScreenModal phase={phase} secondsLeft={secondsLeft} onReset={resetWorkstation} />
    </div>
  );
}
