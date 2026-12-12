import { useState } from "react";
import { CaseConfig } from "../types/os";

interface BriefingAppProps {
  activeCase: CaseConfig;
}

const STEPS = [
  { id: "s1", label: "Play beacon_capture.wav & count both knock bursts." },
  { id: "s2", label: "Boost gain or toggle IR Night Vision for the 2-digit bay." },
  { id: "s3", label: "Find relay key in syslog.auth & decrypt comms.msg." },
  { id: "s4", label: "Enter the 4-digit PIN in vault.lock before wipe." },
];

export function BriefingApp({ activeCase }: BriefingAppProps) {
  const [tab, setTab] = useState<"mission" | "guide">("mission");
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 11.5, lineHeight: 1.4 }}>
      <div style={{ display: "flex", gap: 6, fontFamily: "var(--font-mono)", fontSize: 10.5 }}>
        <button
          onClick={() => setTab("mission")}
          style={{
            padding: "4px 9px",
            borderRadius: 4,
            border: "1px solid var(--border-subtle)",
            background: tab === "mission" ? "var(--accent-mint)" : "var(--bg-elevated)",
            color: tab === "mission" ? "#111113" : "var(--text-primary)",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          CHECKLIST
        </button>
        <button
          onClick={() => setTab("guide")}
          style={{
            padding: "4px 9px",
            borderRadius: 4,
            border: "1px solid var(--border-subtle)",
            background: tab === "guide" ? "var(--accent-mint)" : "var(--bg-elevated)",
            color: tab === "guide" ? "#111113" : "var(--text-primary)",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          HOW TO PLAY
        </button>
        <button
          onClick={() => setShowHint((v) => !v)}
          style={{
            marginLeft: "auto",
            padding: "4px 8px",
            borderRadius: 4,
            border: "1px solid var(--border-subtle)",
            background: "transparent",
            color: "var(--accent-amber)",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {showHint ? "HIDE HINT" : "HINT"}
        </button>
      </div>

      {tab === "guide" ? (
        <div
          style={{
            padding: "8px 10px",
            background: "var(--bg-canvas)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 6,
            color: "var(--text-muted)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontSize: 11,
          }}
        >
          <p style={{ color: "var(--text-primary)" }}>
            <strong>DeadDrop</strong> is a forensic puzzle game inside a simulated desktop OS. A remote-wipe timer counts down until your files are zeroed.
          </p>
          <p>
            Drag windows by their title bar, click icons or dock items to open apps, gather clues from audio, CCTV, logs, and chat, then type the 4-digit PIN into <code>vault.lock</code>.
          </p>
        </div>
      ) : (
        <>
          <div
            style={{
              padding: "6px 9px",
              background: "rgba(158, 42, 71, 0.14)",
              border: "1px solid rgba(158, 42, 71, 0.45)",
              borderRadius: 6,
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
            }}
          >
            <strong style={{ color: "var(--accent-maroon)" }}>{activeCase.caseId}:</strong> {activeCase.title}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {STEPS.map((step, index) => {
              const done = Boolean(checked[step.id]);
              return (
                <button
                  key={step.id}
                  onClick={() => toggle(step.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    textAlign: "left",
                    padding: "4.5px 8px",
                    background: "var(--bg-canvas)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 5,
                    color: done ? "var(--text-muted)" : "var(--text-primary)",
                    textDecoration: done ? "line-through" : "none",
                    cursor: "pointer",
                    fontSize: 11,
                  }}
                >
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-mint)", fontWeight: 700 }}>
                    [{done ? "✓" : index + 1}]
                  </span>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {showHint && (
        <div
          style={{
            padding: "5px 8px",
            background: "rgba(224, 159, 62, 0.12)",
            border: "1px solid rgba(224, 159, 62, 0.4)",
            borderRadius: 5,
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--accent-amber)",
          }}
        >
          KEY: {activeCase.commsPassphrase} · PATTERN: {activeCase.knockPattern[0]}-{activeCase.knockPattern[1]} · BAY: {activeCase.rackSerialDigits}
        </div>
      )}
    </div>
  );
}
