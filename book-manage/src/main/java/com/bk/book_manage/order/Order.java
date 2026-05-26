package com.bk.book_manage.order;

import com.bk.book_manage.customer.Customer;
import com.bk.book_manage.invoice.Invoice;
import com.bk.book_manage.payment.Payment;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Entity trung tâm đại diện cho Đơn hàng.
 *
 * <p>Chứa danh sách OrderItem, liên kết 1-1 với Payment và Invoice,
 * và logic tính tổng tiền ({@link #calculateTotal()}).</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-01 Step 1: Tạo Order với status = CREATED</li>
 *   <li>REQ-02 Step 2: calculateTotal() – tính tổng tiền đơn hàng</li>
 *   <li>REQ-03 Step 3: Chuyển status sang PENDING_PAYMENT</li>
 *   <li>REQ-04 Step 4: Chuyển status sang PAID, gán Payment</li>
 *   <li>REQ-05 Step 5: Chuyển status sang PROCESSING, gán Invoice</li>
 * </ul>
 *
 * @see OrderItem
 * @see com.bk.book_manage.order.OrderService
 */
@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    /** Mã đơn hàng, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderId;

    /** Thời điểm tạo đơn hàng. */
    @Column(nullable = false)
    private LocalDateTime createdAt;

    /** Tổng tiền thanh toán (kết quả của calculateTotal). */
    @Column(precision = 15, scale = 2)
    private BigDecimal totalAmount;

    /** Trạng thái hiện tại của đơn hàng. */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus status;

    /**
     * Khách hàng sở hữu đơn hàng.
     * Quan hệ N-1: nhiều đơn hàng thuộc về 1 khách hàng.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    /**
     * Danh sách các dòng chi tiết đơn hàng.
     * Quan hệ 1-N (cascade ALL, orphanRemoval).
     */
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<OrderItem> items = new ArrayList<>();

    /**
     * Chứng từ thanh toán tương ứng (1-1).
     *
     * @see Payment
     */
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "payment_id")
    private Payment payment;

    /**
     * Hóa đơn điện tử tương ứng (1-1).
     *
     * @see Invoice
     */
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "invoice_id")
    private Invoice invoice;

    /**
     * Tính tổng tiền đơn hàng bằng cách duyệt tất cả OrderItem:
     * SUM(unitPrice * quantity).
     *
     * <p><b>Requirement Mapping:</b> REQ-02 Step 2 / UC6 – Calculate Total</p>
     *
     * @see OrderItem
     */
    public void calculateTotal() {
        this.totalAmount = items.stream()
                .map(item -> item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
