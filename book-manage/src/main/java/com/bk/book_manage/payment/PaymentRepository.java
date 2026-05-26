package com.bk.book_manage.payment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository truy cập dữ liệu Payment.
 *
 * <p><b>Requirement Mapping:</b> REQ-04 Step 4 / UC8 – ghi nhận chứng từ thanh toán.</p>
 */
@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
}
