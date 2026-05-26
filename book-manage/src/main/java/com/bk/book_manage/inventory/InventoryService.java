package com.bk.book_manage.inventory;

import com.bk.book_manage.book.Book;
import com.bk.book_manage.book.BookRepository;
import com.bk.book_manage.order.OrderItem;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service quản lý tồn kho sách.
 *
 * <p>Cung cấp hai nghiệp vụ chính: tạm giữ kho (soft-lock) khi checkout
 * và trừ kho cứng (hard-deduct) sau khi thanh toán thành công.</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-01 Step 1 / UC5 – Soft-lock Inventory: {@link #softLockInventory(List)}</li>
 *   <li>REQ-05 Step 5 / UC9 – Deduct Inventory: {@link #hardDeductInventory(List)}</li>
 * </ul>
 *
 * @see com.bk.book_manage.order.OrderService
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class InventoryService {

    private final BookRepository bookRepository;

    /**
     * Tạm giữ kho (soft-lock) – kiểm tra và trừ tạm stockQuantity
     * để đảm bảo sách không bị người khác mua mất trong lúc thanh toán.
     *
     * <p><b>Requirement Mapping:</b> REQ-01 Step 1 / UC5 – Soft-lock Inventory</p>
     *
     * @param items danh sách OrderItem cần tạm giữ
     * @throws IllegalArgumentException nếu kho không đủ số lượng yêu cầu
     */
    @Transactional
    public void softLockInventory(List<OrderItem> items) {
        for (OrderItem item : items) {
            Book book = item.getBook();
            if (book.getStockQuantity() < item.getQuantity()) {
                throw new IllegalArgumentException(
                        "Kho không đủ hàng cho sách: " + book.getTitle()
                                + " (còn: " + book.getStockQuantity()
                                + ", yêu cầu: " + item.getQuantity() + ")");
            }
            book.setStockQuantity(book.getStockQuantity() - item.getQuantity());
            bookRepository.save(book);
            log.info("[InventoryService] Soft-locked {} units of '{}'. Remaining stock: {}",
                    item.getQuantity(), book.getTitle(), book.getStockQuantity());
        }
    }

    /**
     * Trừ kho cứng (hard-deduct) – xác nhận chính thức trừ kho
     * sau khi thanh toán thành công.
     *
     * <p>Trong bản template, soft-lock đã trừ stockQuantity trước,
     * nên hard-deduct chỉ log xác nhận.</p>
     *
     * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC9 – Deduct Inventory</p>
     *
     * @param items danh sách OrderItem cần xác nhận trừ kho
     */
    @Transactional
    public void hardDeductInventory(List<OrderItem> items) {
        for (OrderItem item : items) {
            Book book = item.getBook();
            log.info("[InventoryService] Hard-deducted {} units of '{}'. Confirmed stock: {}",
                    item.getQuantity(), book.getTitle(), book.getStockQuantity());
        }
    }
}
