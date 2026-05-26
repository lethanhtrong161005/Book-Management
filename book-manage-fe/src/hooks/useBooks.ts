import { useQuery } from '@tanstack/react-query';
import * as bookApi from '../api/bookApi';

export const useBooks = (keyword?: string) =>
    useQuery({
        queryKey: ['books', keyword],
        queryFn: () => bookApi.searchBooks(keyword).then((r) => r.data),
    });

export const useBookDetail = (id: number) =>
    useQuery({
        queryKey: ['book', id],
        queryFn: () => bookApi.getBookDetail(id).then((r) => r.data),
        enabled: !!id,
    });
