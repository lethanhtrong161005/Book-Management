import { useQuery } from '@tanstack/react-query';
import * as orderApi from '../api/orderApi';
import * as invoiceApi from '../api/invoiceApi';

export const useOrderDetail = (orderId: number) =>
    useQuery({
        queryKey: ['order', orderId],
        queryFn: () => orderApi.getOrderDetail(orderId).then((r) => r.data),
        enabled: !!orderId,
    });

export const useInvoice = (orderId: number) =>
    useQuery({
        queryKey: ['invoice', orderId],
        queryFn: () => invoiceApi.getInvoice(orderId).then((r) => r.data),
        enabled: !!orderId,
    });
