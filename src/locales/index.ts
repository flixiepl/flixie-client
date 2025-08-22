import pl from "./pl.json";
import ru from "./ru.json";

export const translations: Record<string, any> = {
  ru,
  pl,
};

export type LanguageCodes = "ru" | "pl";
export type LanguageNames = "RU" | "PL";

export interface ILanguage {
  code: LanguageCodes;
  name: LanguageNames;
}

export const languages: ILanguage[] = [
  { code: "ru", name: "RU" },
  { code: "pl", name: "PL" },
];
