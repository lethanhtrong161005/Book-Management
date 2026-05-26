export interface Invoice {
    invoiceId: number;
    orderId: number;
    issuedDate: string;
    pdfUrl: string;
    totalAmount: number;
}
