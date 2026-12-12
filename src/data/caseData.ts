import { CaseConfig, LogEntry } from "../types/os";

export const CASE_047: CaseConfig = {
  caseId: "CASE #047",
  workstation: "NODE-KL-09 // AIRGAPPED",
  wipeDurationSec: 420,
  knockPattern: [3, 4],
  rackSerialDigits: "09",
  vaultPin: "3409",
  commsPassphrase: "ECHO-77",
  logs: [
    {
      id: "LOG-01",
      timestamp: "02:11:04",
      level: "INFO",
      service: "systemd-journal",
      message: "Mounted read-only evidence snapshot /dev/nvme0n1p3",
    },
    {
      id: "LOG-02",
      timestamp: "02:14:19",
      level: "WARN",
      service: "sshd[1842]",
      message: "Session closed for user operator (pty/0)",
    },
    {
      id: "LOG-03",
      timestamp: "02:16:45",
      level: "ALERT",
      service: "audio-daemon",
      message: "Captured acoustic knock burst on mic0 -> saved beacon_capture.wav",
    },
    {
      id: "LOG-04",
      timestamp: "02:18:02",
      level: "ALERT",
      service: "comms-relay",
      message: "Encrypted thread locked with session key: ECHO-77",
    },
    {
      id: "LOG-05",
      timestamp: "02:19:50",
      level: "ALERT",
      service: "wipe-guard",
      message: "Dead-man wipe armed. Combine acoustic burst digits + rack bay tag.",
    },
  ],
  messages: [
    {
      id: "MSG-01",
      sender: "V. RAO",
      timestamp: "02:15",
      body: "Left the bay camera still in server_rack.png. Boost brightness/IR to read the stenciled 2-digit tag.",
    },
    {
      id: "MSG-02",
      sender: "OPERATOR",
      timestamp: "02:17",
      body: "Vault PIN order: [Knock Burst 1][Knock Burst 2][Rack Bay 2-Digit Tag]. Do not let the timer hit zero.",
    },
  ],
};

export function verifyVaultPin(input: string, expected: string = CASE_047.vaultPin): boolean {
  return input.trim() === expected;
}

export function filterSyslogs(
  logs: LogEntry[],
  levelFilter: "ALL" | LogEntry["level"],
  query: string
): LogEntry[] {
  const normalized = query.trim().toLowerCase();
  return logs.filter((entry) => {
    const matchesLevel = levelFilter === "ALL" || entry.level === levelFilter;
    const matchesQuery =
      !normalized ||
      entry.message.toLowerCase().includes(normalized) ||
      entry.service.toLowerCase().includes(normalized);
    return matchesLevel && matchesQuery;
  });
}
