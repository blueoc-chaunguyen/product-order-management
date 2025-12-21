export function validateEmail(email) {
  if (!email) return "Email is required.";
  const trimmed = String(email).trim();
  // Simple, safe email format check.
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  return ok ? "" : "Email is invalid.";
}

export function validatePassword(password) {
  if (!password) return "Password is required.";
  if (String(password).length < 6) return "Password must be at least 6 characters.";
  return "";
}

export function validateRequired(value, label) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return `${label} is required.`;
  return "";
}

export function validatePrice(value) {
  if (value === "" || value === null || value === undefined) return "Price is required.";
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) return "Price must be a number.";
  if (numberValue < 0.01) return "Price must be at least 0.01.";
  if (numberValue > 999999) return "Price must be at most 999999.";
  const hasTwoDecimals = /^\d+(\.\d{1,2})?$/.test(String(value));
  if (!hasTwoDecimals) return "Price must have up to 2 decimal places.";
  return "";
}

export function validateStock(value) {
  if (value === "" || value === null || value === undefined) return "Stock is required.";
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) return "Stock must be a number.";
  if (!Number.isInteger(numberValue)) return "Stock must be an integer.";
  if (numberValue < 0) return "Stock must be at least 0.";
  return "";
}

export function validateUrl(value) {
  if (!value) return "Image URL is required.";
  try {
    // eslint-disable-next-line no-new
    new URL(String(value));
    return "";
  } catch {
    return "Image URL is invalid.";
  }
}

