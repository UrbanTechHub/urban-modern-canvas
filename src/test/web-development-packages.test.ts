import { describe, expect, it } from "vitest";
import { webDevelopmentPackages } from "@/lib/services";

describe("web development package pricing", () => {
  it("keeps Bronze at ₦165,000", () => {
    expect(webDevelopmentPackages.find((plan) => plan.name === "Bronze")?.price).toBe(165000);
  });

  it("keeps Silver at ₦310,000", () => {
    expect(webDevelopmentPackages.find((plan) => plan.name === "Silver")?.price).toBe(310000);
  });

  it("keeps Gold at ₦500,000", () => {
    expect(webDevelopmentPackages.find((plan) => plan.name === "Gold")?.price).toBe(500000);
  });

  it("keeps Platinum at ₦850,000", () => {
    expect(webDevelopmentPackages.find((plan) => plan.name === "Platinum")?.price).toBe(850000);
  });
});