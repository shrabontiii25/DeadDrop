import { MouseEvent as ReactMouseEvent, ReactNode, useRef } from "react";
import { AppId, WindowState } from "../types/os";

interface WindowFrameProps {
  win: WindowState;
  isFocused: boolean;
  onFocus: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  onMinimize: (id: AppId) => void;
  onClose: (id: AppId) => void;
  children: ReactNode;
}

export function WindowFrame({
  win,
  isFocused,
  onFocus,
  onMove,
  onMinimize,
  onClose,
  children,
}: WindowFrameProps) {
  const dragOrigin = useRef<{ offsetX: number; offsetY: number } | null>(null);

  const handleMouseDownTitle = (e: ReactMouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus(win.id);
    dragOrigin.current = {
      offsetX: e.clientX - win.x,
      offsetY: e.clientY - win.y,
    };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!dragOrigin.current) return;
      const nextX = Math.max(8, Math.min(window.innerWidth - 180, moveEvent.clientX - dragOrigin.current.offsetX));
      const nextY = Math.max(46, Math.min(window.innerHeight - 96, moveEvent.clientY - dragOrigin.current.offsetY));
      onMove(win.id, nextX, nextY);
    };

    const handleMouseUp = () => {
      dragOrigin.current = null;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <section
      className="win-animate"
      onMouseDown={() => onFocus(win.id)}
      style={{
        position: "absolute",
        left: win.x,
        top: win.y,
        width: win.width,
        minHeight: win.height,
        zIndex: win.zIndex,
        background: "var(--bg-surface)",
        border: `1px solid ${isFocused ? "rgba(94, 194, 143, 0.5)" : "var(--border-subtle)"}`,
        borderRadius: 8,
        boxShadow: isFocused ? "0 16px 36px rgba(0, 0, 0, 0.55)" : "0 8px 20px rgba(0, 0, 0, 0.35)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        transition: "border-color 150ms ease, box-shadow 150ms ease",
      }}
    >
      <div
        onMouseDown={handleMouseDownTitle}
        style={{
          height: 34,
          padding: "0 10px",
          background: isFocused ? "var(--bg-elevated)" : "#161518",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "grab",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            className={isFocused ? "status-pulse" : undefined}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: isFocused ? "var(--accent-mint)" : "var(--text-muted)",
            }}
          />
          <strong style={{ color: "var(--text-primary)" }}>{win.fileName}</strong>
          <span style={{ color: "var(--text-muted)" }}>— {win.title}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            type="button"
            onClick={() => onMinimize(win.id)}
            title="Minimize"
            aria-label="Minimize window"
            style={{
              width: 24,
              height: 24,
              padding: 0,
              borderRadius: 4,
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            _
          </button>
          <button
            type="button"
            onClick={() => onClose(win.id)}
            title="Close"
            aria-label="Close window"
            style={{
              width: 24,
              height: 24,
              padding: 0,
              borderRadius: 4,
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-surface)",
              color: "var(--accent-maroon)",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>
      </div>

      <div style={{ flex: 1, padding: 12, display: "flex", flexDirection: "column" }}>{children}</div>
    </section>
  );
}
