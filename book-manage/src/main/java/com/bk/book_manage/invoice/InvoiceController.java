package com.bk.book_manage.invoice;

import com.bk.book_manage.order.Order;
import com.bk.book_manage.order.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller cho nghiệp vụ Hóa đơn.
 *
 * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC11 – xem hóa đơn.</p>
 */
@RestController
@RequestMapping("/api/invoices")
@RequiredArgsConstructor
public class InvoiceController {

    private final OrderRepository orderRepository;

    /**
     * Xem hóa đơn theo mã đơn hàng.
     *
     * <p><b>Requirement Mapping:</b> UC11 – Generate Invoice (xem kết quả)</p>
     *
     * @param orderId mã đơn hàng
     * @return 200 OK + Invoice entity
     * @throws IllegalArgumentException nếu đơn hàng hoặc hóa đơn không tồn tại
     */
    @GetMapping("/{orderId}")
    public ResponseEntity<Invoice> getInvoiceByOrderId(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy đơn hàng với ID: " + orderId));
        if (order.getInvoice() == null) {
            throw new IllegalArgumentException("Đơn hàng #" + orderId + " chưa có hóa đơn.");
        }
        return ResponseEntity.ok(order.getInvoice());
    }
}
