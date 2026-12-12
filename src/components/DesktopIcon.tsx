import { AppId } from "../types/os";

interface DesktopIconProps {
  id: AppId;
  fileName: string;
  subtitle: string;
  isOpen: boolean;
  onOpen: (id: AppId) => void;
}

const GLYPHS: Record<AppId, string> = {
  audio: "WAV",
  image: "IMG",
  logs: "LOG",
  comms: "MSG",
  vault: "KEY",
};

export function DesktopIcon({ id, fileName, subtitle, isOpen, onOpen }: DesktopIconProps) {
  return (
    <button
      onClick={() => onOpen(id)}
      style={{
        width: 112,
        padding: "10px 8px",
        background: isOpen ? "rgba(94, 194, 143, 0.08)" : "rgba(25, 24, 27, 0.72)",
        border: `1px solid ${isOpen ? "rgba(94, 194, 143, 0.35)" : "var(--border-subtle)"}`,
        borderRadius: 8,
        color: "var(--text-primary)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
        fontFamily: "var(--font-mono)",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 38,
          height: 32,
          borderRadius: 6,
          background: "var(--bg-elevated)",
          border: "1px solid var(--border-subtle)",
          display: "grid",
          placeItems: "center",
          fontSize: 11,
          fontWeight: 700,
          color: isOpen ? "var(--accent-mint)" : "var(--text-primary)",
        }}
      >
        {GLYPHS[id]}
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, wordBreak: "break-all" }}>{fileName}</span>
      <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{subtitle}</span>
    </button>
  );
}
