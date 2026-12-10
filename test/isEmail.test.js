/**
 * Tests for isEmail() in src/validation/emailValidationUtils.js
 *
 * BarberBook uses isEmail() when a customer signs up and when they book
 * without an account. The booking confirmation and the receipt are sent to
 * this address, so a wrong answer means the customer never gets them.
 *
 * Expected behaviour (from the JSDoc "Validates email format"):
 * - returns true for a normal address like name@domain.tld
 * - returns false for anything that is not an address
 *
 * Tests marked with "todo" fail because of a known bug (issue #1).
 * They still run and the failure is printed, but they do not stop CI.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isEmail } from "../src/validation/emailValidationUtils.js";

const BUG = { todo: "Bug: isEmail returns the opposite result, see issue #1" };

describe("isEmail", () => {
  describe("valid addresses are accepted", () => {
    it("accepts a normal Finnish address", BUG, () => {
      assert.equal(isEmail("matti.virtanen@example.fi"), true);
    });

    it("accepts an address with a subdomain", BUG, () => {
      assert.equal(isEmail("anna@mail.example.com"), true);
    });

    it("accepts a plus tag (anna+barber@...)", BUG, () => {
      assert.equal(isEmail("anna+barber@example.com"), true);
    });

    it("accepts digits, dashes and underscores", BUG, () => {
      assert.equal(isEmail("j_korhonen-92@example.org"), true);
    });

    it("accepts upper case letters", BUG, () => {
      assert.equal(isEmail("Liisa.Nieminen@Example.FI"), true);
    });
  });

  describe("text without @ is rejected", () => {
    it("rejects an empty string (customer left the field empty)", BUG, () => {
      assert.equal(isEmail(""), false);
    });

    it("rejects a plain name", BUG, () => {
      assert.equal(isEmail("Matti Virtanen"), false);
    });

    it("rejects a phone number typed in the wrong field", BUG, () => {
      assert.equal(isEmail("0401234567"), false);
    });

    it("rejects a domain only", BUG, () => {
      assert.equal(isEmail("example.fi"), false);
    });
  });

  describe("broken addresses that contain @ are rejected", () => {
    it("rejects a missing name part (@example.fi)", () => {
      assert.equal(isEmail("@example.fi"), false);
    });

    it("rejects a missing domain (matti@)", () => {
      assert.equal(isEmail("matti@"), false);
    });

    it("rejects only the @ sign", () => {
      assert.equal(isEmail("@"), false);
    });

    it("rejects two @ signs", () => {
      assert.equal(isEmail("matti@@example.fi"), false);
    });

    it("rejects a space inside the address", () => {
      assert.equal(isEmail("matti virtanen@example.fi"), false);
    });
  });

  describe("return value", () => {
    it("always returns a boolean", () => {
      assert.equal(typeof isEmail("matti@example.fi"), "boolean");
      assert.equal(typeof isEmail("no-at-sign"), "boolean");
    });
  });
});
