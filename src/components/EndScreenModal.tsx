import { CASE_047 } from "../data/caseData";
import { GamePhase } from "../types/os";

interface EndScreenModalProps {
  phase: GamePhase;
  secondsLeft: number;
  onReset: () => void;
}

export function EndScreenModal({ phase, secondsLeft, onReset }: EndScreenModalProps) {
  if (phase === "active") return null;

  const won = phase === "unlocked";
  const elapsed = CASE_047.wipeDurationSec - secondsLeft;
  const mins = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const secs = String(elapsed % 60).padStart(2, "0");

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        background: "rgba(17, 17, 19, 0.86)",
        backdropFilter: "blur(6px)",
        display: "grid",
        placeItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 440,
          background: "var(--bg-surface)",
          border: `1px solid ${won ? "var(--accent-mint)" : "var(--accent-maroon)"}`,
          borderRadius: 10,
          padding: 24,
          fontFamily: "var(--font-mono)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ color: won ? "var(--accent-mint)" : "var(--accent-maroon)", fontSize: 12, fontWeight: 700 }}>
          {CASE_047.caseId} // {won ? "WIPE ABORTED" : "DEAD-MAN TRIGGERED"}
        </div>

        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
          {won ? "Evidence Snapshot Preserved" : "Workstation Partition Zeroed"}
        </h2>

        <p style={{ color: "var(--text-muted)", fontSize: 12, lineHeight: 1.55 }}>
          {won
            ? `Override PIN ${CASE_047.vaultPin} verified in ${mins}:${secs}. Acoustic capture, bay serial tag, and operator relay logs remain intact.`
            : "Countdown reached 00:00 before the 4-digit override PIN was entered. All volatile evidence volumes have been wiped."}
        </p>

        <button
          onClick={onReset}
          style={{
            marginTop: 4,
            background: won ? "var(--accent-mint)" : "var(--accent-maroon)",
            color: won ? "#111113" : "var(--text-primary)",
            border: "none",
            borderRadius: 6,
            padding: "9px 14px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: 12,
          }}
        >
          REBOOT WORKSTATION
        </button>
      </div>
    </div>
  );
}
