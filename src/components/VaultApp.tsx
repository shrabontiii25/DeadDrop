import { useEffect, useState } from "react";
import { verifyVaultPin } from "../data/caseData";
import { CaseConfig } from "../types/os";
import { audioEngine } from "../utils/audioSynth";

interface VaultAppProps {
  activeCase: CaseConfig;
  onUnlock: () => void;
}

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "CLR", "0", "ENT"];

export function VaultApp({ activeCase, onUnlock }: VaultAppProps) {
  const [pin, setPin] = useState("");
  const [statusMsg, setStatusMsg] = useState("ENTER 4-DIGIT PIN");
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    setPin("");
    setStatusMsg("ENTER 4-DIGIT PIN");
    setAttempts(0);
  }, [activeCase.caseId]);

  const handleKey = (key: string) => {
    if (key === "CLR") {
      audioEngine.playTone(320, 0.05);
      setPin("");
      setStatusMsg("CLEARED");
      return;
    }

    if (key === "ENT") {
      if (pin.length < 4) {
        audioEngine.playTone(220, 0.09, "sawtooth");
        setStatusMsg("4 DIGITS REQ");
        return;
      }
      if (verifyVaultPin(pin, activeCase.vaultPin)) {
        audioEngine.playTone(880, 0.18);
        setStatusMsg("ACCEPTED");
        onUnlock();
      } else {
        audioEngine.playTone(170, 0.18, "sawtooth");
        setAttempts((a) => a + 1);
        setPin("");
        setStatusMsg(`DENIED (${attempts + 1})`);
      }
      return;
    }

    if (pin.length < 4) {
      audioEngine.playTone(460 + Number(key) * 28, 0.055);
      setPin((prev) => prev + key);
    }
  };

  const slots = Array.from({ length: 4 }, (_, idx) => pin[idx] ?? "•");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <div
        style={{
          padding: "8px 10px",
          background: "var(--bg-canvas)",
          border: "1px solid var(--border-subtle)",
          borderRadius: 6,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ letterSpacing: 6, fontSize: 16, fontWeight: 700, color: "var(--accent-mint)" }}>
          {slots.join(" ")}
        </span>
        <span style={{ color: statusMsg.includes("DENIED") ? "var(--accent-maroon)" : "var(--text-muted)", fontSize: 10 }}>
          {statusMsg}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
        {KEYPAD.map((key) => {
          const isEnter = key === "ENT";
          const isClear = key === "CLR";
          return (
            <button
              key={key}
              onClick={() => handleKey(key)}
              style={{
                padding: "7px 0",
                borderRadius: 5,
                border: "1px solid var(--border-subtle)",
                background: isEnter
                  ? "var(--accent-mint)"
                  : isClear
                    ? "rgba(158, 42, 71, 0.25)"
                    : "var(--bg-elevated)",
                color: isEnter ? "#111113" : "var(--text-primary)",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 12,
              }}
            >
              {key}
            </button>
          );
        })}
      </div>
    </div>
  );
}
