import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import * as orderApi from '../api/orderApi';
import type { PaymentCallbackRequest } from '../types/payment';

export const usePaymentCallback = (orderId: number) => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: (req: PaymentCallbackRequest) =>
            orderApi.paymentCallback(orderId, req).then((r) => r.data),
        onSuccess: () => {
            navigate(`/order-success/${orderId}`);
        },
    });
};
