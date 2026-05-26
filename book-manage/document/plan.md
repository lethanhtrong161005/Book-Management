# Kế Hoạch Triển Khai – Hệ Thống Quản Lý Bán Sách
## Bookstore Order Management System

---

## 1. Tổng Quan Dự Án

| Mục | Nội dung |
|-----|----------|
| **Tên dự án** | Bookstore Order Management System |
| **Mục tiêu** | Demo template mô phỏng luồng đặt mua sách từ checkout đến hoàn tất |
| **Tech Stack** | Java 17 · Spring Boot 3.x · Spring Data JPA · H2 (in-memory DB) |
| **Mô hình** | REST API (không có frontend, không tích hợp bên thứ ba) |
| **Kiểm thử** | Swagger UI / Postman collection |

> **Lưu ý:** Đây là bản **template chạy demo**. Tất cả tích hợp bên thứ ba (VNPay, Momo, Stripe, Email) đều được **stub/mock** nội bộ để luồng vẫn chạy đúng mà không phụ thuộc external service.

---

## 2. Phạm Vi Requirement (Theo design.md)

### 2.1 Business Scenario
- Khách hàng tìm kiếm / xem chi tiết sách, thêm vào giỏ hàng, tạo đơn hàng và thực hiện thanh toán.
- Hệ thống xử lý thanh toán, trừ tồn kho, cập nhật lượt mua, xuất hóa đơn và gửi thông báo.

### 2.2 Pre-condition (Điều kiện tiên quyết)
- [PC-1] Khách hàng (`Customer`) đã đăng nhập (seed data sẵn trong H2).
- [PC-2] Khách hàng đã chọn `Book` và số lượng muốn mua.
- [PC-3] Hệ thống đã xác nhận kho (`Inventory/stockQuantity`) đủ hàng.

### 2.3 Main Flow – 5 Bước Chính

| Bước | Tên | Requirement ID |
|------|-----|----------------|
| 1 | Khởi tạo đơn hàng & Tạm giữ kho (Soft-lock) | REQ-01 |
| 2 | Tính toán giá trị đơn hàng | REQ-02 |
| 3 | Kích hoạt & Chờ xử lý thanh toán | REQ-03 |
| 4 | Ghi nhận thanh toán thành công | REQ-04 |
| 5 | Cập nhật hệ thống & Bàn giao xử lý (Fulfillment) | REQ-05 |

---

## 3. Kiến Trúc Package (Theo Package Diagram)

```
src/main/java/com/example/bookmanage/
├── customer/
│   ├── Customer.java               (Entity)
│   ├── CustomerRepository.java
│   └── CustomerController.java
├── book/
│   ├── Book.java                   (Entity)
│   ├── BookRepository.java
│   ├── BookService.java            (UC10 – updateSoldCount)
│   └── BookController.java
├── order/
│   ├── Order.java                  (Entity + calculateTotal)
│   ├── OrderItem.java              (Entity)
│   ├── OrderStatus.java            (Enum)
│   ├── OrderRepository.java
│   ├── OrderItemRepository.java
│   ├── OrderService.java           (UC4,5,6,7,8,9,10,11,12)
│   └── OrderController.java
├── payment/
│   ├── Payment.java                (Entity)
│   ├── PaymentMethod.java          (Enum)
│   ├── PaymentRepository.java
│   ├── IPaymentGateway.java        (Interface)
│   └── MockPaymentGateway.java     (Stub – không cần bên thứ ba)
├── inventory/
│   └── InventoryService.java       (UC5 softLock, UC9 hardDeduct)
├── invoice/
│   ├── Invoice.java                (Entity)
│   ├── InvoiceRepository.java
│   └── InvoiceService.java         (UC11 – generateInvoice)
├── notification/
│   └── NotificationService.java    (UC12 – sendOrderSuccessNotification)
└── BookManageApplication.java
```

---

## 4. Mô Tả Entities (Theo Class Diagram)

### 4.1 Customer
| Field | Type | Ghi chú |
|-------|------|---------|
| customerId | Long (PK) | Auto-generate |
| fullName | String | Tên đầy đủ |
| email | String | Unique |

### 4.2 Book
| Field | Type | Ghi chú |
|-------|------|---------|
| bookId | Long (PK) | Auto-generate |
| title | String | Tên sách |
| price | BigDecimal | Đơn giá |
| stockQuantity | int | Tồn kho hiện tại |
| soldCount | int | Số lượng đã bán (dùng lọc Best-seller) |

