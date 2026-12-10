/**
 * Tests for hasMinimumLength() in src/validation/passwordValidationUtils.js
 *
 * BarberBook requires a password of at least 8 characters when a customer
 * creates an account. The check is hasMinimumLength(password, 8).
 *
 * Expected behaviour: returns true when the string has at least `length`
 * characters, so exactly 8 characters must be accepted (boundary value).
 *
 * Tests marked with "todo" fail because of a known bug (issue #2).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { hasMinimumLength } from "../src/validation/passwordValidationUtils.js";

const BUG = { todo: "Bug: off by one, needs length + 1 characters, see issue #2" };
const MIN = 8; // BarberBook password rule

describe("hasMinimumLength", () => {
  describe("boundary values around the 8 character rule", () => {
    it("rejects 7 characters (one too short)", () => {
      assert.equal(hasMinimumLength("Barber1", MIN), false);
    });

    it("accepts exactly 8 characters", BUG, () => {
      assert.equal(hasMinimumLength("Barber12", MIN), true);
    });

    it("accepts 9 characters (one over)", () => {
      assert.equal(hasMinimumLength("Barber123", MIN), true);
    });
  });

  describe("other lengths", () => {
    it("rejects an empty password", () => {
      assert.equal(hasMinimumLength("", MIN), false);
    });

    it("rejects a single character", () => {
      assert.equal(hasMinimumLength("a", MIN), false);
    });

    it("accepts a long password (64 characters)", () => {
      assert.equal(hasMinimumLength("x".repeat(64), MIN), true);
    });
  });

  describe("different minimum values", () => {
    it("accepts an empty string when the minimum is 0", BUG, () => {
      assert.equal(hasMinimumLength("", 0), true);
    });

    it("accepts one character when the minimum is 1", BUG, () => {
      assert.equal(hasMinimumLength("a", 1), true);
    });

    it("accepts 12 characters when the minimum is 12", BUG, () => {
      assert.equal(hasMinimumLength("abcdefghijkl", 12), true);
    });
  });

  describe("special characters are counted like any other character", () => {
    it("counts spaces (a pass phrase of 8 characters)", BUG, () => {
      assert.equal(hasMinimumLength("my cut 1", MIN), true);
    });

    it("counts Finnish letters ä, ö and å as one each", BUG, () => {
      assert.equal(hasMinimumLength("äöåÄÖÅ12", MIN), true);
    });

    it("rejects 7 Finnish letters", () => {
      assert.equal(hasMinimumLength("äöåÄÖÅ1", MIN), false);
    });
  });

  describe("return value", () => {
    it("always returns a boolean", () => {
      assert.equal(typeof hasMinimumLength("Barber123", MIN), "boolean");
    });
  });
});
