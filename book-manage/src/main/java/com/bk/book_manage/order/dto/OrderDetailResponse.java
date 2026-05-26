package com.bk.book_manage.order.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO response chi tiết đơn hàng.
 *
 * <p><b>Requirement Mapping:</b> Xem chi tiết đơn hàng qua API.</p>
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDetailResponse {

    /** Mã đơn hàng. */
    private Long orderId;

    /** Tên khách hàng. */
    private String customerName;

    /** Thời điểm tạo. */
    private LocalDateTime createdAt;

    /** Tổng tiền. */
    private BigDecimal totalAmount;

    /** Trạng thái hiện tại. */
    private String status;

    /** Danh sách sách trong đơn. */
    private List<OrderItemDetail> items;

    /** Thông tin thanh toán (null nếu chưa thanh toán). */
    private PaymentDetail payment;

    /** Thông tin hóa đơn (null nếu chưa xuất). */
    private InvoiceDetail invoice;

    /**
     * Chi tiết một dòng OrderItem.
     */
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class OrderItemDetail {
        private Long bookId;
        private String bookTitle;
        private int quantity;
        private BigDecimal unitPrice;
        private BigDecimal subtotal;
    }

    /**
     * Chi tiết thanh toán.
     */
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class PaymentDetail {
        private Long paymentId;
        private BigDecimal amount;
        private LocalDateTime paymentDate;
        private String transactionCode;
        private String paymentMethod;
    }

    /**
     * Chi tiết hóa đơn.
     */
    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class InvoiceDetail {
        private Long invoiceId;
        private LocalDateTime issuedDate;
        private String pdfUrl;
    }
}