### 4.3 Order
| Field | Type | Ghi chú |
|-------|------|---------|
| orderId | Long (PK) | Auto-generate |
| createdAt | LocalDateTime | Thời điểm tạo |
| totalAmount | BigDecimal | Kết quả calculateTotal() |
| status | OrderStatus (Enum) | CREATED → PENDING_PAYMENT → PAID → PROCESSING |
| customer | Customer (FK) | Quan hệ N-1 |
| items | List\<OrderItem\> | Quan hệ 1-N (cascade) |
| payment | Payment | Quan hệ 1-1 |
| invoice | Invoice | Quan hệ 1-1 |

### 4.4 OrderItem
| Field | Type | Ghi chú |
|-------|------|---------|
| id | Long (PK) | Auto-generate |
| quantity | int | Số lượng mua |
| unitPrice | BigDecimal | Snapshot giá tại thời điểm mua |
| book | Book (FK) | Quan hệ N-1 |

### 4.5 Payment
| Field | Type | Ghi chú |
|-------|------|---------|
| paymentId | Long (PK) | Auto-generate |
| amount | BigDecimal | Số tiền |
| paymentDate | LocalDateTime | Thời gian giao dịch |
| transactionCode | String | Mã GD từ gateway (mock: "MOCK_TXN_\<timestamp\>") |
| paymentMethod | PaymentMethod (Enum) | VNPAY / MOMO / STRIPE |

### 4.6 Invoice
| Field | Type | Ghi chú |
|-------|------|---------|
| invoiceId | Long (PK) | Auto-generate |
| issuedDate | LocalDateTime | Ngày xuất hóa đơn |
| pdfUrl | String | Mock URL: "invoices/INV-\<orderId\>.pdf" |

---

## 5. Enums

### OrderStatus
```java
CREATED          // REQ-01: Đơn hàng vừa được tạo
PENDING_PAYMENT  // REQ-03: Đang chờ thanh toán
PAID             // REQ-04: Thanh toán thành công
PROCESSING       // REQ-05: Đang xử lý nội bộ (trừ kho, xuất invoice)
```

### PaymentMethod
```java
VNPAY
MOMO
STRIPE
```

---

## 6. Services & Use Case Mapping

### OrderService (Điều phối toàn bộ luồng checkout)

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `checkout(customerId, items)` | Step 1, 2, 3 | UC4, UC5, UC6, UC7 |
| `paymentSuccessCallback(orderId, transactionCode)` | Step 4, 5 | UC8, UC9, UC10, UC11, UC12 |

### InventoryService

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `softLockInventory(items)` | Step 1 – tạm giữ kho | UC5 |
| `hardDeductInventory(items)` | Step 5 – trừ kho cứng | UC9 |

### BookService

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `updateSoldCount(items)` | Step 5 – tăng soldCount | UC10 |
| `searchBooks(keyword)` | Pre-condition | UC1 |
| `getBookDetail(bookId)` | Pre-condition | UC2 |

### InvoiceService

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `generateInvoice(order, payment)` | Step 5 – xuất hóa đơn | UC11 |

### NotificationService

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `sendOrderSuccessNotification(order)` | Step 5 – thông báo | UC12 |

### IPaymentGateway (Interface) + MockPaymentGateway (Stub)

| Method | Requirement Step | Use Case |
|--------|-----------------|---------|
| `processPayment(orderId, totalAmount)` | Step 3 – kích hoạt TT | UC7 |

> **Template rule:** `MockPaymentGateway` trả về `paymentUrl = "https://mock-pay/\<orderId\>"` và luôn simulate thành công.

---

## 7. REST API Endpoints

### Customer
| Method | Path | Mô tả |
|--------|------|-------|
| GET | `/api/customers/{id}` | Xem thông tin khách hàng |

### Book (UC1, UC2)
| Method | Path | Mô tả | Req |
|--------|------|-------|-----|
| GET | `/api/books` | Tìm kiếm sách (param: keyword) | UC1 |
| GET | `/api/books/{id}` | Xem chi tiết sách | UC2 |

### Order (UC3, UC4)
| Method | Path | Mô tả | Req |
|--------|------|-------|-----|
| POST | `/api/orders/checkout` | Checkout – khởi tạo đơn, soft-lock, tính tiền, gọi payment | UC4 |
| POST | `/api/orders/{orderId}/payment-callback` | Nhận webhook mock – ghi nhận TT, trừ kho, invoice, notify | UC8,9,10,11,12 |
| GET | `/api/orders/{orderId}` | Xem chi tiết đơn hàng |  |

