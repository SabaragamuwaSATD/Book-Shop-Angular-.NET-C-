export interface Book {
  id?: number;
  title: string;
  author: string;
  isbn: string;
  publicationDate: string;
  genre?: string;
  coverUrl?: string;
  price?: number;
  availability?: string;
}
