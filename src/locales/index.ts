export type TranslatedLanguage = "en" | "pl" | "nl" | "es";

export type Bundle = Record<TranslatedLanguage, Record<string, string>>;

const modules = import.meta.glob<{ default: Bundle }>(["./*.ts", "!./index.ts"], { eager: true });

export const DICT: Bundle = { en: {}, pl: {}, nl: {}, es: {} };

for (const mod of Object.values(modules)) {
  const bundle = mod.default;
  if (!bundle) continue;
  for (const lang of Object.keys(DICT) as TranslatedLanguage[]) {
    Object.assign(DICT[lang], bundle[lang]);
  }
}
