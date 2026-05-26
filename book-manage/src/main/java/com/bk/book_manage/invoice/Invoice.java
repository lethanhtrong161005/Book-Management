package com.bk.book_manage.invoice;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Entity đại diện cho Hóa đơn điện tử.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-05 Step 5 / UC11: Xuất hóa đơn sau khi thanh toán thành công</li>
 * </ul>
 *
 * @see com.bk.book_manage.order.Order
 */
@Entity
@Table(name = "invoice")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Invoice {

    /** Mã hóa đơn, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long invoiceId;

    /** Ngày xuất hóa đơn. */
    @Column(nullable = false)
    private LocalDateTime issuedDate;

    /** URL mock tới file PDF hóa đơn. */
    @Column(nullable = false)
    private String pdfUrl;
}
