import { describe, expect, it } from "vitest";
import { CASE_047 } from "../src/data/caseData";

describe("CASE_047 clue chain integrity", () => {
  it("derives vaultPin directly from knockPattern digits and rackSerialDigits", () => {
    const [burstOne, burstTwo] = CASE_047.knockPattern;
    const derivedPin = `${burstOne}${burstTwo}${CASE_047.rackSerialDigits}`;
    expect(derivedPin).toBe(CASE_047.vaultPin);
  });

  it("exposes the comms passphrase inside syslog.auth journal entries", () => {
    const hasPassphrase = CASE_047.logs.some((log) =>
      log.message.includes(CASE_047.commsPassphrase)
    );
    expect(hasPassphrase).toBe(true);
  });
});
