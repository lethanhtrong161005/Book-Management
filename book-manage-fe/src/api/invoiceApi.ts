import api from './axios';
import type { Invoice } from '../types/invoice';

export const getInvoice = (orderId: number) =>
    api.get<Invoice>(`/api/invoices/${orderId}`);