### Invoice
| Method | Path | Mô tả | Req |
|--------|------|-------|-----|
| GET | `/api/invoices/{orderId}` | Xem hóa đơn theo đơn hàng | UC11 |

---

## 8. Request / Response Samples

### POST `/api/orders/checkout`
```json
// Request
{
  "customerId": 1,
  "items": [
    { "bookId": 1, "quantity": 2 },
    { "bookId": 3, "quantity": 1 }
  ]
}

// Response
{
  "orderId": 10,
  "status": "PENDING_PAYMENT",
  "totalAmount": 350000,
  "paymentUrl": "https://mock-pay/10"
}
```

### POST `/api/orders/{orderId}/payment-callback`
```json
// Request
{
  "transactionCode": "MOCK_TXN_1716700000000",
  "paymentMethod": "VNPAY"
}

// Response
{
  "orderId": 10,
  "status": "PROCESSING",
  "invoicePdfUrl": "invoices/INV-10.pdf",
  "message": "Đặt mua sách thành công!"
}
```

---

## 9. JavaDoc Rules

> Mọi class, interface, enum và public method **BẮT BUỘC** phải có Javadoc theo chuẩn sau:

### 9.1 Quy tắc bắt buộc

```java
/**
 * [Mô tả ngắn về mục đích của class/method – 1 dòng]
 *
 * <p>[Mô tả chi tiết nếu cần – paragraph]</p>
 *
 * <p><b>Requirement Mapping:</b></p>
 * <ul>
 *   <li>REQ-0X – [Tên bước trong Main Flow]</li>
 *   <li>UC[N] – [Tên Use Case từ Use Case Diagram]</li>
 * </ul>
 *
 * @param  paramName  Mô tả tham số
 * @return            Mô tả giá trị trả về
 * @throws ExceptionType Điều kiện ném ngoại lệ
 * @see    RelatedClass#relatedMethod()
 */
```

### 9.2 Ví dụ mẫu

```java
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
 */
@Service
public class OrderService { ... }
```

```java
/**
 * Thực hiện luồng Checkout: tạo đơn hàng, tạm giữ kho, tính tổng tiền
 * và kích hoạt thanh toán qua IPaymentGateway (mock).
 *
 * <p><b>Requirement Mapping:</b> REQ-01 (Step 1), REQ-02 (Step 2), REQ-03 (Step 3)</p>
 * <p><b>Use Cases:</b> UC4 – Checkout, UC5 – Soft-lock Inventory,
 *    UC6 – Calculate Total, UC7 – Process Payment</p>
 *
 * @param  customerId  ID của khách hàng thực hiện mua
 * @param  items       Danh sách sách (bookId + quantity) muốn mua
 * @return             CheckoutResponse chứa orderId, status, paymentUrl
 * @throws IllegalArgumentException nếu kho không đủ hàng
 */
public CheckoutResponse checkout(Long customerId, List<CheckoutItemRequest> items) { ... }
```

### 9.3 Tag bắt buộc theo loại

| Loại | Tags bắt buộc |
|------|--------------|
| Entity class | `@see` (service sử dụng), Req mapping |
| Service class | Req mapping đầy đủ tất cả method |
| Service method | `@param`, `@return`, `@throws`, Req mapping |
| Interface | Mô tả contract, Req mapping |
| Enum | Mô tả ý nghĩa từng constant |
| Controller | `@param`, `@return`, HTTP status code |
| Repository | Mô tả query custom (nếu có) |

---

## 10. Cấu Hình Dự Án (application.properties)

```properties
# Database H2 in-memory
spring.datasource.url=jdbc:h2:mem:bookdb;DB_CLOSE_DELAY=-1
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# Server
server.port=8080

# Swagger
springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
```

---

## 11. Data Seeding (DataLoader)

Sử dụng `CommandLineRunner` hoặc `data.sql` để seed dữ liệu ban đầu:

```sql
-- Seed Customers
INSERT INTO customer (full_name, email) VALUES ('Nguyen Van A', 'vana@example.com');
INSERT INTO customer (full_name, email) VALUES ('Tran Thi B', 'thib@example.com');

-- Seed Books
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Clean Code', 250000, 50, 120);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Design Patterns', 300000, 30, 80);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Spring Boot in Action', 200000, 40, 60);
INSERT INTO book (title, price, stock_quantity, sold_count)
VALUES ('Effective Java', 280000, 25, 95);
```

---

## 12. Kế Hoạch Triển Khai (Implementation Steps)

