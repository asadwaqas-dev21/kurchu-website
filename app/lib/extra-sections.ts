/**
 * A page-specific section added to a templated page (service, App Ideas): a card grid or a
 * comparison table. Use it for topics the ranking competitor pages cover that the shared
 * template does not. The last word of `title` is set in italics.
 */
export type ExtraSection = {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  cards?: Array<{ title: string; body: string }>;
  table?: { caption: string; headers: string[]; rows: string[][] };
};
