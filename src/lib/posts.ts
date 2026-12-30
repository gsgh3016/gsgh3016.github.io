import { getCollection, type CollectionEntry } from "astro:content";

import { isLocale, type Locale } from "../i18n";
import {
  getPostMenu,
  getPostMenuLabel,
  isPostMenuSlug,
  type PostMenu,
  type PostMenuSlug,
} from "./post-menus";

const POST_ID_PATTERN =
  /^(?<menu>[a-z][a-z0-9-]*)\/(?<date>\d{6})-(?<name>[a-z0-9]+(?:-[a-z0-9]+)*)$/;
const TRANSLATED_POST_ID_PATTERN =
  /^(?<menu>[a-z][a-z0-9-]*)\/(?<folderDate>\d{6})-(?<folderName>[a-z0-9]+(?:-[a-z0-9]+)*)\/main-(?<locale>[a-z]{2})$/;

const dateTimeFormatters: Record<Locale, Intl.DateTimeFormat> = {
  ko: new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    hourCycle: "h23",
    timeZone: "Asia/Seoul",
  }),
  en: new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    hourCycle: "h23",
    timeZone: "Asia/Seoul",
  }),
};

const compactDateFormatters: Record<Locale, Intl.DateTimeFormat> = {
  ko: new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    hourCycle: "h23",
    timeZone: "Asia/Seoul",
  }),
  en: new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    hourCycle: "h23",
    timeZone: "Asia/Seoul",
  }),
};

const datePartFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  hourCycle: "h23",
  timeZone: "Asia/Seoul",
});

export interface PublishedPost {
  entry: CollectionEntry<"posts">;
  localizedEntries: Partial<Record<Locale, CollectionEntry<"posts">>>;
  id: string;
  routeSlug: string;
  url: string;
  menu: PostMenu;
  fileName: string;
  sourcePath: string;
  assetDirectory: string;
  datePrefix: string;
  formattedDate: string;
  compactDate: string;
}

interface ParsedPostEntry {
  entry: CollectionEntry<"posts">;
  locale: Locale;
  routeSlug: string;
  menuSlug: PostMenuSlug;
  datePrefix: string;
  fileName: string;
  sourcePath: string;
}

export interface LocalizedPostMeta {
  title: string;
  summary: string;
  tags: string[];
  menuLabel: string;
  formattedDate: string;
  compactDate: string;
}

function normalizeEntryId(id: string) {
  return id.replace(/\.(md|mdx)$/i, "");
}

function formatDatePrefix(date: Date) {
  const parts = getDateTimeParts(date);
  const year = parts.year.slice(-2);

  return `${year}${parts.month}${parts.day}`;
}