### Phase 1 – Setup & Entities
- [ ] Khởi tạo project Spring Boot (pom.xml: web, jpa, h2, lombok, springdoc)
- [ ] Tạo tất cả Entity class với annotation JPA
- [ ] Tạo Enum `OrderStatus`, `PaymentMethod`
- [ ] Cấu hình `application.properties`
- [ ] Seed data (`data.sql` hoặc `DataLoader.java`)

### Phase 2 – Repositories
- [ ] `CustomerRepository extends JpaRepository<Customer, Long>`
- [ ] `BookRepository extends JpaRepository<Book, Long>` + custom `findByTitleContaining`
- [ ] `OrderRepository extends JpaRepository<Order, Long>`
- [ ] `OrderItemRepository extends JpaRepository<OrderItem, Long>`
- [ ] `PaymentRepository extends JpaRepository<Payment, Long>`
- [ ] `InvoiceRepository extends JpaRepository<Invoice, Long>`

### Phase 3 – Services
- [ ] `InventoryService` – `softLockInventory()` [REQ-01/UC5], `hardDeductInventory()` [REQ-05/UC9]
- [ ] `BookService` – `searchBooks()` [UC1], `getBookDetail()` [UC2], `updateSoldCount()` [REQ-05/UC10]
- [ ] `IPaymentGateway` interface + `MockPaymentGateway` implement [REQ-03/UC7]
- [ ] `InvoiceService` – `generateInvoice()` [REQ-05/UC11]
- [ ] `NotificationService` – `sendOrderSuccessNotification()` [REQ-05/UC12]
- [ ] `OrderService` – `checkout()` [REQ-01,02,03], `paymentSuccessCallback()` [REQ-04,05]

### Phase 4 – Controllers & DTOs
- [ ] DTOs: `CheckoutRequest`, `CheckoutResponse`, `PaymentCallbackRequest`, `OrderResponse`
- [ ] `BookController` – search, detail
- [ ] `OrderController` – checkout, callback, get order
- [ ] `InvoiceController` – get invoice
- [ ] `CustomerController` – get customer

### Phase 5 – Testing & Documentation
- [ ] Verify Swagger UI tại `/swagger-ui.html`
- [ ] Verify H2 Console tại `/h2-console`
- [ ] Test luồng đầy đủ qua Postman/Swagger:
  1. `GET /api/books` – tìm sách
  2. `POST /api/orders/checkout` – tạo đơn
  3. `POST /api/orders/{id}/payment-callback` – webhook mock
  4. `GET /api/invoices/{orderId}` – xem hóa đơn

---

## 13. Luồng Sequence – Mapping Code

```
Customer → POST /api/orders/checkout
   └─ OrderController.checkout()
       └─ OrderService.checkout()           [REQ-01: tạo Order, OrderItems, status=CREATED]
           ├─ InventoryService.softLockInventory()  [REQ-01/UC5]
           ├─ order.calculateTotal()        [REQ-02/UC6, logic trong Order.java]
           ├─ order.status = PENDING_PAYMENT [REQ-03]
           └─ MockPaymentGateway.processPayment()  [REQ-03/UC7] → trả paymentUrl

(Async/Mock) → POST /api/orders/{id}/payment-callback
   └─ OrderController.paymentCallback()
       └─ OrderService.paymentSuccessCallback()
           ├─ order.status = PAID           [REQ-04]
           ├─ Payment.create(...)           [REQ-04/UC8]
           ├─ order.status = PROCESSING     [REQ-05]
           ├─ InventoryService.hardDeductInventory() [REQ-05/UC9]
           ├─ BookService.updateSoldCount() [REQ-05/UC10]
           ├─ InvoiceService.generateInvoice()       [REQ-05/UC11]
           └─ NotificationService.sendOrderSuccessNotification() [REQ-05/UC12]
```

---

## 14. Mock Strategy (Không cần bên thứ ba)

| Component | Thực tế | Mock trong template |
|-----------|---------|---------------------|
| Payment Gateway | VNPay/Momo/Stripe API | `MockPaymentGateway` luôn trả success |
| Webhook/Callback | Async từ gateway | Manual POST `/payment-callback` |
| Email/Notification | SMTP / Firebase | `NotificationService` log ra console |
| Invoice PDF | File generation | `pdfUrl` là string mock path |
| Customer Auth | JWT / Session | customerId truyền trực tiếp trong request |

---

*Tài liệu này được viết theo yêu cầu từ `document/design.md` – hệ thống Quản lý Bán Sách (Bookstore Order Management).*
