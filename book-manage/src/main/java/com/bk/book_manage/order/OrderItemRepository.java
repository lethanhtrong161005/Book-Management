package com.bk.book_manage.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository truy cập dữ liệu OrderItem.
 *
 * <p><b>Requirement Mapping:</b> REQ-01 Step 1 – lưu các dòng chi tiết đơn hàng.</p>
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
