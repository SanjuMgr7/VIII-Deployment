/**
 * Tests for isBefore() in src/dates/compareDateUtils.js
 *
 * BarberBook uses isBefore() for two rules:
 * 1. a booking cannot start in the past: isBefore(start, now) must block it
 * 2. two bookings of the same barber must not overlap (see the scenario at
 *    the end, which also uses isAfter)
 *
 * Expected behaviour: isBefore(a, b) is true only when a is earlier than b.
 *
 * Tests marked with "todo" fail because of a known bug (issue #4).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isBefore, isAfter } from "../src/dates/compareDateUtils.js";

const BUG = { todo: "Bug: isBefore returns the opposite result, see issue #4" };

describe("isBefore", () => {
  describe("basic comparisons", () => {
    it("returns true when the first date is earlier", BUG, () => {
      assert.equal(isBefore(new Date(2026, 0, 15, 9, 0), new Date(2026, 0, 15, 10, 0)), true);
    });

    it("returns false when the first date is later", BUG, () => {
      assert.equal(isBefore(new Date(2026, 0, 15, 10, 0), new Date(2026, 0, 15, 9, 0)), false);
    });

    it("returns false when the dates are the same moment", () => {
      const time = new Date(2026, 0, 15, 9, 0);
      assert.equal(isBefore(time, new Date(time)), false);
    });

    it("returns false when the same Date object is passed twice", () => {
      const time = new Date(2026, 0, 15, 9, 0);
      assert.equal(isBefore(time, time), false);
    });
  });

  describe("boundary values", () => {
    it("notices a difference of 1 millisecond", BUG, () => {
      assert.equal(isBefore(new Date(1000), new Date(1001)), true);
    });

    it("works over a year change", BUG, () => {
      assert.equal(isBefore(new Date(2026, 11, 31, 23, 59), new Date(2027, 0, 1, 0, 0)), true);
    });

    it("works with dates before 1970 (negative timestamps)", BUG, () => {
      assert.equal(isBefore(new Date(-5000), new Date(0)), true);
    });
  });

  describe("BarberBook scenarios", () => {
    it("blocks a booking whose start time is already in the past", BUG, () => {
      const now = new Date(2026, 0, 15, 12, 0);
      const requestedStart = new Date(2026, 0, 15, 11, 30);
      assert.equal(isBefore(requestedStart, now), true);
    });

    it("allows a booking later the same day", BUG, () => {
      const now = new Date(2026, 0, 15, 12, 0);
      const requestedStart = new Date(2026, 0, 15, 15, 0);
      assert.equal(isBefore(requestedStart, now), false);
    });

    /** Two bookings overlap if each one starts before the other one ends. */
    function overlaps(aStart, aEnd, bStart, bEnd) {
      return isBefore(aStart, bEnd) && isAfter(aEnd, bStart);
    }

    it("finds an overlap (10:00-10:30 and 10:15-10:45)", BUG, () => {
      const result = overlaps(
        new Date(2026, 0, 15, 10, 0), new Date(2026, 0, 15, 10, 30),
        new Date(2026, 0, 15, 10, 15), new Date(2026, 0, 15, 10, 45)
      );
      assert.equal(result, true);
    });

    it("allows back to back bookings (10:00-10:30 and 10:30-11:00)", () => {
      const result = overlaps(
        new Date(2026, 0, 15, 10, 0), new Date(2026, 0, 15, 10, 30),
        new Date(2026, 0, 15, 10, 30), new Date(2026, 0, 15, 11, 0)
      );
      assert.equal(result, false);
    });
  });
});
