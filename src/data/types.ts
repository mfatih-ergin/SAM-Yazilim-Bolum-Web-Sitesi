export interface PageData {
  title: string;
  subtitle?: string;
  sections: Section[];
}

export interface Section {
  heading?: string;
  text?: string;
  list?: string[];
  cards?: Card[];
  table?: TableData;
}

export interface Card {
  title: string;
  description: string;
  badge?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}
