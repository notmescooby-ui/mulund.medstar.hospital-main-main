import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "@/locales/en";
import { hi } from "@/locales/hi";
import { mr } from "@/locales/mr";

export const LANG_STORAGE_KEY = "medstar_lang";
export type SupportedLanguage = "en" | "hi" | "mr";

export function isSupportedLanguage(val: string | null | undefined): val is SupportedLanguage {
  return val === "en" || val === "hi" || val === "mr";
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      mr: { translation: mr },
    },
    lng: "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
