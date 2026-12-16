export type CategorySlug =
  | "ghana"
  | "governance"
  | "business"
  | "sports"
  | "entertainment"
  | "opinion"
  | "world"
  | "health"
  | "education"
  | "technology"
  | "crime";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  /** Tailwind gradient classes used for the category-themed placeholder art. */
  gradient: string;
  /** Show in the top navigation bar (curated subset to avoid overflow). */
  nav?: boolean;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string; // ISO date
  approved: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Body as an array of blocks. Strings are paragraphs; objects allow headings/quotes. */
  body: Array<
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "quote"; text: string }
    | { type: "list"; items: string[] }
  >;
  category: CategorySlug;
  author: string;
  date: string; // ISO date
  readMinutes: number;
  /** Seed used to deterministically generate the placeholder thumbnail. */
  imageSeed: string;
  youtubeId?: string;
  featured: boolean;
  breaking?: boolean;
  likes: number;
  comments: Comment[];
}
