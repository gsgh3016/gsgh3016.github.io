import { getLocalizedPath, type Locale } from "../i18n";

// Keep punctuation (C++, ML/DL) distinct without introducing a path separator.
export function tagPath(tag: string, locale: Locale) {
  const key = tag.normalize("NFC").replace(/[^\p{L}\p{N}-]/gu, (c) =>
    "_" + c.codePointAt(0)!.toString(16),
  );
  return getLocalizedPath(`/tags/${key}/`, locale);
}
