package com.bk.book_manage.order.dto;

import lombok.*;

import java.math.BigDecimal;

/**
 * DTO response sau khi xử lý payment callback thành công.
 *
 * <p><b>Requirement Mapping:</b> REQ-05 Step 5 – phản hồi hoàn tất luồng mua hàng.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentCallbackResponse {

    /** Mã đơn hàng. */
    private Long orderId;

    /** Trạng thái đơn hàng (PROCESSING). */
    private String status;

    /** Tổng tiền. */
    private BigDecimal totalAmount;

    /** URL hóa đơn PDF. */
    private String invoicePdfUrl;

    /** Thông báo cho khách hàng. */
    private String message;
}
