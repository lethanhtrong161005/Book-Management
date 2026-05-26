package com.bk.book_manage.book;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller cho nghiệp vụ Sách.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>UC1 – Search Book: GET /api/books?keyword=...</li>
 *   <li>UC2 – View Book Detail: GET /api/books/{id}</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    /**
     * Tìm kiếm sách theo từ khóa tiêu đề.
     *
     * <p><b>Requirement Mapping:</b> UC1 – Search Book</p>
     *
     * @param keyword từ khóa tìm kiếm (optional, null → trả tất cả)
     * @return 200 OK + danh sách sách phù hợp
     */
    @GetMapping
    public ResponseEntity<List<Book>> searchBooks(
            @RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(bookService.searchBooks(keyword));
    }

    /**
     * Xem chi tiết một cuốn sách.
     *
     * <p><b>Requirement Mapping:</b> UC2 – View Book Detail</p>
     *
     * @param id mã sách
     * @return 200 OK + thông tin chi tiết sách
     */
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookDetail(@PathVariable Long id) {
        return ResponseEntity.ok(bookService.getBookDetail(id));
    }
}
