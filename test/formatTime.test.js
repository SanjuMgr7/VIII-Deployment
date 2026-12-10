/**
 * Tests for formatTime() in src/dates/formatDateUtils.js
 *
 * BarberBook shows times in the booking calendar, in the confirmation email
 * and in the SMS reminder. The app shows the first five characters ("09:30"),
 * so the format HH:mm:ss with leading zeros is important.
 *
 * Expected behaviour: returns the local time as "HH:mm:ss", 24 hour clock.
 *
 * The test marked with "todo" fails because of a known bug (issue #8).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatTime } from "../src/dates/formatDateUtils.js";

describe("formatTime", () => {
  describe("format", () => {
    it("formats a normal slot time", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 14, 30, 0)), "14:30:00");
    });

    it("adds leading zeros to hours, minutes and seconds", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 9, 5, 7)), "09:05:07");
    });

    it("uses the 24 hour clock in the afternoon", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 17, 45, 0)), "17:45:00");
    });

    it("always returns 8 characters", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 1, 2, 3)).length, 8);
    });
  });

  describe("boundary values of the day", () => {
    it("shows midnight as 00:00:00", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 0, 0, 0)), "00:00:00");
    });

    it("shows noon as 12:00:00, not 00:00:00", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 12, 0, 0)), "12:00:00");
    });

    it("shows the last second of the day as 23:59:59", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 23, 59, 59)), "23:59:59");
    });

    it("does not round up milliseconds", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 9, 59, 59, 999)), "09:59:59");
    });
  });

  describe("does not change its input", () => {
    it("leaves the date unchanged", () => {
      const date = new Date(2026, 0, 15, 9, 30);
      const before = date.getTime();
      formatTime(date);
      assert.equal(date.getTime(), before);
    });
  });

  describe("invalid input", () => {
    it("does not print 'NaN:NaN:NaN' for an invalid date", { todo: "Bug: see issue #8" }, () => {
      assert.notEqual(formatTime(new Date("not a date")), "NaN:NaN:NaN");
    });
  });

  describe("BarberBook scenarios", () => {
    it("gives the short slot time for the calendar", () => {
      assert.equal(formatTime(new Date(2026, 0, 15, 9, 30)).slice(0, 5), "09:30");
    });

    it("builds the reminder text", () => {
      const start = new Date(2026, 0, 15, 10, 0);
      const text = `Your haircut is tomorrow at ${formatTime(start).slice(0, 5)}`;
      assert.equal(text, "Your haircut is tomorrow at 10:00");
    });
  });
});
