package com.bk.book_manage.order;

import com.bk.book_manage.book.Book;
import com.bk.book_manage.book.BookService;
import com.bk.book_manage.customer.Customer;
import com.bk.book_manage.customer.CustomerRepository;
import com.bk.book_manage.inventory.InventoryService;
import com.bk.book_manage.invoice.Invoice;
import com.bk.book_manage.invoice.InvoiceService;
import com.bk.book_manage.notification.NotificationService;
import com.bk.book_manage.order.dto.*;
import com.bk.book_manage.payment.IPaymentGateway;
import com.bk.book_manage.payment.Payment;
import com.bk.book_manage.payment.PaymentMethod;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * OrderService – Điều phối toàn bộ luồng xử lý đơn hàng.
 *
 * <p>Đây là service trung tâm, chịu trách nhiệm kết nối tất cả các service
 * khác để thực hiện quy trình từ Checkout đến Fulfillment.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-01 – Step 1: Khởi tạo đơn hàng & Soft-lock kho (UC4, UC5)</li>
 *   <li>REQ-02 – Step 2: Tính tổng tiền (UC6)</li>
 *   <li>REQ-03 – Step 3: Kích hoạt thanh toán (UC7)</li>
 *   <li>REQ-04 – Step 4: Ghi nhận thanh toán (UC8)</li>
 *   <li>REQ-05 – Step 5: Fulfillment – trừ kho, cập nhật sold, invoice, notify (UC9–UC12)</li>
 * </ul>
 *
 * @see InventoryService
 * @see BookService
 * @see InvoiceService
 * @see NotificationService
 * @see IPaymentGateway
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final BookService bookService;
    private final InventoryService inventoryService;
    private final IPaymentGateway paymentGateway;
    private final InvoiceService invoiceService;
    private final NotificationService notificationService;

    /**
     * Thực hiện luồng Checkout: tạo đơn hàng, tạm giữ kho, tính tổng tiền
     * và kích hoạt thanh toán qua IPaymentGateway (mock).
     *
     * <p><b>Requirement Mapping:</b> REQ-01 (Step 1), REQ-02 (Step 2), REQ-03 (Step 3)</p>
     * <p><b>Use Cases:</b> UC4 – Checkout, UC5 – Soft-lock Inventory,
     *    UC6 – Calculate Total, UC7 – Process Payment</p>
     *
     * @param request chứa customerId và danh sách items (bookId + quantity)
     * @return CheckoutResponse chứa orderId, status, totalAmount, paymentUrl
     * @throws IllegalArgumentException nếu customer không tồn tại hoặc kho không đủ hàng
     */
    @Transactional
    public CheckoutResponse checkout(CheckoutRequest request) {
        // ===== REQ-01 Step 1: Khởi tạo đơn hàng =====
        log.info("===== [Step 1] Khởi tạo đơn hàng & Soft-lock kho =====");

        Customer customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Không tìm thấy khách hàng với ID: " + request.getCustomerId()));

        // Tạo Order với status = CREATED
        Order order = Order.builder()
                .createdAt(LocalDateTime.now())
                .status(OrderStatus.CREATED)
                .customer(customer)
                .items(new ArrayList<>())
                .build();

        log.info("[OrderService] Order created with status: CREATED");

        // Tạo OrderItems
        for (CheckoutItemRequest itemReq : request.getItems()) {
            Book book = bookService.getBookDetail(itemReq.getBookId());
            OrderItem orderItem = OrderItem.builder()
                    .book(book)
                    .quantity(itemReq.getQuantity())
                    .unitPrice(book.getPrice())
                    .order(order)
                    .build();
            order.getItems().add(orderItem);
        }

        // Soft-lock kho (UC5)
        inventoryService.softLockInventory(order.getItems());
        log.info("[OrderService] Inventory soft-locked successfully");

        // ===== REQ-02 Step 2: Tính tổng tiền (UC6) =====
        log.info("===== [Step 2] Tính tổng tiền đơn hàng =====");
        order.calculateTotal();
        log.info("[OrderService] Total amount calculated: {}", order.getTotalAmount());

        // ===== REQ-03 Step 3: Kích hoạt thanh toán (UC7) =====
        log.info("===== [Step 3] Kích hoạt thanh toán =====");
        order.setStatus(OrderStatus.PENDING_PAYMENT);

        // Lưu order trước khi gọi payment gateway
        order = orderRepository.save(order);

        String paymentUrl = paymentGateway.processPayment(order.getOrderId(), order.getTotalAmount());
        log.info("[OrderService] Payment URL: {}", paymentUrl);

        return CheckoutResponse.builder()
                .orderId(order.getOrderId())
                .status(order.getStatus().name())
                .totalAmount(order.getTotalAmount())
                .paymentUrl(paymentUrl)
                .build();
    }

    /**
     * Xử lý webhook/callback sau khi thanh toán thành công:
     * ghi nhận Payment, trừ kho cứng, cập nhật soldCount, xuất Invoice, gửi thông báo.
     *
     * <p><b>Requirement Mapping:</b> REQ-04 (Step 4), REQ-05 (Step 5)</p>
     * <p><b>Use Cases:</b> UC8 – Record Payment, UC9 – Deduct Inventory,
     *    UC10 – Update Sold Count, UC11 – Generate Invoice, UC12 – Send Notification</p>
     *
     * @param orderId mã đơn hàng
     * @param request chứa transactionCode và paymentMethod
     * @return PaymentCallbackResponse chứa trạng thái hoàn tất và link invoice
     * @throws IllegalArgumentException nếu đơn hàng không tồn tại hoặc trạng thái không hợp lệ
     */
    @Transactional
    public PaymentCallbackResponse paymentSuccessCallback(Long orderId, PaymentCallbackRequest request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy đơn hàng với ID: " + orderId));

        if (order.getStatus() != OrderStatus.PENDING_PAYMENT) {
            throw new IllegalArgumentException(
                    "Đơn hàng #" + orderId + " không ở trạng thái PENDING_PAYMENT (hiện tại: " + order.getStatus() + ")");
        }

        // ===== REQ-04 Step 4: Ghi nhận thanh toán (UC8) =====
        log.info("===== [Step 4] Ghi nhận thanh toán thành công =====");
        order.setStatus(OrderStatus.PAID);

        Payment payment = Payment.builder()
                .amount(order.getTotalAmount())
                .paymentDate(LocalDateTime.now())
                .transactionCode(request.getTransactionCode())
                .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethod()))
                .build();
        order.setPayment(payment);
        log.info("[OrderService] Payment recorded: transactionCode={}, method={}",
                request.getTransactionCode(), request.getPaymentMethod());

        // ===== REQ-05 Step 5: Fulfillment =====
        log.info("===== [Step 5] Cập nhật hệ thống & Fulfillment =====");
        order.setStatus(OrderStatus.PROCESSING);

        // UC9 – Trừ kho cứng
        inventoryService.hardDeductInventory(order.getItems());

        // UC10 – Cập nhật soldCount
        bookService.updateSoldCount(order.getItems());

        // UC11 – Xuất hóa đơn
        Invoice invoice = invoiceService.generateInvoice(order, payment);
        order.setInvoice(invoice);

        // Lưu order
        order = orderRepository.save(order);

        // UC12 – Gửi thông báo
        notificationService.sendOrderSuccessNotification(order);

        return PaymentCallbackResponse.builder()
                .orderId(order.getOrderId())
                .status(order.getStatus().name())
                .totalAmount(order.getTotalAmount())
                .invoicePdfUrl(invoice.getPdfUrl())
                .message("Đặt mua sách thành công!")
                .build();
    }

    /**
     * Lấy chi tiết đơn hàng theo ID.
     *
     * @param orderId mã đơn hàng
     * @return OrderDetailResponse chứa đầy đủ thông tin đơn hàng
     * @throws IllegalArgumentException nếu đơn hàng không tồn tại
     */
    @Transactional(readOnly = true)
    public OrderDetailResponse getOrderDetail(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy đơn hàng với ID: " + orderId));

        List<OrderDetailResponse.OrderItemDetail> itemDetails = order.getItems().stream()
                .map(item -> OrderDetailResponse.OrderItemDetail.builder()
                        .bookId(item.getBook().getBookId())
                        .bookTitle(item.getBook().getTitle())
                        .quantity(item.getQuantity())
                        .unitPrice(item.getUnitPrice())
                        .subtotal(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                        .build())
                .collect(Collectors.toList());

        OrderDetailResponse.PaymentDetail paymentDetail = null;
        if (order.getPayment() != null) {
            Payment p = order.getPayment();
            paymentDetail = OrderDetailResponse.PaymentDetail.builder()
                    .paymentId(p.getPaymentId())
                    .amount(p.getAmount())
                    .paymentDate(p.getPaymentDate())
                    .transactionCode(p.getTransactionCode())
                    .paymentMethod(p.getPaymentMethod().name())
                    .build();
        }

        OrderDetailResponse.InvoiceDetail invoiceDetail = null;
        if (order.getInvoice() != null) {
            Invoice inv = order.getInvoice();
            invoiceDetail = OrderDetailResponse.InvoiceDetail.builder()
                    .invoiceId(inv.getInvoiceId())
                    .issuedDate(inv.getIssuedDate())
                    .pdfUrl(inv.getPdfUrl())
                    .build();
        }

        return OrderDetailResponse.builder()
                .orderId(order.getOrderId())
                .customerName(order.getCustomer().getFullName())
                .createdAt(order.getCreatedAt())
                .totalAmount(order.getTotalAmount())
                .status(order.getStatus().name())
                .items(itemDetails)
                .payment(paymentDetail)
                .invoice(invoiceDetail)
                .build();
    }
}
