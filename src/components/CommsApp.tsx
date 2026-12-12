import { FormEvent, useEffect, useState } from "react";
import { CaseConfig } from "../types/os";
import { audioEngine } from "../utils/audioSynth";
import { PixelSprite } from "./PixelSprite";

interface CommsAppProps {
  activeCase: CaseConfig;
}

export function CommsApp({ activeCase }: CommsAppProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setUnlocked(false);
    setPassInput("");
    setError("");
  }, [activeCase.caseId]);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passInput.trim().toUpperCase() === activeCase.commsPassphrase) {
      audioEngine.playTone(740, 0.1);
      setUnlocked(true);
      setError("");
    } else {
      audioEngine.playTone(190, 0.14, "sawtooth");
      setError("INVALID SESSION KEY — CHECK SYSLOG.AUTH");
    }
  };

  if (!unlocked) {
    return (
      <form
        onSubmit={handleUnlock}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          justifyContent: "center",
          flex: 1,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--accent-amber)", fontWeight: 700 }}>
          <PixelSprite variant="bot" size={22} />
          <span>ENCRYPTED RELAY CHANNEL</span>
        </div>
        <p style={{ color: "var(--text-muted)", lineHeight: 1.45 }}>
          Enter the session key recorded by <code>comms-relay</code> in <code>syslog.auth</code> to decrypt operator messages.
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="text"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            placeholder="Session key..."
            style={{
              flex: 1,
              background: "var(--bg-canvas)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: 5,
              padding: "6px 10px",
              fontFamily: "inherit",
            }}
          />
          <button
            type="submit"
            style={{
              background: "var(--accent-mint)",
              color: "#111113",
              border: "none",
              borderRadius: 5,
              padding: "6px 12px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            DECRYPT
          </button>
        </div>
        {error && <span style={{ color: "var(--accent-maroon)" }}>{error}</span>}
      </form>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <div style={{ color: "var(--accent-mint)", fontWeight: 700 }}>CHANNEL DECRYPTED // {activeCase.commsPassphrase}</div>
      {activeCase.messages.map((msg, idx) => (
        <div
          key={msg.id}
          style={{
            padding: "8px 10px",
            background: "var(--bg-canvas)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 6,
            lineHeight: 1.45,
            display: "flex",
            gap: 8,
            alignItems: "flex-start",
          }}
        >
          <PixelSprite variant={idx === 0 ? "analyst" : "operator"} size={22} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
              <strong style={{ color: "var(--accent-mint)" }}>{msg.sender}</strong>
              <span style={{ color: "var(--text-muted)" }}>{msg.timestamp} UTC</span>
            </div>
            <p style={{ color: "var(--text-primary)" }}>{msg.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
