const MIN_FILL_TIME_MS = 3000;

// Bots often send one long token of random letters, such as "dyGmMokZUseFBsFCULOaZTaU".
// Real names, even "McDonald" or "FatmaNurYilmaz", switch case far less often.
const looksRandom = (value) =>
  value
    .split(/\s+/)
    .some((word) => word.length >= 12 && (word.match(/\p{Ll}\p{Lu}/gu) || []).length >= 4);

// Returns the reason a contact request looks automated, or null.
// `fax_number` is a hidden field that people never see.
export const spamReason = ({ payload, name, company, message }) => {
  if (payload?.fax_number) return "honeypot";
  if (!(Number(payload?.elapsed) >= MIN_FILL_TIME_MS)) return "too-fast";
  if (!/\p{L}/u.test(message)) return "no-text";
  if (looksRandom(name) || looksRandom(company)) return "random-name";
  return null;
};
