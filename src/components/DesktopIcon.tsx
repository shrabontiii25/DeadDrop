import { ReactNode } from "react";
import { AppId } from "../types/os";

interface DesktopIconProps {
  id: AppId;
  fileName: string;
  subtitle: string;
  isOpen: boolean;
  onOpen: (id: AppId) => void;
}

const ICONS: Record<AppId, ReactNode> = {
  brief: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  ),
  audio: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 12h2l2-5 3 10 3-12 3 9 2-2h3" />
    </svg>
  ),
  image: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-5-5L5 20" />
    </svg>
  ),
  logs: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  ),
  comms: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  vault: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
};

export function DesktopIcon({ id, fileName, subtitle, isOpen, onOpen }: DesktopIconProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      style={{
        width: 118,
        height: 68,
        padding: "6px 7px",
        background: isOpen ? "rgba(94, 194, 143, 0.09)" : "rgba(25, 24, 27, 0.82)",
        border: `1px solid ${isOpen ? "rgba(94, 194, 143, 0.42)" : "var(--border-subtle)"}`,
        borderRadius: 8,
        color: "var(--text-primary)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        flexShrink: 0,
        cursor: "pointer",
        transition: "border-color 140ms ease, background 140ms ease",
      }}
    >
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: 6,
          background: isOpen ? "rgba(94, 194, 143, 0.14)" : "var(--bg-elevated)",
          border: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: isOpen ? "var(--accent-mint)" : "var(--text-primary)",
        }}
      >
        {ICONS[id]}
      </div>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 9.5,
          fontWeight: 600,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth: "100%",
        }}
      >
        {fileName}
      </span>
      <span style={{ fontSize: 9.5, color: "var(--text-muted)", lineHeight: 1.1 }}>{subtitle}</span>
    </button>
  );
}
