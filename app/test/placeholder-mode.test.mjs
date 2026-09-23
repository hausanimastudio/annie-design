import assert from "node:assert/strict";
import test from "node:test";
import { placeholderEnabled } from "../src/lib/placeholder-mode.js";

test("USE_PLACEHOLDER=true uses the saved local output", () => {
  assert.equal(placeholderEnabled("true"), true);
});

test("an unset USE_PLACEHOLDER remains safe and uses the local output", () => {
  assert.equal(placeholderEnabled(undefined), true);
});

test("USE_PLACEHOLDER=false is the only value that enables live generation", () => {
  assert.equal(placeholderEnabled("false"), false);
  assert.equal(placeholderEnabled("False"), true);
});
