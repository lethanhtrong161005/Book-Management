package com.bk.book_manage.book;

import com.bk.book_manage.order.OrderItem;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service xử lý nghiệp vụ liên quan đến Sách.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>UC1 – Search Book: {@link #searchBooks(String)}</li>
 *   <li>UC2 – View Book Detail: {@link #getBookDetail(Long)}</li>
 *   <li>REQ-05 Step 5 / UC10 – Update Sold Count: {@link #updateSoldCount(List)}</li>
 * </ul>
 *
 * @see BookRepository
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class BookService {

    private final BookRepository bookRepository;

    /**
     * Tìm kiếm sách theo từ khóa tiêu đề.
     *
     * <p><b>Requirement Mapping:</b> UC1 – Search Book</p>
     *
     * @param keyword từ khóa tìm kiếm (null hoặc rỗng → trả về tất cả)
     * @return danh sách sách phù hợp
     */
    public List<Book> searchBooks(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return bookRepository.findAll();
        }
        return bookRepository.findByTitleContainingIgnoreCase(keyword);
    }

    /**
     * Xem chi tiết một cuốn sách theo ID.
     *
     * <p><b>Requirement Mapping:</b> UC2 – View Book Detail</p>
     *
     * @param bookId mã sách
     * @return entity Book
     * @throws IllegalArgumentException nếu không tìm thấy sách
     */
    public Book getBookDetail(Long bookId) {
        return bookRepository.findById(bookId)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy sách với ID: " + bookId));
    }

    /**
     * Cập nhật số lượng đã bán (soldCount) cho các sách trong danh sách OrderItem.
     *
     * <p><b>Requirement Mapping:</b> REQ-05 Step 5 / UC10 – Update Sold Count</p>
     *
     * @param items danh sách OrderItem vừa được thanh toán thành công
     */
    @Transactional
    public void updateSoldCount(List<OrderItem> items) {
        for (OrderItem item : items) {
            Book book = item.getBook();
            book.setSoldCount(book.getSoldCount() + item.getQuantity());
            bookRepository.save(book);
            log.info("[BookService] Updated soldCount for '{}': now {}", book.getTitle(), book.getSoldCount());
        }
    }
}
