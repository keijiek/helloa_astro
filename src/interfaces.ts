export interface WpPost {
  id: number;
  date: string;
  modified: string;
  title: string;
  content: string;
  excerpt: string;
  author: number;
  featured_media: number;
  categories: number[];
  tags: number[];
  photo: number;
}

export interface SectionProps {
  class?: string;
  title: string;
  titleLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
