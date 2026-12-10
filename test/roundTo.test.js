/**
 * Tests for roundTo() in src/math/roundingUtils.js
 *
 * BarberBook shows prices, discounts and the VAT part of the price on the
 * receipt. All money values are rounded to cents with roundTo(value, 2).
 * Prices include 25.5 % VAT, so the VAT part of a 25.00 haircut is
 * 25.00 - 25.00 / 1.255 = 5.08.
 *
 * Expected behaviour: normal rounding, where a value exactly half way is
 * rounded away from zero (1.005 -> 1.01 and -2.5 -> -3). This is how
 * prices are rounded on a normal receipt.
 *
 * Tests marked with "todo" fail because of a known bug (issue #7).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { roundTo } from "../src/math/roundingUtils.js";

const BUG = { todo: "Bug: wrong result for half way values, see issue #7" };

describe("roundTo", () => {
  describe("normal rounding to cents", () => {
    it("rounds down (3.14159 -> 3.14)", () => {
      assert.equal(roundTo(3.14159, 2), 3.14);
    });

    it("rounds up (2.678 -> 2.68)", () => {
      assert.equal(roundTo(2.678, 2), 2.68);
    });

    it("keeps a value that already has 2 decimals", () => {
      assert.equal(roundTo(19.95, 2), 19.95);
    });

    it("keeps a whole number", () => {
      assert.equal(roundTo(25, 2), 25);
    });

    it("keeps 0", () => {
      assert.equal(roundTo(0, 2), 0);
    });

    it("removes floating point noise (0.1 + 0.2 -> 0.3)", () => {
      assert.equal(roundTo(0.1 + 0.2, 2), 0.3);
    });
  });

  describe("other numbers of decimals", () => {
    it("rounds to a whole number with 0 decimals", () => {
      assert.equal(roundTo(24.6, 0), 25);
    });

    it("rounds to 1 decimal", () => {
      assert.equal(roundTo(4.44, 1), 4.4);
    });

    it("rounds to tens with -1 decimals", () => {
      assert.equal(roundTo(1234, -1), 1230);
    });
  });

  describe("half way values (exactly .5 of the last digit)", () => {
    it("rounds 2.5 up to 3 with 0 decimals", () => {
      assert.equal(roundTo(2.5, 0), 3);
    });

    it("rounds 1.005 up to 1.01", BUG, () => {
      assert.equal(roundTo(1.005, 2), 1.01);
    });

    it("rounds 1.255 up to 1.26", BUG, () => {
      assert.equal(roundTo(1.255, 2), 1.26);
    });

    it("rounds 0.285 up to 0.29", BUG, () => {
      assert.equal(roundTo(0.285, 2), 0.29);
    });

    it("rounds 8.575 up to 8.58", BUG, () => {
      assert.equal(roundTo(8.575, 2), 8.58);
    });
  });

  describe("negative values (refunds)", () => {
    it("rounds a negative value to cents", () => {
      assert.equal(roundTo(-3.14159, 2), -3.14);
    });

    it("rounds -2.5 to -3 in the same way as 2.5 to 3", BUG, () => {
      assert.equal(roundTo(-2.5, 0), -3);
    });

    it("rounds a refund of -1.005 to -1.01", BUG, () => {
      assert.equal(roundTo(-1.005, 2), -1.01);
    });
  });

  describe("BarberBook scenarios", () => {
    it("works out the VAT part of a 25.00 haircut (5.08)", () => {
      assert.equal(roundTo(25 - 25 / 1.255, 2), 5.08);
    });

    it("works out a 10 % loyalty discount on 35.00 (31.50)", () => {
      assert.equal(roundTo(35 * 0.9, 2), 31.5);
    });

    it("works out the price without VAT of 35.00 (27.89)", () => {
      assert.equal(roundTo(35 / 1.255, 2), 27.89);
    });
  });

  describe("invalid input", () => {
    it("returns NaN for NaN, so the error is not hidden", () => {
      assert.ok(Number.isNaN(roundTo(NaN, 2)));
    });
  });
});
