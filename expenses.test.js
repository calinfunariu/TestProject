const test = require("node:test");
const assert = require("node:assert");
const Expenses = require("./expenses.js");

const list = [
  { id: "1", amount: 1010, date: "2026-12-01" },
  { id: "2", amount: 2020, date: "2026-12-20" },
  { id: "3", amount: 9999, date: "2026-11-30" },
];

test("acceptă sume cu virgulă sau punct", () => {
  assert.equal(Expenses.parseAmount("12,50"), 1250);
  assert.equal(Expenses.parseAmount(" 12.5 "), 1250);
  assert.equal(Expenses.parseAmount("19.99"), 1999);
});

test("respinge sume invalide", () => {
  for (const text of ["", "abc", "-5", "0", "1,234", "1.2.3"]) {
    assert.equal(Expenses.parseAmount(text), null, `"${text}"`);
  }
});

test("afișează suma în lei", () => {
  assert.equal(Expenses.formatAmount(1250), "12,50 lei");
});

test("păstrează doar luna aleasă, cele mai noi primele", () => {
  const ids = Expenses.forMonth(list, "2026-12").map((e) => e.id);
  assert.deepEqual(ids, ["2", "1"]);
});

test("calculează totalul", () => {
  assert.equal(Expenses.total(Expenses.forMonth(list, "2026-12")), 3030);
  assert.equal(Expenses.total([]), 0);
});

test("adună pe categorii, cea mai mare prima", () => {
  const result = Expenses.byCategory([
    { category: "Transport", amount: 500 },
    { category: "Mâncare", amount: 400 },
    { category: "Mâncare", amount: 300 },
  ]);
  assert.deepEqual(result, [
    { category: "Mâncare", amount: 700 },
    { category: "Transport", amount: 500 },
  ]);
  assert.deepEqual(Expenses.byCategory([]), []);
});
