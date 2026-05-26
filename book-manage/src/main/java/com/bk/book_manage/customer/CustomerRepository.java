package com.bk.book_manage.customer;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository truy cập dữ liệu Customer.
 *
 * <p><b>Requirement Mapping:</b> Pre-condition PC-1 – truy vấn thông tin khách hàng.</p>
 */
@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
}
