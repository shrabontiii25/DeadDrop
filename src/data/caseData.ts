import { CaseConfig, LogEntry } from "../types/os";

export const CASES: CaseConfig[] = [
  {
    caseId: "CASE #047",
    title: "Airgapped Bay Override",
    difficulty: "STANDARD",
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
        body: "Left the bay camera still in server_rack.png. Boost gain or flip IR Night Vision to read the stenciled 2-digit tag.",
      },
      {
        id: "MSG-02",
        sender: "OPERATOR",
        timestamp: "02:17",
        body: "Vault PIN order: [Knock Burst 1][Knock Burst 2][Rack Bay 2-Digit Tag]. Disarm before 00:00.",
      },
    ],
  },
  {
    caseId: "CASE #088",
    title: "Sub-Basement Relay Leak",
    difficulty: "ELEVATED",
    workstation: "NODE-B2-14 // ISOLATED",
    wipeDurationSec: 330,
    knockPattern: [2, 5],
    rackSerialDigits: "27",
    vaultPin: "2527",
    commsPassphrase: "KESTREL-9",
    logs: [
      {
        id: "LOG-01",
        timestamp: "04:02:11",
        level: "INFO",
        service: "kernel",
        message: "Sub-basement thermal sensor loop online (19.4C)",
      },
      {
        id: "LOG-02",
        timestamp: "04:05:33",
        level: "WARN",
        service: "auth-audit",
        message: "Two hardware key taps logged prior to manual cabinet lock",
      },
      {
        id: "LOG-03",
        timestamp: "04:07:18",
        level: "ALERT",
        service: "comms-relay",
        message: "Session cipher handshake key: KESTREL-9",
      },
      {
        id: "LOG-04",
        timestamp: "04:09:04",
        level: "ALERT",
        service: "wipe-guard",
        message: "Accelerated wipe protocol active. Verify relay instructions before entry.",
      },
    ],
    messages: [
      {
        id: "MSG-01",
        sender: "N. SHARIF",
        timestamp: "04:06",
        body: "Check beacon_capture.wav for the two knock bursts, then inspect server_rack.png with IR enabled for the 2-digit bay.",
      },
      {
        id: "MSG-02",
        sender: "OPERATOR",
        timestamp: "04:08",
        body: "PIN format: [First Burst][Second Burst][Bay Tag]. Keep moving—wipe timer is shorter on NODE-B2-14.",
      },
    ],
  },
  {
    caseId: "CASE #112",
    title: "Blackout Vault Lockdown",
    difficulty: "CRITICAL",
    workstation: "NODE-VOID-01 // EMERGENCY",
    wipeDurationSec: 240,
    knockPattern: [5, 2],
    rackSerialDigits: "84",
    vaultPin: "5284",
    commsPassphrase: "SOLSTICE-4",
    logs: [
      {
        id: "LOG-01",
        timestamp: "23:41:09",
        level: "WARN",
        service: "ups-monitor",
        message: "Mains power lost; running on reserve battery bank",
      },
      {
        id: "LOG-02",
        timestamp: "23:43:27",
        level: "ALERT",
        service: "comms-relay",
        message: "Emergency relay passphrase issued: SOLSTICE-4",
      },
      {
        id: "LOG-03",
        timestamp: "23:45:12",
        level: "ALERT",
        service: "wipe-guard",
        message: "Critical wipe countdown armed (04:00 window).",
      },
    ],
    messages: [
      {
        id: "MSG-01",
        sender: "V. RAO",
        timestamp: "23:44",
        body: "Low-light camera in server_rack.png is heavily underexposed. Crank contrast and IR Night Vision to read the bay stencil.",
      },
      {
        id: "MSG-02",
        sender: "OPERATOR",
        timestamp: "23:45",
        body: "Assemble PIN as [Burst 1][Burst 2][Bay Tag]. Only 4 minutes on the clock.",
      },
    ],
  },
];

export const CASE_047: CaseConfig = CASES[0];

export function getCaseById(caseId: string): CaseConfig {
  return CASES.find((c) => c.caseId === caseId) ?? CASES[0];
}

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
