package com.bk.book_manage.customer;

import jakarta.persistence.*;
import lombok.*;

/**
 * Entity đại diện cho Khách hàng trong hệ thống.
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>Pre-condition PC-1: Khách hàng đã đăng nhập vào hệ thống</li>
 * </ul>
 *
 * @see com.bk.book_manage.order.Order
 */
@Entity
@Table(name = "customer")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Customer {

    /** Mã khách hàng, tự động sinh. */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long customerId;

    /** Tên đầy đủ của khách hàng. */
    @Column(nullable = false)
    private String fullName;

    /** Địa chỉ email, duy nhất trong hệ thống. */
    @Column(nullable = false, unique = true)
    private String email;
}
