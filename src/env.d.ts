import type { Language } from "./i18n/language";

declare global {
  namespace App {
    interface Locals {
      language: Language;
    }
  }
}
