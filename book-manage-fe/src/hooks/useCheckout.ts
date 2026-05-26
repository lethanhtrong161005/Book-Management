import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import * as orderApi from '../api/orderApi';
import type { CheckoutRequest } from '../types/order';

export const useCheckout = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: (req: CheckoutRequest) => orderApi.checkout(req).then((r) => r.data),
        onSuccess: (data) => {
            navigate(`/payment/${data.orderId}`, { state: { checkoutData: data } });
        },
    });
};
