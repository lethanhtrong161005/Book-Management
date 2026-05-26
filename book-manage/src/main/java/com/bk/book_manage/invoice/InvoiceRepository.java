package com.bk.book_manage.invoice;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository truy cập dữ liệu Invoice.
 *
 * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC11 – lưu trữ hóa đơn điện tử.</p>
 */
@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
}
