package com.bk.book_manage.payment;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

/**
 * Mock implementation của {@link IPaymentGateway} dùng cho bản template demo.
 *
 * <p>Luôn trả về thành công với paymentUrl mock, không kết nối bên thứ ba.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-03 Step 3 / UC7 – Process Payment (stub)</li>
 * </ul>
 *
 * @see IPaymentGateway
 */
@Component
@Slf4j
public class MockPaymentGateway implements IPaymentGateway {

    /**
     * Giả lập xử lý thanh toán, luôn trả về paymentUrl mock.
     *
     * <p><b>Requirement Mapping:</b> REQ-03 Step 3 / UC7 – Process Payment</p>
     *
     * @param orderId     mã đơn hàng
     * @param totalAmount tổng tiền cần thanh toán
     * @return URL thanh toán mock: "https://mock-pay/{orderId}"
     */
    @Override
    public String processPayment(Long orderId, BigDecimal totalAmount) {
        log.info("[MockPaymentGateway] Processing payment for Order #{} – Amount: {}", orderId, totalAmount);
        String paymentUrl = "https://mock-pay/" + orderId;
        log.info("[MockPaymentGateway] Payment URL generated: {}", paymentUrl);
        return paymentUrl;
    }
}
