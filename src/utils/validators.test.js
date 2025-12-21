import { validateEmail, validatePrice } from "./validators";

test("validateEmail requires value", () => {
  expect(validateEmail("")).toBe("Email is required.");
});

test("validateEmail rejects invalid email", () => {
  expect(validateEmail("abc")).toBe("Email is invalid.");
});

test("validateEmail accepts valid email", () => {
  expect(validateEmail("admin@example.com")).toBe("");
});

test("validatePrice validates decimals and bounds", () => {
  expect(validatePrice("")).toBe("Price is required.");
  expect(validatePrice("0")).toBe("Price must be at least 0.01.");
  expect(validatePrice("10.999")).toBe("Price must have up to 2 decimal places.");
  expect(validatePrice("10.5")).toBe("");
});

