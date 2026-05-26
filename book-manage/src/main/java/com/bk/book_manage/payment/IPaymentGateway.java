package com.bk.book_manage.payment;

import java.math.BigDecimal;

/**
 * Interface contract cho cổng thanh toán bên ngoài.
 *
 * <p>Trong bản template, sử dụng {@link MockPaymentGateway} để stub,
 * không cần kết nối bên thứ ba.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-03 Step 3 / UC7 – Process Payment: kích hoạt thanh toán</li>
 * </ul>
 *
 * @see MockPaymentGateway
 */
public interface IPaymentGateway {

    /**
     * Kích hoạt giao dịch thanh toán và trả về URL/QR code cho khách hàng.
     *
     * <p><b>Requirement Mapping:</b> REQ-03 Step 3 / UC7 – Process Payment</p>
     *
     * @param orderId     mã đơn hàng
     * @param totalAmount tổng tiền cần thanh toán
     * @return URL thanh toán hoặc mã QR
     */
    String processPayment(Long orderId, BigDecimal totalAmount);
}
