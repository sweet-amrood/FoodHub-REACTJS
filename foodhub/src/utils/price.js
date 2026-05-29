export function parsePrice(priceStr) {
  if (!priceStr) return 0;
  const cleaned = String(priceStr).toLowerCase().replace(/rs\.?/g, "").replace(/,/g, "").trim();
  const value = parseFloat(cleaned);
  return Number.isNaN(value) ? 0 : value;
}

export function formatPrice(amount) {
  return `Rs. ${Math.round(amount)}`;
}
