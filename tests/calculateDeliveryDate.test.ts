import { describe, expect, it } from "vitest";
import { calculateDeliveryDate } from "../src/delivery/calculateDeliveryDate";

const CUTOFF_HOUR = 23;

function promisedDate(
  orderTime: string,
  holidays: readonly string[] = [],
): string {
  return calculateDeliveryDate({
    orderTime: new Date(orderTime),
    cutoffHour: CUTOFF_HOUR,
    holidays,
  });
}

describe("calculateDeliveryDate existing behavior", () => {
  it("promises Tuesday for a Monday order before cutoff", () => {
    expect(promisedDate("2026-08-10T22:00:00+09:00")).toBe("2026-08-11");
  });

  it("skips the weekend for a Friday order before cutoff", () => {
    expect(promisedDate("2026-08-14T16:00:00+09:00")).toBe("2026-08-17");
  });

  it("promises Monday for a Saturday order", () => {
    expect(promisedDate("2026-08-15T10:00:00+09:00")).toBe("2026-08-17");
  });

  it("skips a synthetic holiday", () => {
    expect(
      promisedDate("2026-08-10T10:00:00+09:00", ["2026-08-11"]),
    ).toBe("2026-08-12");
  });
});

describe("calculateDeliveryDate cutoff behavior", () => {
  it("promises the next business day immediately before the cutoff", () => {
    expect(promisedDate("2026-08-10T22:59:00+09:00")).toBe("2026-08-11");
  });

  it("promises one additional business day at the cutoff", () => {
    expect(promisedDate("2026-08-10T23:00:00+09:00")).toBe("2026-08-12");
  });

  it("promises one additional business day immediately after the cutoff", () => {
    expect(promisedDate("2026-08-10T23:01:00+09:00")).toBe("2026-08-12");
  });
});
