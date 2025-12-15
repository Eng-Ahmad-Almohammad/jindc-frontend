# 🌐 Translations (The i18n Package)

[🏠 Home Page](../README.md)

## Structure

- `configs`: holds the i18n configuration
- `constants`: holds the static constants and enums
- `hooks`: holds the handlers to extract and control the locales (for React client components)
- `locales`: holds the actual messages
- `types`: holds the types of the translation objects
- `utils`: holds the handlers to extract and control the locales (for server components)

## Filling the translations (locales directory)

Whenever you want to add a new message to be used as a multilingual text, follow these steps:

1. Search for the new string in the `common` directory to avoid duplicates

2. Add the new string under the correct directory so we keep the files as short as possible

3.

## Usage

> First of all, assure that the `@workspace/i18n` package is installed at your app or package

In server components:

```typescript
import { getLocales } from "@workspace/i18n";

const locale = getLocales(lang); // current lang must be provided
```

In client components:

```typescript
import { useI18n } from "@workspace/i18n";

const { locale } = useI18n(); // no need to provide the current lang, the custom hook can access it
```

The `locale` object holds all the strings provided with currently selected (or provided from server) language

[⬅️ Previous Page](./conventions.md)
