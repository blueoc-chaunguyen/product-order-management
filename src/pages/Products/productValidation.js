import { validatePrice, validateRequired, validateStock, validateUrl } from "../../utils/validators";

export function validateProduct(values) {
  const errors = {};

  const nameTrimmed = String(values.name || "").trim();
  errors.name = validateRequired(nameTrimmed, "Name");
  if (!errors.name && nameTrimmed.length > 100) errors.name = "Name must be at most 100 characters.";

  const descTrimmed = String(values.description || "").trim();
  errors.description = validateRequired(descTrimmed, "Description");
  if (!errors.description && descTrimmed.length < 10) errors.description = "Description must be at least 10 characters.";
  if (!errors.description && descTrimmed.length > 500) errors.description = "Description must be at most 500 characters.";

  errors.price = validatePrice(values.price);
  errors.stock = validateStock(values.stock);
  errors.imageUrl = validateUrl(values.imageUrl);

  errors.status = "";
  return errors;
}

