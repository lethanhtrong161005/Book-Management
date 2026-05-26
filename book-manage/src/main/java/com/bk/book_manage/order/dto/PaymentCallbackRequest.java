package com.bk.book_manage.order.dto;

import lombok.*;

/**
 * DTO request cho API Payment Callback (webhook mock).
 *
 * <p><b>Requirement Mapping:</b> REQ-04 Step 4 – nhận phản hồi từ cổng thanh toán.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentCallbackRequest {

    /** Mã giao dịch từ cổng thanh toán. */
    private String transactionCode;

    /** Phương thức thanh toán (VNPAY / MOMO / STRIPE). */
    private String paymentMethod;
}
