export interface CheckoutRequest {
    customerId: number;
    items: { bookId: number; quantity: number }[];
}

export interface CheckoutResponse {
    orderId: number;
    status: string;
    totalAmount: number;
    paymentUrl: string;
}

export interface OrderItemDetail {
    bookId: number;
    bookTitle: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
}

export interface OrderDetail {
    orderId: number;
    customerName: string;
    createdAt: string;
    totalAmount: number;
    status: 'CREATED' | 'PENDING_PAYMENT' | 'PAID' | 'PROCESSING';
    items: OrderItemDetail[];
    payment?: PaymentDetail;
    invoice?: InvoiceDetail;
}

export interface PaymentDetail {
    paymentId: number;
    transactionCode: string;
    paymentMethod: string;
    paidAt: string;
    amount: number;
}

export interface InvoiceDetail {
    invoiceId: number;
    issuedDate: string;
    pdfUrl: string;
    totalAmount: number;
}
