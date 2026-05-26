package com.bk.book_manage.order;

import com.bk.book_manage.order.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller cho nghiệp vụ Đơn hàng.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>UC4 – Checkout: POST /api/orders/checkout</li>
 *   <li>UC8–UC12 – Payment Callback: POST /api/orders/{orderId}/payment-callback</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    /**
     * API Checkout – Khởi tạo đơn hàng, tạm giữ kho, tính tổng, kích hoạt thanh toán.
     *
     * <p><b>Requirement Mapping:</b> REQ-01 (Step 1), REQ-02 (Step 2), REQ-03 (Step 3)</p>
     * <p><b>Use Cases:</b> UC4, UC5, UC6, UC7</p>
     *
     * @param request {@link CheckoutRequest} chứa customerId và items
     * @return 200 OK + {@link CheckoutResponse} với paymentUrl
     */
    @PostMapping("/checkout")
    public ResponseEntity<CheckoutResponse> checkout(@RequestBody CheckoutRequest request) {
        CheckoutResponse response = orderService.checkout(request);
        return ResponseEntity.ok(response);
    }

    /**
     * API Payment Callback – Nhận webhook mock, ghi nhận thanh toán,
     * trừ kho cứng, cập nhật soldCount, xuất invoice, gửi thông báo.
     *
     * <p><b>Requirement Mapping:</b> REQ-04 (Step 4), REQ-05 (Step 5)</p>
     * <p><b>Use Cases:</b> UC8, UC9, UC10, UC11, UC12</p>
     *
     * @param orderId mã đơn hàng
     * @param request {@link PaymentCallbackRequest} chứa transactionCode và paymentMethod
     * @return 200 OK + {@link PaymentCallbackResponse} với invoicePdfUrl và message
     */
    @PostMapping("/{orderId}/payment-callback")
    public ResponseEntity<PaymentCallbackResponse> paymentCallback(
            @PathVariable Long orderId,
            @RequestBody PaymentCallbackRequest request) {
        PaymentCallbackResponse response = orderService.paymentSuccessCallback(orderId, request);
        return ResponseEntity.ok(response);
    }

    /**
     * API xem chi tiết đơn hàng.
     *
     * @param orderId mã đơn hàng
     * @return 200 OK + {@link OrderDetailResponse}
     */
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDetailResponse> getOrderDetail(@PathVariable Long orderId) {
        OrderDetailResponse response = orderService.getOrderDetail(orderId);
        return ResponseEntity.ok(response);
    }
}
