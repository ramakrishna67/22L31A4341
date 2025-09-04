export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function isValidShortcode(code) {
  return /^[a-zA-Z0-9_-]{3,10}$/.test(code); // 3–10 chars
}

export function isValidExpiry(minutes) {
  return !isNaN(minutes) && Number(minutes) > 0;
}
