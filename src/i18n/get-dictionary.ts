import type { dictionary } from "./dictionaries/zh";
import { locales, type Locale } from "./config";

const dictionaries = {
  zh: () => import("./dictionaries/zh").then((m) => m.dictionary),
  en: () => import("./dictionaries/en").then((m) => m.dictionary),
} satisfies Record<Locale, () => Promise<typeof dictionary>>;

export type Dictionary = typeof dictionary;

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]();
}

export { locales };
