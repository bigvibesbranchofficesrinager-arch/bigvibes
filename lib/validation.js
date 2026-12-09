// Shared by the client form and the API route so both apply the same rules.

export const LIMITS = {
  name: 80,
  message: 1000,
  travellersMax: 50,
};

// Accepts 10-digit Indian mobiles starting 6-9, with optional +91 / 91 / 0 prefix,
// spaces or dashes. Returns the normalised 10-digit number or null.
export function normaliseIndianMobile(value) {
  if (typeof value !== "string") return null;
  let digits = value.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function todayISO() {
  const now = new Date();
  // Compare in IST so a date that is "today" in India is never rejected.
  const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
  return ist.toISOString().slice(0, 10);
}

// requireDate: the main form asks for a travel date; the short hero form does not.
export function validateEnquiry(input, allowedPackages = [], { requireDate = true } = {}) {
  const errors = {};
  const clean = {
    name: String(input?.name ?? "").trim().replace(/\s+/g, " "),
    phone: String(input?.phone ?? "").trim(),
    travelDate: String(input?.travelDate ?? "").trim(),
    travellers: String(input?.travellers ?? "").trim(),
    packagePreference: String(input?.packagePreference ?? "").trim(),
    message: String(input?.message ?? "").trim(),
  };

  if (clean.name.length < 2) errors.name = "Enter your full name.";
  else if (clean.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;
  else if (!/^[\p{L}\p{M}\s.'-]+$/u.test(clean.name)) errors.name = "Use letters only in your name.";

  const mobile = normaliseIndianMobile(clean.phone);
  if (!mobile) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  else clean.phone = mobile;

  if (!clean.travelDate && !requireDate) {
    // optional and left empty
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(clean.travelDate) || Number.isNaN(Date.parse(clean.travelDate))) {
    errors.travelDate = "Choose your travel date.";
  } else if (clean.travelDate < todayISO()) {
    errors.travelDate = "Choose a date from today onwards.";
  }

  // Travellers and package are optional: the form no longer asks for them,
  // but they still arrive when a package button or the hero form sets them.
  if (clean.travellers) {
    const travellers = Number(clean.travellers);
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > LIMITS.travellersMax) {
      errors.travellers = `Enter between 1 and ${LIMITS.travellersMax} travellers.`;
    } else clean.travellers = travellers;
  } else clean.travellers = null;

  if (clean.packagePreference && allowedPackages.length && !allowedPackages.includes(clean.packagePreference))
    clean.packagePreference = "";

  if (clean.message.length > LIMITS.message)
    errors.message = `Keep your message under ${LIMITS.message} characters.`;

  return { valid: Object.keys(errors).length === 0, errors, data: clean };
}
