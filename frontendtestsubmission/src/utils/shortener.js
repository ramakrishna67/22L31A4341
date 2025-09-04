export function generateShortcode(existing, preferred = "") {
  if (preferred) return preferred;
  let code;
  do {
    code = Math.random().toString(36).substring(2, 8);
  } while (existing.includes(code));
  return code;
}
