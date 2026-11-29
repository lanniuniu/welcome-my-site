"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/i18n/config";

type Props = {
  current: Locale;
  switchTo: string;
};

export function LanguageSwitcher({ current, switchTo }: Props) {
  const pathname = usePathname();

  const buildHref = (locale: Locale) => {
    if (pathname === `/${current}`) return `/${locale}`;
    if (pathname.startsWith(`/${current}/`)) {
      return pathname.replace(`/${current}`, `/${locale}`);
    }
    return `/${locale}`;
  };

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={switchTo}
      title={switchTo}
    >
      {locales.map((locale) => {
        const isActive = locale === current;

        return (
          <Link
            key={locale}
            href={buildHref(locale)}
            className={`lang-option${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "true" : undefined}
            hrefLang={locale}
            onClick={() => {
              document.cookie = `locale=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
