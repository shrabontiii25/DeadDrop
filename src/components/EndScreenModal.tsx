import { CaseConfig, GamePhase } from "../types/os";

interface EndScreenModalProps {
  activeCase: CaseConfig;
  phase: GamePhase;
  secondsLeft: number;
  onReset: () => void;
  onNextCase: () => void;
}

export function EndScreenModal({ activeCase, phase, secondsLeft, onReset, onNextCase }: EndScreenModalProps) {
  if (phase === "active") return null;

  const won = phase === "unlocked";
  const elapsed = activeCase.wipeDurationSec - secondsLeft;
  const mins = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const secs = String(elapsed % 60).padStart(2, "0");

  return (
    <div
      className="win-animate"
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
          {activeCase.caseId} // {won ? "WIPE ABORTED" : "DEAD-MAN TRIGGERED"}
        </div>

        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
          {won ? "Evidence Snapshot Preserved" : "Workstation Partition Zeroed"}
        </h2>

        <p style={{ color: "var(--text-muted)", fontSize: 12, lineHeight: 1.55 }}>
          {won
            ? `Override PIN ${activeCase.vaultPin} verified in ${mins}:${secs}. All workstation evidence artifacts remain intact.`
            : "Countdown reached 00:00 before the 4-digit override PIN was entered. Volatile volumes have been wiped."}
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          {won && (
            <button
              onClick={onNextCase}
              style={{
                flex: 1,
                background: "var(--accent-mint)",
                color: "#111113",
                border: "none",
                borderRadius: 6,
                padding: "9px 14px",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 12,
              }}
            >
              NEXT CASE →
            </button>
          )}
          <button
            onClick={onReset}
            style={{
              flex: won ? 0 : 1,
              background: won ? "var(--bg-elevated)" : "var(--accent-maroon)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: 6,
              padding: "9px 14px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 12,
            }}
          >
            RETRY CASE
          </button>
        </div>
      </div>
    </div>
  );
}
