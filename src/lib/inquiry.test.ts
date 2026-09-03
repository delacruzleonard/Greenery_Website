import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isHoneypotFilled, parseInquiry } from "@/lib/inquiry";
import { toTelHref } from "@/lib/cms";

describe("sprint 0 — harness", () => {
  it("gitignore excludes env files but allows .env.example", () => {
    const gitignore = readFileSync(path.join(process.cwd(), ".gitignore"), "utf8");
    expect(gitignore).toMatch(/^\.env$/m);
    expect(gitignore).toMatch(/^\.env\.local$/m);
    expect(gitignore).toContain("!.env.example");
  });
});

describe("inquiry validation", () => {
  it("rejects missing contact fields", () => {
    const result = parseInquiry({ intent: "staycation" });
    expect(result.ok).toBe(false);
  });

  it("accepts a valid staycation body", () => {
    const result = parseInquiry({
      intent: "staycation",
      name: "Ana Cruz",
      email: "ana@example.com",
      phone: "09171234567",
      adults: "2",
      children: "0",
      room: "single-villa",
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.intent).toBe("staycation");
      expect(result.data.adults).toBe(2);
    }
  });

  it("rejects unknown intent", () => {
    const result = parseInquiry({
      intent: "casino",
      name: "Ana Cruz",
      email: "ana@example.com",
      phone: "09171234567",
    });
    expect(result.ok).toBe(false);
  });

  it("treats honeypot as spam", () => {
    expect(isHoneypotFilled({ website: "http://spam.test" })).toBe(true);
    expect(isHoneypotFilled({ website: "" })).toBe(false);
  });
});

describe("public contact phone hrefs", () => {
  it("converts PH mobile numbers to tel links", () => {
    expect(toTelHref("0917 135 5668", "tel:+630000000000")).toBe("tel:+639171355668");
  });
});
