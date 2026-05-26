package com.bk.book_manage.order;

/**
 * Trạng thái vòng đời của đơn hàng.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>CREATED – REQ-01 Step 1: Đơn hàng vừa được khởi tạo</li>
 *   <li>PENDING_PAYMENT – REQ-03 Step 3: Đang chờ khách hàng thanh toán</li>
 *   <li>PAID – REQ-04 Step 4: Thanh toán thành công, chờ xử lý nội bộ</li>
 *   <li>PROCESSING – REQ-05 Step 5: Đang trừ kho, xuất hóa đơn, gửi thông báo</li>
 * </ul>
 */
public enum OrderStatus {

    /** REQ-01: Đơn hàng vừa được tạo, chưa thanh toán. */
    CREATED,

    /** REQ-03: Đang chờ phản hồi từ cổng thanh toán. */
    PENDING_PAYMENT,

    /** REQ-04: Thanh toán thành công, đã ghi nhận Payment. */
    PAID,

    /** REQ-05: Đang xử lý nội bộ (trừ kho, xuất invoice, notify). */
    PROCESSING
}
