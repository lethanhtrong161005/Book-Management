import api from './axios';
import type { CheckoutRequest, CheckoutResponse, OrderDetail } from '../types/order';
import type { PaymentCallbackRequest, PaymentCallbackResponse } from '../types/payment';

export const checkout = (data: CheckoutRequest) =>
    api.post<CheckoutResponse>('/api/orders/checkout', data);

export const paymentCallback = (orderId: number, data: PaymentCallbackRequest) =>
    api.post<PaymentCallbackResponse>(`/api/orders/${orderId}/payment-callback`, data);

export const getOrderDetail = (orderId: number) =>
    api.get<OrderDetail>(`/api/orders/${orderId}`);
