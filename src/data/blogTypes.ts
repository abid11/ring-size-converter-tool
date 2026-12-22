export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogTable;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  sections: BlogSection[];
  relatedSlugs: string[];
}
