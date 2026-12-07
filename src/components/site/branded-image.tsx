import Image, { type ImageProps } from "next/image";

/** Visible brand attribution for editorial artwork; decorative/UI assets keep their original rendering. */
export function BrandedImage(props: ImageProps) {
  const source = typeof props.src === "string" ? props.src : "";
  // Logos, badges, icons and real app screenshots are already branded UI, not editorial artwork.
  if (!source.startsWith("/images/") || source.startsWith("/images/company/") || /(?:wordmark|symbol|logo|social\/|navigation\/|service-tiles\/|app-screens\/|permit-|association|trust-|quality-guarantee)/.test(source)) return <Image {...props} alt={props.alt} />;
  return <span className={props.fill ? "branded-artwork absolute inset-0 block" : "branded-artwork relative inline-block max-w-full align-middle"}>
    <Image {...props} alt={props.alt} />
    <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-[1] flex h-7 w-24 items-center justify-center rounded-md border border-white/40 bg-white/85 px-2 shadow-sm sm:h-9 sm:w-28">
      <Image src="/images/khodrochare-brand-wordmark-dark.webp" alt="" width={100} height={28} className="h-auto max-h-6 w-full object-contain" />
    </span>
  </span>;
}
