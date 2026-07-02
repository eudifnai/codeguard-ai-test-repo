import test from "node:test";
import assert from "node:assert/strict";
import { isValidSession } from "../src/session.js";

test("valid session passes", () => {
  assert.equal(
    isValidSession({
      token: "1234567890abcdef",
      expiresAt: 2000,
    }, 1000),
    true
  );
});

test("missing session is rejected", () => {
  assert.equal(isValidSession(null, 1000), false);
});

test("short token is rejected", () => {
  assert.equal(
    isValidSession({
      token: "short",
      expiresAt: 2000,
    }, 1000),
    false
  );
});

test("expired session is rejected", () => {
  assert.equal(
    isValidSession({
      token: "1234567890abcdef",
      expiresAt: 500,
    }, 1000),
    false
  );
});