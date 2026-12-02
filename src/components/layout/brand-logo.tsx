import Link from "next/link";
import { BRAND_WORDMARK, SITE_NAME } from "@/lib/site";
import { localizePath, type Locale } from "@/lib/i18n/config";

export function BrandLogo({
  locale,
  onClick,
}: {
  locale: Locale;
  onClick?: () => void;
}) {
  return (
    <Link
      href={localizePath("/", locale)}
      onClick={onClick}
      aria-label={`${SITE_NAME} — home`}
      className="inline-flex shrink-0 items-center gap-2.5 rounded-lg"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="size-9 shrink-0 sm:size-10"
      >
        <rect width="64" height="64" rx="16" fill="#304718" />
        <path d="M18 22h28v5H34.8v19h-5.6V27H18v-5z" fill="#fdfcf9" />
        <circle cx="46" cy="43" r="3.5" fill="#e8efd9" />
      </svg>

      <span className="flex flex-col gap-0.5" dir="ltr">
        <span className="whitespace-nowrap text-[19px] font-extrabold leading-none tracking-[-0.04em] text-foreground sm:text-[22px]">
          {BRAND_WORDMARK.name}
          <span className="text-primary">{BRAND_WORDMARK.suffix}</span>
        </span>
        <span className="whitespace-nowrap text-center text-[7.5px] font-medium uppercase leading-none tracking-[1.6px] text-muted-foreground max-[360px]:hidden sm:text-[8px] sm:tracking-[1.8px]">
          {BRAND_WORDMARK.tagline}
        </span>
      </span>
    </Link>
  );
}
