package com.bk.book_manage.payment;

/**
 * Phương thức thanh toán được hệ thống hỗ trợ.
 *
 * <p><b>Requirement Mapping:</b> REQ-03 Step 3 – Kích hoạt thanh toán qua IPaymentGateway.</p>
 *
 * @see IPaymentGateway
 */
public enum PaymentMethod {

    /** Cổng thanh toán VNPay. */
    VNPAY,

    /** Cổng thanh toán Momo. */
    MOMO,

    /** Cổng thanh toán Stripe. */
    STRIPE
}
