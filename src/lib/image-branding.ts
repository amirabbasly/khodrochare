/** Manufacturer artwork and identity assets must always remain unaltered. */
export function shouldWatermarkImage(source: string, unbranded = false) {
  return !unbranded && source.startsWith("/images/") && !source.startsWith("/images/company/") &&
    !/(?:brands\/|logos\/|wordmark|symbol|logo|social\/|navigation\/|service-tiles\/|service-icons\/|app-screens\/|permit-|association|trust-|quality-guarantee)/i.test(source);
}
