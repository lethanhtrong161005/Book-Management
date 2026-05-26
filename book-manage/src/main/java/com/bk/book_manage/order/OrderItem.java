package com.bk.book_manage.order;

import com.bk.book_manage.book.Book;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

/**
 * Entity đại diện cho một dòng chi tiết trong đơn hàng.
 *
 * <p>Lưu trữ snapshot giá sách tại thời điểm mua, đảm bảo tính chính xác
 * kể cả khi giá sách thay đổi sau đó.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-01 Step 1: Tạo OrderItem từ Book + quantity</li>
 *   <li>REQ-02 Step 2: Dùng unitPrice * quantity để tính tổng</li>
 * </ul>
 *
 * @see Order
 */
@Entity
@Table(name = "order_item")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {

    /** Mã OrderItem, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Số lượng sách mua. */
    @Column(nullable = false)
    private int quantity;

    /** Snapshot đơn giá tại thời điểm mua. */
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal unitPrice;

    /**
     * Sách tương ứng.
     *
     * @see Book
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    /**
     * Đơn hàng chứa OrderItem này.
     *
     * @see Order
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
}