function formatCompactDate(date: Date) {
  const parts = getDateTimeParts(date);

  return `${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
}

export function formatPostDate(
  date: Date,
  locale: Locale,
  style: "long" | "compact" = "long",
) {
  const formatter = style === "compact"
    ? compactDateFormatters[locale]
    : dateTimeFormatters[locale];

  return formatter.format(date);
}

function getDateTimeParts(date: Date) {
  const parts = Object.fromEntries(
    datePartFormatter
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );

  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second,
  };
}

function validatePostEntryIdentity(parsed: ParsedPostEntry) {
  const { datePrefix, entry, menuSlug } = parsed;

  if (!entry.data.draft && !entry.body?.trim()) {
    throw new Error("공개 게시물 본문이 비어 있습니다: " + entry.id);
  }

  if (entry.data.heroImage && !entry.data.heroImage.src) {
    throw new Error("게시물 대표 이미지를 불러올 수 없습니다: " + entry.id);
  }

  if (entry.data.menu !== menuSlug) {
    throw new Error(
      `게시물 frontmatter menu와 디렉터리가 다릅니다: ${entry.id}는 '${menuSlug}' 아래에 있지만 menu는 '${entry.data.menu}'입니다.`,
    );
  }

  if (entry.data.contentLocale !== parsed.locale) {
    throw new Error(
      `게시물 contentLocale과 파일명이 다릅니다: ${entry.id}는 '${parsed.locale}' 파일이지만 contentLocale은 '${entry.data.contentLocale}'입니다.`,
    );
  }

  const expectedDatePrefix = formatDatePrefix(entry.data.date);
  if (datePrefix !== expectedDatePrefix) {
    throw new Error(
      `게시물 날짜 prefix가 frontmatter date와 다릅니다: ${entry.id}는 ${datePrefix}, date는 ${expectedDatePrefix}입니다.`,
    );
  }
}

function parsePostEntry(entry: CollectionEntry<"posts">): ParsedPostEntry {
  const entryId = normalizeEntryId(entry.id);
  const translatedMatch = TRANSLATED_POST_ID_PATTERN.exec(entryId);

  if (translatedMatch?.groups) {
    const menuSlug = translatedMatch.groups.menu;
    const folderName = `${translatedMatch.groups.folderDate}-${translatedMatch.groups.folderName}`;

    if (!isPostMenuSlug(menuSlug)) {
      throw new Error(
        `게시물 디렉터리 '${menuSlug}'가 메뉴 목록에 없습니다. src/lib/post-menus.ts를 확인하세요.`,
      );
    }

    const locale = translatedMatch.groups.locale;
    if (!isLocale(locale) || locale === "ko") {
      throw new Error(
        `번역 게시물 locale '${locale}'가 지원 목록에 없거나 기본 locale입니다: ${entry.id}`,
      );
    }

    const parsed: ParsedPostEntry = {
      entry,
      locale,
      routeSlug: `${menuSlug}/${folderName}`,
      menuSlug,
      datePrefix: translatedMatch.groups.folderDate,
      fileName: folderName,
      sourcePath: `posts/${menuSlug}/${folderName}/main-${locale}.mdx`,
    };

    validatePostEntryIdentity(parsed);

    return parsed;
  }

  const routeSlug = entryId;
  const match = POST_ID_PATTERN.exec(routeSlug);

  if (!match?.groups) {
    throw new Error(
      `게시물은 posts/<menu>/<YYMMDD>-kebab-name>/main.mdx 또는 posts/<menu>/<YYMMDD>-kebab-name>/main-en.mdx 형식이어야 합니다: ${entry.id}`,
    );
  }

  const menuSlug = match.groups.menu;
  const datePrefix = match.groups.date;
  const fileName = `${datePrefix}-${match.groups.name}`;

  if (!isPostMenuSlug(menuSlug)) {
    throw new Error(
      `게시물 디렉터리 '${menuSlug}'가 메뉴 목록에 없습니다. src/lib/post-menus.ts를 확인하세요.`,
    );
  }

  const parsed: ParsedPostEntry = {
    entry,
    locale: "ko",
    routeSlug,
    menuSlug,
    datePrefix,
    fileName,
    sourcePath: `posts/${menuSlug}/${fileName}/main.mdx`,
  };

  validatePostEntryIdentity(parsed);

  return parsed;
}

function normalizePosts(entries: CollectionEntry<"posts">[]): PublishedPost[] {
  const groupedPosts = new Map<
    string,
    {
      base?: ParsedPostEntry;
      localizedEntries: Partial<Record<Locale, CollectionEntry<"posts">>>;
    }
  >();

  entries.map(parsePostEntry).forEach((parsed) => {
    const group = groupedPosts.get(parsed.routeSlug) ?? { localizedEntries: {} };

    if (group.localizedEntries[parsed.locale]) {
      throw new Error(
        `같은 locale의 게시물 파일이 중복되었습니다: ${parsed.routeSlug} (${parsed.locale})`,
      );
    }

    group.localizedEntries[parsed.locale] = parsed.entry;

    if (parsed.locale === "ko") {
      group.base = parsed;
    }

    groupedPosts.set(parsed.routeSlug, group);
  });

  return Array.from(groupedPosts.values()).map((group) => {
    if (!group.base) {
      throw new Error(
        "번역 게시물은 반드시 같은 글 폴더 안의 main.mdx 원문과 함께 있어야 합니다.",
      );
    }

    const { datePrefix, entry, fileName, menuSlug, routeSlug, sourcePath } = group.base;

    return {
      entry,
      localizedEntries: group.localizedEntries,
      id: routeSlug,
      routeSlug,
      url: `/posts/${routeSlug}/`,
      menu: getPostMenu(menuSlug),
      fileName,
      sourcePath,
      assetDirectory: `posts/${menuSlug}/${fileName}/`,
      datePrefix,
      formattedDate: formatPostDate(entry.data.date, "ko"),
      compactDate: formatCompactDate(entry.data.date),
    };
  });
}

export async function getPublishedPosts(
  options: { menu?: PostMenuSlug; locale?: Locale } = {},
): Promise<PublishedPost[]> {
  const entries = (await getCollection("posts")) as CollectionEntry<"posts">[];
  const locale = options.locale ?? "ko";
  const posts = normalizePosts(entries)
    .filter((post) => !post.entry.data.draft)
    .filter((post) => !options.menu || post.menu.slug === options.menu)
    .filter((post) => {
      const localizedEntry = post.localizedEntries[locale];

      return Boolean(localizedEntry && !localizedEntry.data.draft);
    })
    .sort(
      (left, right) =>
        getLocalizedPostEntry(right, locale).data.date.getTime() -
          getLocalizedPostEntry(left, locale).data.date.getTime() ||
        getLocalizedPostMeta(left, locale).title.localeCompare(
          getLocalizedPostMeta(right, locale).title,
          locale,
        ),
    );

  return posts;
}

export function getPostUrl(post: PublishedPost, locale: Locale) {
  return locale === "en" ? `/en${post.url}` : post.url;
}

export function getLocalizedPostEntry(post: PublishedPost, locale: Locale) {
  return post.localizedEntries[locale] ?? post.entry;
}

export function getLocalizedPostMeta(
  post: PublishedPost,
  locale: Locale,
): LocalizedPostMeta {
  const localizedEntry = getLocalizedPostEntry(post, locale);
  const menuLabel = getPostMenuLabel(post.menu, locale);
  const tags = localizedEntry.data.tags;

  return {
    title: localizedEntry.data.title,
    summary: localizedEntry.data.summary,
    tags,
    menuLabel,
    formattedDate: formatPostDate(localizedEntry.data.date, locale),
    compactDate: formatPostDate(localizedEntry.data.date, locale, "compact"),
  };
}
