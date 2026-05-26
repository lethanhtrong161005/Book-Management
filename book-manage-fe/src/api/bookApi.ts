import api from './axios';
import type { Book } from '../types/book';

export const searchBooks = (keyword?: string) =>
    api.get<Book[]>('/api/books', { params: keyword ? { keyword } : {} });

export const getBookDetail = (id: number) =>
    api.get<Book>(`/api/books/${id}`);
