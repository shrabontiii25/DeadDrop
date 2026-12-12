import { useState } from "react";
import { CASE_047 } from "../data/caseData";

const STEPS = [
  { id: "s1", label: "Inspect beacon_capture.wav and count both acoustic knock bursts." },
  { id: "s2", label: "Boost gain or enable IR Night Vision in server_rack.png for the 2-digit bay tag." },
  { id: "s3", label: "Find the comms-relay key in syslog.auth and decrypt comms.msg for PIN order." },
  { id: "s4", label: "Enter the 4-digit override PIN into vault.lock before the wipe timer expires." },
];

export function BriefingApp() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 12, lineHeight: 1.5 }}>
      <div
        style={{
          padding: "8px 10px",
          background: "rgba(158, 42, 71, 0.14)",
          border: "1px solid rgba(158, 42, 71, 0.45)",
          borderRadius: 6,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--text-primary)",
        }}
      >
        <strong style={{ color: "var(--accent-maroon)" }}>DIRECTIVE // {CASE_047.caseId}:</strong> Remote dead-man wipe armed on airgapped node. Reconstruct the 4-digit override PIN from local artifacts.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {STEPS.map((step, index) => {
          const done = Boolean(checked[step.id]);
          return (
            <button
              key={step.id}
              onClick={() => toggle(step.id)}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                textAlign: "left",
                padding: "6px 8px",
                background: "var(--bg-canvas)",
                border: "1px solid var(--border-subtle)",
                borderRadius: 6,
                color: done ? "var(--text-muted)" : "var(--text-primary)",
                textDecoration: done ? "line-through" : "none",
                cursor: "pointer",
                fontSize: 11.5,
              }}
            >
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-mint)", fontWeight: 700 }}>
                [{done ? "✓" : index + 1}]
              </span>
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
