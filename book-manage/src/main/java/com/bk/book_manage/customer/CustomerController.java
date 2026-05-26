package com.bk.book_manage.customer;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller cho nghiệp vụ Khách hàng.
 *
 * <p><b>Requirement Mapping:</b> Pre-condition PC-1 – xem thông tin khách hàng.</p>
 */
@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerRepository customerRepository;

    /**
     * Xem thông tin khách hàng theo ID.
     *
     * @param id mã khách hàng
     * @return 200 OK + thông tin Customer
     */
    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomer(@PathVariable Long id) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Không tìm thấy khách hàng với ID: " + id));
        return ResponseEntity.ok(customer);
    }
}
