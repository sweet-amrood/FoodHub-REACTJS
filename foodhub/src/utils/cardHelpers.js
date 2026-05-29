export function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function formatCvv(value) {
  return value.replace(/\D/g, "").slice(0, 4);
}

export function getCardDigits(cardNumber) {
  return cardNumber.replace(/\s/g, "");
}

export function detectCardBrand(cardNumber) {
  const digits = getCardDigits(cardNumber);
  if (/^4/.test(digits)) return "visa";
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return "mastercard";
  if (/^3[47]/.test(digits)) return "amex";
  return "generic";
}

export function validateCardDetails({ cardHolderName, cardNumber, expiryDate, cvv }) {
  const errors = {};
  const digits = getCardDigits(cardNumber);

  if (!cardHolderName?.trim()) {
    errors.cardHolderName = "Cardholder name is required";
  }
  if (!/^[0-9]{16}$/.test(digits)) {
    errors.cardNumber = "Enter a valid 16-digit card number";
  }
  if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(expiryDate)) {
    errors.expiryDate = "Use MM/YY format";
  } else {
    const [expMonth, expYear] = expiryDate.split("/").map((n) => parseInt(n, 10));
    const expiry = new Date(expYear + 2000, expMonth, 0);
    if (expiry < new Date()) {
      errors.expiryDate = "Card has expired";
    }
  }
  if (!/^[0-9]{3,4}$/.test(cvv)) {
    errors.cvv = "Enter a valid CVV (3–4 digits)";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
