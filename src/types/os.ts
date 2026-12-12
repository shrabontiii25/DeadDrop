export type AppId = "brief" | "audio" | "image" | "logs" | "comms" | "vault";

export type GamePhase = "active" | "unlocked" | "wiped";

export interface WindowState {
  id: AppId;
  title: string;
  fileName: string;
  isOpen: boolean;
  isMinimized: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: "INFO" | "WARN" | "ALERT";
  service: string;
  message: string;
}

export interface MessageEntry {
  id: string;
  sender: string;
  timestamp: string;
  body: string;
}

export interface CaseConfig {
  caseId: string;
  title: string;
  difficulty: "STANDARD" | "ELEVATED" | "CRITICAL";
  workstation: string;
  wipeDurationSec: number;
  knockPattern: [number, number];
  rackSerialDigits: string;
  vaultPin: string;
  commsPassphrase: string;
  logs: LogEntry[];
  messages: MessageEntry[];
}
