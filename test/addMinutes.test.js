/**
 * Tests for addMinutes() in src/dates/addDateUtils.js
 *
 * BarberBook works out when an appointment ends by adding the service
 * length to the start time, for example addMinutes(start, 30) for a haircut.
 * It also builds the list of free time slots for a day from the opening time.
 *
 * Expected behaviour: returns a Date that is `minutes` later. The start time
 * that was passed in must stay the same, because the app still needs it.
 *
 * All dates are made in local time and away from daylight saving changes,
 * so the tests give the same result in Finland and on the GitHub runner (UTC).
 *
 * Tests marked with "todo" fail because of a known bug (issue #3).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { addMinutes } from "../src/dates/addDateUtils.js";

const BUG = { todo: "Bug: addMinutes changes the date that was passed in, see issue #3" };

/** Small helper: the local time of a Date as "HH:MM". */
function hhmm(date) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

describe("addMinutes", () => {
  describe("the result is correct", () => {
    it("adds 30 minutes for a haircut (09:00 -> 09:30)", () => {
      const result = addMinutes(new Date(2026, 0, 15, 9, 0), 30);
      assert.equal(hhmm(result), "09:30");
    });

    it("moves over to the next hour (09:45 + 30 -> 10:15)", () => {
      const result = addMinutes(new Date(2026, 0, 15, 9, 45), 30);
      assert.equal(hhmm(result), "10:15");
    });

    it("adds 90 minutes (hair colouring, 13:00 -> 14:30)", () => {
      const result = addMinutes(new Date(2026, 0, 15, 13, 0), 90);
      assert.equal(hhmm(result), "14:30");
    });

    it("moves over midnight to the next day", () => {
      const result = addMinutes(new Date(2026, 0, 15, 23, 50), 20);
      assert.equal(result.getDate(), 16);
      assert.equal(hhmm(result), "00:10");
    });

    it("moves over the end of the month and year", () => {
      const result = addMinutes(new Date(2026, 11, 31, 23, 45), 30);
      assert.equal(result.getFullYear(), 2027);
      assert.equal(result.getMonth(), 0);
      assert.equal(result.getDate(), 1);
      assert.equal(hhmm(result), "00:15");
    });

    it("adds a full day (1440 minutes)", () => {
      const result = addMinutes(new Date(2026, 5, 10, 10, 0), 1440);
      assert.equal(result.getDate(), 11);
      assert.equal(hhmm(result), "10:00");
    });

    it("keeps the time when adding 0 minutes", () => {
      const result = addMinutes(new Date(2026, 0, 15, 9, 0), 0);
      assert.equal(hhmm(result), "09:00");
    });

    it("goes back in time with a negative value (15 min buffer)", () => {
      const result = addMinutes(new Date(2026, 0, 15, 10, 0), -15);
      assert.equal(hhmm(result), "09:45");
    });

    it("keeps seconds and milliseconds unchanged", () => {
      const result = addMinutes(new Date(2026, 0, 15, 9, 0, 12, 345), 10);
      assert.equal(result.getSeconds(), 12);
      assert.equal(result.getMilliseconds(), 345);
    });

    it("returns a Date object", () => {
      assert.ok(addMinutes(new Date(2026, 0, 15, 9, 0), 30) instanceof Date);
    });
  });

  describe("the original date is not changed", () => {
    it("does not change the start time that was passed in", BUG, () => {
      const start = new Date(2026, 0, 15, 9, 0);
      addMinutes(start, 30);
      assert.equal(hhmm(start), "09:00");
    });

    it("returns a new Date object, not the same one", BUG, () => {
      const start = new Date(2026, 0, 15, 9, 0);
      assert.notEqual(addMinutes(start, 30), start);
    });
  });

  describe("BarberBook scenarios", () => {
    it("keeps both start and end of a booking correct", BUG, () => {
      const start = new Date(2026, 0, 15, 14, 0);
      const end = addMinutes(start, 45); // haircut + beard trim
      assert.equal(hhmm(start), "14:00");
      assert.equal(hhmm(end), "14:45");
    });

    it("builds the 30 minute slots of the morning from 09:00", BUG, () => {
      const opening = new Date(2026, 0, 15, 9, 0);
      const slots = [0, 1, 2, 3].map((i) => hhmm(addMinutes(opening, 30 * i)));
      assert.deepEqual(slots, ["09:00", "09:30", "10:00", "10:30"]);
    });
  });
});
