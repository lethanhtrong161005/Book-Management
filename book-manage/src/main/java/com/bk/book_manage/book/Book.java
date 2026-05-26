package com.bk.book_manage.book;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

/**
 * Entity đại diện cho Sách trong hệ thống.
 *
 * <p>Chứa thông tin giá bán, số lượng tồn kho và số lượng đã bán
 * (phục vụ chức năng lọc Best-seller).</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>UC1 – Search Book: tìm kiếm sách theo tiêu đề</li>
 *   <li>UC2 – View Book Detail: xem chi tiết sách</li>
 *   <li>REQ-01 Step 1: kiểm tra tồn kho (stockQuantity)</li>
 *   <li>REQ-05 Step 5 / UC10: cập nhật soldCount</li>
 * </ul>
 *
 * @see com.bk.book_manage.book.BookService
 */
@Entity
@Table(name = "book")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {

    /** Mã sách, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookId;

    /** Tên/tiêu đề sách. */
    @Column(nullable = false)
    private String title;

    /** Đơn giá bán. */
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal price;

    /** Số lượng tồn kho hiện tại. */
    @Column(nullable = false)
    private int stockQuantity;

    /** Số lượng đã bán (Best-seller counter). */
    @Column(nullable = false)
    private int soldCount;
}
