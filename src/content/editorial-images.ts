/** Topic-appropriate editorial artwork, separate from real app screenshots and identity badges. */
export function editorialImageFor(title: string) {
  if (/ریمپ|GPS|ردیاب|دیاگ/.test(title)) return "/images/company/automotive-electronics.webp";
  if (/واردات|وارداتی|تأمین قطعه خاص/.test(title)) return "/images/company/imports.webp";
  if (/خرید و فروش|معامله|کارشناسی|فروش تضمینی/.test(title)) return "/images/company/car-market.webp";
  if (/خلافی|عوارض|گواهینامه/.test(title)) return "/images/company/vehicle-inquiries.webp";
  if (/قطعات|لوازم یدکی|فروشگاه/.test(title)) return "/images/company/parts-store.webp";
  if (/کارواش|شست/.test(title)) return "/images/company/carwash.webp";
  if (/مکانیک|تعمیر/.test(title)) return "/images/company/mechanic.webp";
  return "/images/company/roadside.webp";
}
