function calculate(rows, key = "ref") {
  const used = new Set();
  return rows.map((row) => {
    const ref = String((key === "batch" ? row.batch : row.ref) ?? "")
      .trim()
      .toUpperCase();
    if (!ref) return { hold: "Missing reference" };
    if (!Number.isSafeInteger(row.cents) || row.cents <= 0) return { hold: "Check amount" };
    if (used.has(ref)) return { hold: "Duplicate" };
    used.add(ref);
    return { ref, amount: (row.cents / 100).toFixed(2) };
  });
}
if (typeof module !== "undefined") module.exports = { calculate };
