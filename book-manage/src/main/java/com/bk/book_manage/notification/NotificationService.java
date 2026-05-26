package com.bk.book_manage.notification;

import com.bk.book_manage.order.Order;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * Service gửi thông báo cho khách hàng.
 *
 * <p>Trong bản template, chỉ log ra console thay vì gửi Email/push notification.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-05 Step 5 / UC12 – Send Notification</li>
 * </ul>
 */
@Service
@Slf4j
public class NotificationService {

    /**
     * Gửi thông báo đặt mua sách thành công cho khách hàng.
     *
     * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC12 – Send Notification</p>
     * <p>Nội dung: "Đặt mua sách thành công!", kèm mã vận đơn và link tải Invoice.</p>
     *
     * @param order đơn hàng đã hoàn tất
     */
    public void sendOrderSuccessNotification(Order order) {
        String invoiceUrl = order.getInvoice() != null ? order.getInvoice().getPdfUrl() : "N/A";
        log.info("========================================");
        log.info("[NotificationService] Gửi thông báo tới: {}", order.getCustomer().getEmail());
        log.info("[NotificationService] Nội dung: Đặt mua sách thành công!");
        log.info("[NotificationService] Mã đơn hàng: #{}", order.getOrderId());
        log.info("[NotificationService] Link tải hóa đơn: {}", invoiceUrl);
        log.info("========================================");
    }
}
