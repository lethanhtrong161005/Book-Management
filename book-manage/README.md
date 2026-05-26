# 📚 Bookstore Order Management System

Hệ thống **quản lý bán sách** – template demo Spring Boot mô phỏng luồng đặt mua sách từ Checkout đến Fulfillment.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.5.x |
| ORM | Spring Data JPA |
| Database | H2 (in-memory) |
| Build | Maven |

## Khởi chạy dự án

```bash
# Clone + chạy
./mvnw spring-boot:run
```

Server khởi động tại: **http://localhost:8080**

H2 Console: **http://localhost:8080/h2-console**
- JDBC URL: `jdbc:h2:mem:bookdb`
- Username: `sa` | Password: _(để trống)_

## Luồng xử lý chính (5 bước)

```
[Checkout] POST /api/orders/checkout
    ├─ Step 1 – Tạo Order (CREATED) + Soft-lock kho
    ├─ Step 2 – Tính tổng tiền (calculateTotal)
    └─ Step 3 – Kích hoạt thanh toán mock → PENDING_PAYMENT

[Payment Callback] POST /api/orders/{id}/payment-callback
    ├─ Step 4 – Ghi nhận Payment → PAID
    └─ Step 5 – Trừ kho · Cập nhật soldCount · Xuất Invoice · Gửi thông báo → PROCESSING
```

## API Endpoints

| Method | Path | Mô tả |
|--------|------|-------|
| `GET` | `/api/books` | Lấy danh sách sách (`?keyword=...` để tìm kiếm) |
| `GET` | `/api/books/{id}` | Xem chi tiết sách |
| `GET` | `/api/customers/{id}` | Xem thông tin khách hàng |
| `POST` | `/api/orders/checkout` | **Checkout** – tạo đơn, tính tiền, kích hoạt thanh toán |
| `POST` | `/api/orders/{orderId}/payment-callback` | **Webhook mock** – xác nhận thanh toán, fulfillment |
| `GET` | `/api/orders/{orderId}` | Xem chi tiết đơn hàng |
| `GET` | `/api/invoices/{orderId}` | Xem hóa đơn theo đơn hàng |

## Test với API Request File

Dùng **VS Code REST Client** hoặc **IntelliJ HTTP Client** để test:

```
api-request/api-request.http
```

### Chạy full happy case theo thứ tự:

**1. Tìm kiếm sách**
```http
GET http://localhost:8080/api/books
```

**2. Xem chi tiết sách**
```http
GET http://localhost:8080/api/books/1
```

**3. Checkout** (tạo đơn hàng)
```http
POST http://localhost:8080/api/orders/checkout
Content-Type: application/json

{
  "customerId": 1,
  "items": [
    { "bookId": 1, "quantity": 2 },
    { "bookId": 3, "quantity": 1 }
  ]
}
```
→ Response: `orderId`, `status=PENDING_PAYMENT`, `totalAmount=700000`, `paymentUrl`

**4. Payment Callback** (xác nhận thanh toán mock)
```http
POST http://localhost:8080/api/orders/1/payment-callback
Content-Type: application/json

{
  "transactionCode": "MOCK_TXN_1716700000000",
  "paymentMethod": "VNPAY"
}
```
→ Response: `status=PROCESSING`, `invoicePdfUrl`, `message=Đặt mua sách thành công!`

**5. Kiểm tra đơn hàng hoàn tất**
```http
GET http://localhost:8080/api/orders/1
GET http://localhost:8080/api/invoices/1
```

## Seed Data

Dữ liệu mẫu được load tự động từ `src/main/resources/data.sql`:

| ID | Customer |
|----|----------|
| 1 | Nguyen Van A |
| 2 | Tran Thi B |

| ID | Book | Price | Stock |
|----|------|-------|-------|
| 1 | Clean Code | 250,000đ | 50 |
| 2 | Design Patterns | 300,000đ | 30 |
| 3 | Spring Boot in Action | 200,000đ | 40 |
| 4 | Effective Java | 280,000đ | 25 |

## Cấu trúc Package

```
src/main/java/com/bk/book_manage/
├── customer/      Customer entity + repository + controller
├── book/          Book entity + service + controller
├── order/         Order, OrderItem, OrderService, OrderController, DTOs
├── payment/       Payment, IPaymentGateway, MockPaymentGateway
├── inventory/     InventoryService (soft-lock + hard-deduct)
├── invoice/       Invoice + InvoiceService + InvoiceController
├── notification/  NotificationService (log to console)
└── config/        GlobalExceptionHandler
```

## Mock Strategy

| Component | Mock |
|-----------|------|
| Payment Gateway | `MockPaymentGateway` – luôn trả `paymentUrl` thành công |
| Webhook | Manual `POST /payment-callback` |
| Email/Notification | Log ra console |
| Invoice PDF | String path `invoices/INV-{id}.pdf` |
