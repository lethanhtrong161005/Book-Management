package com.bk.book_manage.invoice;

import com.bk.book_manage.order.Order;
import com.bk.book_manage.payment.Payment;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * Service xuất hóa đơn điện tử.
 *
 * <p>Trong bản template, tạo entity Invoice với pdfUrl mock.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-05 Step 5 / UC11 – Generate Invoice</li>
 * </ul>
 *
 * @see Invoice
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;

    /**
     * Tạo hóa đơn điện tử dựa trên thông tin đơn hàng và thanh toán.
     *
     * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC11 – Generate Invoice</p>
     *
     * @param order   đơn hàng đã thanh toán
     * @param payment chứng từ thanh toán
     * @return Invoice entity đã được lưu
     */
    @Transactional
    public Invoice generateInvoice(Order order, Payment payment) {
        Invoice invoice = Invoice.builder()
                .issuedDate(LocalDateTime.now())
                .pdfUrl("invoices/INV-" + order.getOrderId() + ".pdf")
                .build();
        invoice = invoiceRepository.save(invoice);

        log.info("[InvoiceService] Generated invoice #{} for Order #{} – PDF: {}",
                invoice.getInvoiceId(), order.getOrderId(), invoice.getPdfUrl());
        return invoice;
    }
}
