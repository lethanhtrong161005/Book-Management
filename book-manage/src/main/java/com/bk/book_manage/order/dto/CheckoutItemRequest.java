package com.bk.book_manage.order.dto;

import lombok.*;

/**
 * DTO đại diện cho một dòng sách trong request checkout.
 *
 * <p><b>Requirement Mapping:</b> REQ-01 Step 1 – thông tin Book + quantity từ client.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutItemRequest {

    /** Mã sách muốn mua. */
    private Long bookId;

    /** Số lượng muốn mua. */
    private int quantity;
}
