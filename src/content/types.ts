export type Locale = "en" | "ur";

export type Localized = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type ArticleBlock = {
  type: "p" | "h2" | "quote";
  text: Localized;
};

export type LocalizedBlocks = Record<Locale, ArticleBlock[]>;

export type DepartmentId =
  | "poetry"
  | "psychology"
  | "criticism"
  | "creative-writing"
  | "aesthetics";

export type CategoryId = DepartmentId;

export type CourseStatus = "enrolling" | "planned";

export interface CourseCategory {
  id: CategoryId;
  name: Localized;
  description: Localized;
}

export interface Course {
  slug: string;
  category: CategoryId;
  title: Localized;
  tagline: Localized;
  description: Localized;
  objectives: LocalizedList;
  audience: Localized;
  topics: LocalizedList;
  status: CourseStatus;
  featured?: boolean;
}

export interface Department {
  id: DepartmentId;
  number: string;
  name: Localized;
  shortName: Localized;
  intro: Localized;
  longIntro: Localized;
  areas: LocalizedList;
  topics: LocalizedList;
  image: string;
  imageAlt: Localized;
  imagePosition?: string;
  courseSlugs: string[];
}

export interface Article {
  slug: string;
  category: Localized;
  title: Localized;
  subtitle: Localized;
  excerpt: Localized;
  readingTime: number;
  image: string;
  imageAlt: Localized;
  imagePosition?: string;
  body: LocalizedBlocks;
}
