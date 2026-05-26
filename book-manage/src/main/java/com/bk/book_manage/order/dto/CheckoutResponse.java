package com.bk.book_manage.order.dto;

import lombok.*;

import java.math.BigDecimal;

/**
 * DTO response sau khi checkout thành công.
 *
 * <p><b>Requirement Mapping:</b> REQ-03 Step 3 – trả về paymentUrl cho client.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckoutResponse {

    /** Mã đơn hàng vừa tạo. */
    private Long orderId;

    /** Trạng thái đơn hàng (PENDING_PAYMENT). */
    private String status;

    /** Tổng tiền đơn hàng. */
    private BigDecimal totalAmount;

    /** URL thanh toán (mock). */
    private String paymentUrl;
}
