package com.bk.book_manage.payment;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Entity đại diện cho chứng từ giao dịch thanh toán nội bộ.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-04 Step 4 / UC8: Tạo Payment khi nhận webhook thành công</li>
 * </ul>
 *
 * @see com.bk.book_manage.order.Order
 */
@Entity
@Table(name = "payment")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {

    /** Mã Payment, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long paymentId;

    /** Số tiền thanh toán. */
    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;

    /** Thời gian thực hiện giao dịch. */
    @Column(nullable = false)
    private LocalDateTime paymentDate;

    /** Mã giao dịch từ cổng thanh toán (mock: "MOCK_TXN_<timestamp>"). */
    @Column(nullable = false, unique = true)
    private String transactionCode;

    /** Phương thức thanh toán đã sử dụng. */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentMethod paymentMethod;
}
