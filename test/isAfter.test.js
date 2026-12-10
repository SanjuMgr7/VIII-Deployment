/**
 * Tests for isAfter() in src/dates/compareDateUtils.js
 *
 * BarberBook uses isAfter() to check that a booking ends after it starts,
 * that a booking is not too late (end must not be after closing time 18:00)
 * and, together with isBefore(), to find overlapping bookings.
 *
 * Expected behaviour: isAfter(a, b) is true only when a is later than b.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isAfter } from "../src/dates/compareDateUtils.js";

describe("isAfter", () => {
  describe("basic comparisons", () => {
    it("returns true when the first date is later", () => {
      assert.equal(isAfter(new Date(2026, 0, 15, 10, 0), new Date(2026, 0, 15, 9, 0)), true);
    });

    it("returns false when the first date is earlier", () => {
      assert.equal(isAfter(new Date(2026, 0, 15, 9, 0), new Date(2026, 0, 15, 10, 0)), false);
    });

    it("returns false when the dates are the same moment", () => {
      const time = new Date(2026, 0, 15, 9, 0);
      assert.equal(isAfter(time, new Date(time)), false);
    });
  });

  describe("boundary values", () => {
    it("notices a difference of 1 millisecond", () => {
      assert.equal(isAfter(new Date(1001), new Date(1000)), true);
    });

    it("works over a year change", () => {
      assert.equal(isAfter(new Date(2027, 0, 1, 0, 0), new Date(2026, 11, 31, 23, 59)), true);
    });

    it("works with dates before 1970 (negative timestamps)", () => {
      assert.equal(isAfter(new Date(0), new Date(-5000)), true);
    });

    it("compares the full time, not only the day", () => {
      assert.equal(isAfter(new Date(2026, 0, 15, 17, 59), new Date(2026, 0, 15, 9, 0)), true);
    });
  });

  describe("does not change its inputs", () => {
    it("leaves both dates unchanged", () => {
      const a = new Date(2026, 0, 15, 10, 0);
      const b = new Date(2026, 0, 15, 9, 0);
      isAfter(a, b);
      assert.equal(a.getTime(), new Date(2026, 0, 15, 10, 0).getTime());
      assert.equal(b.getTime(), new Date(2026, 0, 15, 9, 0).getTime());
    });
  });

  describe("BarberBook scenarios", () => {
    const closing = new Date(2026, 0, 15, 18, 0);

    it("rejects a booking that would end after closing time", () => {
      const end = new Date(2026, 0, 15, 18, 15);
      assert.equal(isAfter(end, closing), true);
    });

    it("accepts a booking that ends exactly at closing time", () => {
      const end = new Date(2026, 0, 15, 18, 0);
      assert.equal(isAfter(end, closing), false);
    });

    it("confirms that the end of a booking is after its start", () => {
      assert.equal(isAfter(new Date(2026, 0, 15, 9, 30), new Date(2026, 0, 15, 9, 0)), true);
    });
  });
});
