/**
 * Tests for sum() in src/math/statisticsUtils.js
 *
 * A customer can pick several services for one visit (for example haircut
 * 25.00 + beard trim 15.00). BarberBook gets the total price with
 * sum(prices). A discount is stored as a negative row (-5.00).
 *
 * Expected behaviour: returns the sum of the numbers. An empty list
 * (nothing chosen yet) should give 0, like a normal mathematical sum.
 *
 * Money values are decimals, so results with decimals are compared with a
 * small tolerance instead of exact equality.
 *
 * The test marked with "todo" fails because of a known bug (issue #6).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { sum } from "../src/math/statisticsUtils.js";

/** Checks that two decimal numbers are equal within 0.000001. */
function assertClose(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `expected ${expected}, got ${actual}`);
}

describe("sum", () => {
  describe("normal lists", () => {
    it("adds two service prices (25 + 15)", () => {
      assert.equal(sum([25, 15]), 40);
    });

    it("adds three service prices", () => {
      assert.equal(sum([25, 15, 10]), 50);
    });

    it("returns the only value of a one item list", () => {
      assert.equal(sum([25]), 25);
    });

    it("adds prices with cents", () => {
      assertClose(sum([19.9, 9.95]), 29.85);
    });

    it("adds 0.1 + 0.2 close to 0.3", () => {
      assertClose(sum([0.1, 0.2]), 0.3);
    });
  });

  describe("special values", () => {
    it("handles a discount as a negative row", () => {
      assert.equal(sum([25, 15, -5]), 35);
    });

    it("returns 0 when a discount cancels the price", () => {
      assert.equal(sum([25, -25]), 0);
    });

    it("handles zeros (free service)", () => {
      assert.equal(sum([0, 0, 25]), 25);
    });

    it("adds a long list (100 bookings of 25 euros)", () => {
      assert.equal(sum(new Array(100).fill(25)), 2500);
    });
  });

  describe("empty list", () => {
    it("returns 0 for an empty list (no services chosen yet)", { todo: "Bug: throws TypeError, see issue #6" }, () => {
      assert.equal(sum([]), 0);
    });
  });

  describe("does not change its input", () => {
    it("leaves the price list unchanged", () => {
      const prices = [25, 15, 10];
      sum(prices);
      assert.deepEqual(prices, [25, 15, 10]);
    });
  });
});
