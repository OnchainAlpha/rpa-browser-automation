const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculate } = require("./model.js");
test("README example", () =>
  assert.equal(calculate([{ ref: "INV-7", cents: 1250 }])[0].amount, "12.50"));
test("invalid row does not reserve the ID", () =>
  assert.equal(calculate([{ ref: "a" }, { ref: "a", cents: 1 }])[1].amount, "0.01"));
test("duplicate despite case and spaces", () =>
  assert.equal(
    calculate([
      { ref: "a", cents: 1 },
      { ref: " A ", cents: 2 },
    ])[1].hold,
    "Duplicate",
  ));
test("batch mapping", () =>
  assert.equal(calculate([{ batch: "b", cents: 10 }], "batch")[0].ref, "B"));
test("hold fractional cents", () =>
  assert.equal(calculate([{ ref: "q", cents: 0.1 }])[0].hold, "Check amount"));
