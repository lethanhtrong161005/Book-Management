package com.bk.book_manage.order.dto;

import lombok.*;

import java.util.List;

/**
 * DTO request cho API Checkout.
 *
 * <p><b>Requirement Mapping:</b> REQ-01 Step 1 / UC4 – Checkout:
 * khách hàng gửi danh sách sách và số lượng.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutRequest {

    /** Mã khách hàng thực hiện mua. */
    private Long customerId;

    /** Danh sách sách và số lượng muốn mua. */
    private List<CheckoutItemRequest> items;
}
