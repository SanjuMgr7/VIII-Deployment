/**
 * Tests for isSameDay() in src/dates/compareDateUtils.js
 *
 * The barber's day view in BarberBook lists only the bookings of the chosen
 * day: bookings.filter(b => isSameDay(b.start, chosenDay)). The app also
 * limits a customer to one booking per day.
 *
 * Expected behaviour: true when both dates have the same year, month and
 * day of month (local time). The time of day does not matter.
 *
 * Tests marked with "todo" fail because of a known bug (issue #5).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isSameDay } from "../src/dates/compareDateUtils.js";

const BUG = { todo: "Bug: isSameDay only compares the weekday, see issue #5" };

describe("isSameDay", () => {
  describe("same calendar day", () => {
    it("returns true for two times on the same day", () => {
      assert.equal(isSameDay(new Date(2026, 0, 15, 9, 0), new Date(2026, 0, 15, 17, 30)), true);
    });

    it("returns true for the first and last moment of a day", () => {
      assert.equal(isSameDay(new Date(2026, 0, 15, 0, 0, 0, 0), new Date(2026, 0, 15, 23, 59, 59, 999)), true);
    });

    it("returns true for the exact same moment", () => {
      const time = new Date(2026, 0, 15, 12, 0);
      assert.equal(isSameDay(time, new Date(time)), true);
    });
  });

  describe("different calendar days", () => {
    it("returns false for the next day", () => {
      assert.equal(isSameDay(new Date(2026, 0, 15, 12, 0), new Date(2026, 0, 16, 12, 0)), false);
    });

    it("returns false for one minute over midnight", () => {
      assert.equal(isSameDay(new Date(2026, 0, 15, 23, 59), new Date(2026, 0, 16, 0, 0)), false);
    });

    it("returns false for the same weekday one week later", BUG, () => {
      assert.equal(isSameDay(new Date(2026, 0, 15), new Date(2026, 0, 22)), false);
    });

    it("returns false for the same day of month in another month", () => {
      // 15 Jan 2026 is a Thursday, 15 Feb 2026 is a Sunday
      assert.equal(isSameDay(new Date(2026, 0, 15), new Date(2026, 1, 15)), false);
    });

    it("returns false for the same weekday about one year later", BUG, () => {
      // 15 Jan 2026 and 14 Jan 2027 are both Thursdays
      assert.equal(isSameDay(new Date(2026, 0, 15), new Date(2027, 0, 14)), false);
    });
  });

  describe("BarberBook scenarios", () => {
    const bookings = [
      { customer: "Matti", start: new Date(2026, 0, 15, 9, 0) },
      { customer: "Anna", start: new Date(2026, 0, 15, 14, 0) },
      { customer: "Jussi", start: new Date(2026, 0, 22, 10, 0) }, // next Thursday
      { customer: "Liisa", start: new Date(2026, 0, 16, 11, 0) }
    ];

    it("shows only the bookings of 15 January in the day view", BUG, () => {
      const chosenDay = new Date(2026, 0, 15);
      const names = bookings.filter((b) => isSameDay(b.start, chosenDay)).map((b) => b.customer);
      assert.deepEqual(names, ["Matti", "Anna"]);
    });

    it("lets a customer book again on a different day of the same weekday", BUG, () => {
      const existing = new Date(2026, 0, 15, 9, 0);
      const requested = new Date(2026, 0, 22, 9, 0);
      assert.equal(isSameDay(existing, requested), false);
    });
  });
});
