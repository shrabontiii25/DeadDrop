import { describe, expect, it } from "vitest";
import { CASE_047, filterSyslogs, verifyVaultPin } from "../src/data/caseData";

describe("verifyVaultPin", () => {
  it("accepts the exact Case #047 override PIN", () => {
    expect(verifyVaultPin("3409")).toBe(true);
    expect(verifyVaultPin(" 3409 ")).toBe(true);
  });

  it("rejects incorrect or partial PINs", () => {
    expect(verifyVaultPin("3408")).toBe(false);
    expect(verifyVaultPin("340")).toBe(false);
    expect(verifyVaultPin("")).toBe(false);
  });
});

describe("filterSyslogs", () => {
  it("filters entries by severity level", () => {
    const alerts = filterSyslogs(CASE_047.logs, "ALERT", "");
    expect(alerts).toHaveLength(3);
    expect(alerts.every((entry) => entry.level === "ALERT")).toBe(true);
  });

  it("filters entries by case-insensitive keyword across service and message", () => {
    const relayMatches = filterSyslogs(CASE_047.logs, "ALL", "echo-77");
    expect(relayMatches).toHaveLength(1);
    expect(relayMatches[0].service).toBe("comms-relay");
  });
});
