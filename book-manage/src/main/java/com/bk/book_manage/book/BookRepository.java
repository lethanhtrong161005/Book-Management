package com.bk.book_manage.book;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository truy cập dữ liệu Book.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>UC1 – Search Book: {@link #findByTitleContainingIgnoreCase(String)}</li>
 *   <li>UC2 – View Book Detail: {@link JpaRepository#findById(Object)}</li>
 * </ul>
 */
@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    /**
     * Tìm sách theo tiêu đề (không phân biệt hoa thường).
     *
     * <p><b>Requirement Mapping:</b> UC1 – Search Book</p>
     *
     * @param keyword từ khóa tìm kiếm
     * @return danh sách sách phù hợp
     */
    List<Book> findByTitleContainingIgnoreCase(String keyword);
}
