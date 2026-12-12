import { useState } from "react";
import { CASE_047, filterSyslogs } from "../data/caseData";
import { LogEntry } from "../types/os";

const LEVELS: Array<"ALL" | LogEntry["level"]> = ["ALL", "INFO", "WARN", "ALERT"];

const LEVEL_COLORS: Record<LogEntry["level"], string> = {
  INFO: "var(--accent-mint)",
  WARN: "var(--accent-amber)",
  ALERT: "var(--accent-maroon)",
};

export function LogsApp() {
  const [level, setLevel] = useState<"ALL" | LogEntry["level"]>("ALL");
  const [query, setQuery] = useState("");

  const filtered = filterSyslogs(CASE_047.logs, level, query);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "var(--font-mono)", fontSize: 11 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setLevel(lvl)}
            style={{
              background: level === lvl ? "var(--accent-mint)" : "var(--bg-elevated)",
              color: level === lvl ? "#111113" : "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: 4,
              padding: "3px 7px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 10,
            }}
          >
            {lvl}
          </button>
        ))}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter service/msg..."
          style={{
            flex: 1,
            background: "var(--bg-canvas)",
            color: "var(--text-primary)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 4,
            padding: "4px 8px",
            fontFamily: "inherit",
            fontSize: 11,
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          maxHeight: 162,
          overflowY: "auto",
          paddingRight: 2,
        }}
      >
        {filtered.map((entry) => (
          <div
            key={entry.id}
            style={{
              padding: "6px 8px",
              background: "var(--bg-canvas)",
              border: "1px solid var(--border-subtle)",
              borderRadius: 5,
              lineHeight: 1.4,
            }}
          >
            <div style={{ display: "flex", gap: 8, marginBottom: 2 }}>
              <span style={{ color: "var(--text-muted)" }}>{entry.timestamp}</span>
              <strong style={{ color: LEVEL_COLORS[entry.level] }}>[{entry.level}]</strong>
              <span style={{ color: "var(--text-primary)" }}>{entry.service}</span>
            </div>
            <div style={{ color: "var(--text-muted)" }}>{entry.message}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ color: "var(--text-muted)", padding: 8 }}>No journal events match current filter.</p>
        )}
      </div>
    </div>
  );
}
