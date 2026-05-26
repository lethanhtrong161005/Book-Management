export interface PaymentCallbackRequest {
    transactionCode: string;
    paymentMethod: string;
}

export interface PaymentCallbackResponse {
    orderId: number;
    status: string;
    message: string;
}
