const test = require("node:test");
const assert = require("node:assert/strict");
const showNotes = require("../index");

test("exports a showNotes function", () => {
  assert.equal(typeof showNotes, "function");
});
