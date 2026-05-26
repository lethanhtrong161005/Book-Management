package com.bk.book_manage.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository truy cập dữ liệu Order.
 *
 * <p><b>Requirement Mapping:</b> REQ-01 đến REQ-05 – lưu trữ và truy vấn đơn hàng.</p>
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
}
