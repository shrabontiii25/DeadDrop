import { useEffect, useRef, useState } from "react";
import { AcousticApp } from "./components/AcousticApp";
import { BriefingApp } from "./components/BriefingApp";
import { CommsApp } from "./components/CommsApp";
import { DesktopIcon } from "./components/DesktopIcon";
import { EndScreenModal } from "./components/EndScreenModal";
import { ImageEnhancerApp } from "./components/ImageEnhancerApp";
import { LogsApp } from "./components/LogsApp";
import { PixelSprite } from "./components/PixelSprite";
import { VaultApp } from "./components/VaultApp";
import { WindowFrame } from "./components/WindowFrame";
import { CASES, getCaseById } from "./data/caseData";
import { AppId, GamePhase, WindowState } from "./types/os";
import { audioEngine } from "./utils/audioSynth";

const INITIAL_WINDOWS: WindowState[] = [
  { id: "brief", title: "Case Directive", fileName: "case.brief", isOpen: true, isMinimized: false, x: 146, y: 14, width: 350, height: 245, zIndex: 2 },
  { id: "audio", title: "Acoustic Analyzer", fileName: "beacon_capture.wav", isOpen: true, isMinimized: false, x: 146, y: 272, width: 350, height: 235, zIndex: 3 },
  { id: "image", title: "IR Photo Enhancer", fileName: "server_rack.png", isOpen: true, isMinimized: false, x: 510, y: 14, width: 360, height: 280, zIndex: 3 },
  { id: "logs", title: "Journal Telemetry", fileName: "syslog.auth", isOpen: false, isMinimized: false, x: 510, y: 308, width: 360, height: 230, zIndex: 2 },
  { id: "comms", title: "Local Relay", fileName: "comms.msg", isOpen: false, isMinimized: false, x: 540, y: 90, width: 350, height: 230, zIndex: 2 },
  { id: "vault", title: "Dead-Man Override", fileName: "vault.lock", isOpen: true, isMinimized: false, x: 884, y: 14, width: 276, height: 255, zIndex: 4 },
];

const ICON_SUBTITLES: Record<AppId, string> = {
  brief: "Brief & Guide",
  audio: "Audio Capture",
  image: "Bay Still",
  logs: "Auth Journal",
  comms: "Relay Thread",
  vault: "PIN Override",
};

export function App() {
  const [caseIndex, setCaseIndex] = useState<number>(0);
  const activeCase = CASES[caseIndex] ?? getCaseById(CASES[0].caseId);

  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const topZRef = useRef<number>(5);
  const [focusedId, setFocusedId] = useState<AppId>("vault");
  const [secondsLeft, setSecondsLeft] = useState<number>(activeCase.wipeDurationSec);
  const [phase, setPhase] = useState<GamePhase>("active");
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);

  const selectCase = (nextIdx: number) => {
    const normalizedIdx = ((nextIdx % CASES.length) + CASES.length) % CASES.length;
    const targetCase = CASES[normalizedIdx];
    audioEngine.playTone(620, 0.06);
    setCaseIndex(normalizedIdx);
    setSecondsLeft(targetCase.wipeDurationSec);
    setPhase("active");
    topZRef.current = 5;
    setWindows(INITIAL_WINDOWS);
    setFocusedId("vault");
  };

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

  const renderWindowContent = (id: AppId) => {
    switch (id) {
      case "brief":
        return <BriefingApp activeCase={activeCase} />;
      case "audio":
        return <AcousticApp activeCase={activeCase} />;
      case "image":
        return <ImageEnhancerApp activeCase={activeCase} />;
      case "logs":
        return <LogsApp activeCase={activeCase} />;
      case "comms":
        return <CommsApp activeCase={activeCase} />;
      case "vault":
        return <VaultApp activeCase={activeCase} onUnlock={() => setPhase("unlocked")} />;
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const isUrgent = secondsLeft <= 60;
  const timerColor = isUrgent ? "var(--accent-maroon)" : secondsLeft <= 180 ? "var(--accent-amber)" : "var(--accent-mint)";

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          height: 42,
          padding: "0 16px",
          background: "rgba(25, 24, 27, 0.92)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          zIndex: 500,
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <PixelSprite variant="operator" size={20} />
          <strong style={{ color: "var(--accent-mint)", letterSpacing: 0.6 }}>DEAD//DROP OS v2.4</strong>
          <select
            aria-label="Select Case Level"
            value={activeCase.caseId}
            onChange={(e) => {
              const idx = CASES.findIndex((c) => c.caseId === e.target.value);
              if (idx >= 0) selectCase(idx);
            }}
            style={{
              background: "var(--bg-elevated)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: 4,
              padding: "2px 7px",
              fontFamily: "inherit",
              fontSize: 11,
              cursor: "pointer",
            }}
          >
            {CASES.map((c) => (
              <option key={c.caseId} value={c.caseId}>
                {c.caseId} ({c.difficulty})
              </option>
            ))}
          </select>
          <span style={{ color: "var(--text-muted)" }}>{activeCase.workstation}</span>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span
            className={isUrgent ? "wipe-urgent" : undefined}
            style={{
              color: timerColor,
              fontWeight: 700,
              padding: "3px 10px",
              borderRadius: 5,
              background: "rgba(17, 17, 19, 0.75)",
              border: `1px solid ${timerColor}`,
            }}
          >
            WIPE IN {mins}:{secs}
          </span>
          <button
            type="button"
            onClick={() => setCrtEnabled((v) => !v)}
            style={{ background: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-subtle)", padding: "4px 9px", borderRadius: 5, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}
          >
            CRT: {crtEnabled ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            style={{ background: "var(--bg-elevated)", color: "var(--text-primary)", border: "1px solid var(--border-subtle)", padding: "4px 9px", borderRadius: 5, cursor: "pointer", fontFamily: "inherit", fontSize: 11 }}
          >
            AUDIO: {muted ? "MUTED" : "ON"}
          </button>
        </div>
      </header>

      <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <aside
          style={{
            position: "absolute",
            left: 12,
            top: 12,
            display: "flex",
            flexDirection: "column",
            gap: 6,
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
          height: 48,
          background: "rgba(25, 24, 27, 0.92)",
          backdropFilter: "blur(8px)",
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
            type="button"
            key={win.id}
            onClick={() => handleDockClick(win.id)}
            style={{
              background: win.isOpen ? "var(--bg-elevated)" : "transparent",
              color: win.isOpen && !win.isMinimized ? "var(--accent-mint)" : "var(--text-muted)",
              border: `1px solid ${focusedId === win.id && win.isOpen ? "rgba(94, 194, 143, 0.5)" : "var(--border-subtle)"}`,
              padding: "6px 12px",
              borderRadius: 6,
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
            }}
          >
            {win.fileName}
          </button>
        ))}
      </footer>

      <EndScreenModal
        activeCase={activeCase}
        phase={phase}
        secondsLeft={secondsLeft}
        onReset={() => selectCase(caseIndex)}
        onNextCase={() => selectCase(caseIndex + 1)}
      />
    </div>
  );
}
