import test from "node:test";
import assert from "node:assert/strict";
import { canAccessAdmin } from "../src/auth.js";

test("admin user can access admin page", () => {
  assert.equal(canAccessAdmin({ role: "admin" }), true);
});

test("normal user cannot access admin page", () => {
  assert.equal(canAccessAdmin({ role: "user" }), false);
});