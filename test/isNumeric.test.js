/**
 * Tests for isNumeric() in src/validation/stringValidationUtils.js
 *
 * BarberBook sends an SMS reminder the day before the appointment. The app
 * first removes spaces and dashes from the phone number the customer typed,
 * and then checks with isNumeric() that only digits are left. A wrong number
 * means no reminder, and that leads to no-shows.
 *
 * Expected behaviour: true only when the string has one or more of the
 * digits 0-9 and nothing else.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isNumeric } from "../src/validation/stringValidationUtils.js";

describe("isNumeric", () => {
  describe("digit-only strings are accepted", () => {
    it("accepts a Finnish mobile number", () => {
      assert.equal(isNumeric("0401234567"), true);
    });

    it("accepts a single digit", () => {
      assert.equal(isNumeric("5"), true);
    });

    it("keeps leading zeros valid", () => {
      assert.equal(isNumeric("000"), true);
    });

    it("accepts a long digit string (20 digits)", () => {
      assert.equal(isNumeric("12345678901234567890"), true);
    });
  });

  describe("strings with other characters are rejected", () => {
    it("rejects an empty string", () => {
      assert.equal(isNumeric(""), false);
    });

    it("rejects spaces inside the number", () => {
      assert.equal(isNumeric("040 123 4567"), false);
    });

    it("rejects the + of an international number", () => {
      assert.equal(isNumeric("+358401234567"), false);
    });

    it("rejects a dash", () => {
      assert.equal(isNumeric("040-1234567"), false);
    });

    it("rejects a minus sign", () => {
      assert.equal(isNumeric("-12"), false);
    });

    it("rejects a decimal number", () => {
      assert.equal(isNumeric("12.5"), false);
    });

    it("rejects letters", () => {
      assert.equal(isNumeric("abc"), false);
    });

    it("rejects a letter mixed in (typo)", () => {
      assert.equal(isNumeric("04O1234567"), false); // capital O, not zero
    });

    it("rejects a line break at the end", () => {
      assert.equal(isNumeric("0401234567\n"), false);
    });

    it("rejects a space at the start", () => {
      assert.equal(isNumeric(" 0401234567"), false);
    });
  });

  describe("digits from other writing systems are rejected", () => {
    it("rejects full-width digits", () => {
      assert.equal(isNumeric("１２３"), false); // "１２３"
    });

    it("rejects Arabic-Indic digits", () => {
      assert.equal(isNumeric("١٢٣"), false); // "١٢٣"
    });
  });

  describe("return value", () => {
    it("always returns a boolean", () => {
      assert.equal(typeof isNumeric("123"), "boolean");
      assert.equal(typeof isNumeric("abc"), "boolean");
    });
  });
});
