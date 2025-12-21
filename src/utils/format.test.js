import { formatCurrency, formatDate } from "./format";

test("formatCurrency formats number to USD by default", () => {
  expect(formatCurrency(1234.5)).toBe("$1,234.50");
});

test("formatCurrency returns fallback for non-numbers", () => {
  expect(formatCurrency("nope")).toBe("$0.00");
});

test("formatDate formats ISO date as DD/MM/YYYY HH:mm (en-GB)", () => {
  expect(formatDate("2025-12-01T03:20:00.000Z", "en-GB")).toMatch(/\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}/);
});

test("formatDate returns empty for invalid date", () => {
  expect(formatDate("bad-date")).toBe("");
});

