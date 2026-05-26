Dưới đây là toàn bộ tài liệu thiết kế hệ thống **Quản lý Bán Sách (Bookstore Order Management)** đã được chuẩn hóa cấu trúc và đóng gói gọn gàng dưới định dạng **Markdown (.md)**. Bạn có thể sao chép trực tiếp nội dung này để lưu vào các file tài liệu dự án (`README.md` hoặc `Architecture_Design.md`).

---

# Tài liệu Thiết kế Hệ thống Quản lý Bán Sách (Bookstore Order Management)

## 1. Nghiệp vụ Hệ thống (Business Specifications)

### 1.1. Kịch bản Nghiệp vụ (Business Scenario)

* **Khách hàng (Customer):** Có thể tìm kiếm/xem chi tiết sách, thêm vào giỏ hàng, tạo đơn hàng và thực hiện thanh toán.
* **Hệ thống:** Xử lý thanh toán qua cổng điện tử, trừ số lượng tồn kho, cập nhật số lượng sách đã bán (lượt mua), xuất hóa đơn mua hàng và gửi thông báo cho khách hàng.

### 1.2. Điều kiện tiên quyết (Pre-condition)

* Khách hàng đã đăng nhập tài khoản vào hệ thống thành công.
* Khách hàng đã chọn được Sách (Book) và số lượng muốn mua tương ứng.
* Hệ thống đã kiểm tra và xác nhận kho (Inventory) vẫn còn đủ số lượng sách đáp ứng yêu cầu.

### 1.3. Luồng xử lý chính (Main Flow)

* **Bước 1: Khởi tạo đơn hàng & Tạm giữ kho (Preparation & Soft-Lock)**
* Khách hàng nhấn nút "Thanh toán" (Checkout), gửi danh sách các cuốn sách và số lượng đã chọn lên hệ thống.
* Hệ thống (`OrderService`) tạo ra một đối tượng `Order` mới với trạng thái mặc định ban đầu là **`CREATED`**.
* Hệ thống tạo các đối tượng `OrderItem` tương ứng (dựa trên thông tin Book và số lượng), sau đó gán danh sách này vào `Order`.
* `OrderService` gọi sang `InventoryService` để thực hiện tạm giữ kho (Soft-lock) số lượng sách tương ứng, nhằm đảm bảo sách không bị người khác mua mất trong lúc khách hàng đang thao tác thanh toán.


* **Bước 2: Tính toán giá trị đơn hàng (Calculation)**
* `OrderService` yêu cầu đối tượng `Order` tự tính tổng tiền thanh toán qua hàm `calculateTotal()`.
* *Logic nội bộ:* `Order` duyệt qua toàn bộ danh sách `OrderItem`, lấy đơn giá của từng cuốn sách (`Book.price`) nhân với số lượng, cộng dồn lại để ra tổng tiền cuối cùng và lưu vào thuộc tính của `Order`.


* **Bước 3: Kích hoạt & Chờ xử lý thanh toán (Payment Integration)**
* `OrderService` cập nhật trạng thái đơn hàng sang **`PENDING_PAYMENT`**.
* `OrderService` gọi giao tiếp với cổng thanh toán bên ngoài thông qua interface `IPaymentGateway`, truyền vào tổng tiền và mã đơn hàng để lấy link thanh toán hoặc mã QR.
* Hệ thống tạm dừng luồng xử lý chính, chờ phản hồi bất đồng bộ (Webhook/Callback) từ phía đối tác (VNPay, Momo, Stripe...).
* Cổng thanh toán xử lý giao dịch thành công và trả về tín hiệu phản hồi kèm theo một mã giao dịch duy nhất (ví dụ: `"VNPAY_TRANS_888999"`).


* **Bước 4: Ghi nhận thanh toán thành công (Recording)**
* Sau khi nhận được Webhook báo thành công từ cổng thanh toán, `OrderService` chuyển đổi trạng thái đơn hàng sang **`PAID`**.
* `OrderService` khởi tạo một đối tượng `Payment` (chứng từ giao dịch nội bộ) và điền đầy đủ thông tin: Số tiền, Ngày giờ, Phương thức thanh toán, và Mã giao dịch đối tác vừa nhận được.
* Hệ thống thiết lập mối quan hệ 1-1 bằng cách gán đối tượng `Payment` này vào `Order`.


* **Bước 5: Cập nhật hệ thống & Bàn giao xử lý (Fulfillment & Invoicing)**
* `OrderService` cập nhật trạng thái đơn hàng sang **`PROCESSING`** (Đang xử lý nội bộ).
* *Trừ kho cứng (Hard-Deduct):* `OrderService` gọi `InventoryService` để chính thức trừ đi số lượng sách trong kho (chuyển từ trạng thái tạm giữ sang đã bán).
* *Cập nhật số lượng mua:* `OrderService` gọi `BookService` để tăng chỉ số "số lượng đã bán" (`sold_count`) của các đầu sách vừa mua, phục vụ cho bộ lọc sách Bán chạy.
* *Xuất hóa đơn:* `OrderService` gọi `InvoiceService` để trích xuất thông tin từ `Order` cùng `Payment`, tạo ra một thực thể `Invoice` (Hóa đơn điện tử định dạng PDF).
* *Thông báo hoàn tất:* Hệ thống kích hoạt dịch vụ thông báo, gửi Email hoặc thông báo In-app cho Khách hàng với nội dung: *"Đặt mua sách thành công!"*, đi kèm mã vận đơn và link tải `Invoice`.



---

## 2. Sơ đồ Kiến trúc & Thiết kế (UML Diagrams)

### 2.1. Biểu đồ Ca sử dụng (Use Case Diagram)

```plantuml
@startuml
left to right direction

actor Customer
actor "Payment Gateway" as PG

rectangle "Bookstore Order Management System" {

    usecase "Search Book" as UC1
    usecase "View Book Detail" as UC2
    usecase "Add To Cart" as UC3
    usecase "Checkout" as UC4

    usecase "Soft-lock Inventory" as UC5
    usecase "Calculate Total" as UC6
    usecase "Process Payment" as UC7
    usecase "Record Payment" as UC8
    usecase "Deduct Inventory" as UC9
    usecase "Update Sold Count" as UC10
    usecase "Generate Invoice" as UC11
    usecase "Send Notification" as UC12

    usecase "Send Payment Callback" as UC13
}

Customer --> UC1
Customer --> UC2
Customer --> UC3
Customer --> UC4

PG --> UC7
PG --> UC13

UC4 .> UC5 : <<include>>
UC4 .> UC6 : <<include>>
UC4 .> UC7 : <<include>>
UC4 .> UC8 : <<include>>
UC4 .> UC9 : <<include>>
UC4 .> UC10 : <<include>>
UC4 .> UC11 : <<include>>
UC4 .> UC12 : <<include>>

UC13 .> UC8 : <<include>>

@enduml

```

### 2.2. Biểu đồ Lớp (Class Diagram)

```plantuml
@startuml

skinparam classAttributeIconSize 0

'========================
' ENUMS
'========================

enum OrderStatus {
    CREATED
    PENDING_PAYMENT
    PAID
    PROCESSING
}

enum PaymentMethod {
    VNPAY
    MOMO
    STRIPE
}

'========================
' ENTITIES
'========================

class Customer {
    - customerId: Long
    - fullName: String
    - email: String
}

class Book {
    - bookId: Long
    - title: String
    - price: Decimal
    - stockQuantity: int
    - soldCount: int
}

class Order {
    - orderId: Long
    - createdAt: DateTime
    - totalAmount: Decimal
    - status: OrderStatus

    + calculateTotal()
}

class OrderItem {
    - quantity: int
    - unitPrice: Decimal
}

class Payment {
    - paymentId: Long
    - amount: Decimal
    - paymentDate: DateTime
    - transactionCode: String
    - paymentMethod: PaymentMethod
}

class Invoice {
    - invoiceId: Long
    - issuedDate: DateTime
    - pdfUrl: String
}

'========================
' SERVICES
'========================

class OrderService {
    + checkout()
    + recordPayment()
}

class InventoryService {
    + softLockInventory()
    + hardDeductInventory()
}

class BookService {
    + updateSoldCount()
}

class InvoiceService {
    + generateInvoice()
}

class NotificationService {
    + sendOrderSuccessNotification()
}

interface IPaymentGateway {
    + processPayment()
}

'========================
' RELATIONSHIPS
'========================

Customer "1" --> "0..*" Order

Order "1" *-- "1..*" OrderItem

OrderItem "*" --> "1" Book

Order "1" --> "1" Payment

Order "1" --> "1" Invoice

Order --> OrderStatus

Payment --> PaymentMethod

OrderService ..> Order
OrderService ..> InventoryService
OrderService ..> BookService
OrderService ..> InvoiceService
OrderService ..> NotificationService
OrderService ..> IPaymentGateway

@enduml

```

### 2.3. Biểu đồ Tuần tự (Sequence Diagram)

```plantuml
@startuml

actor Customer
participant "OrderService" as OS
participant "Order" as Order
participant "InventoryService" as IS
participant "IPaymentGateway" as PG
participant "Payment" as Payment
participant "BookService" as BS
participant "InvoiceService" as IVS
participant "NotificationService" as NS

== Step 1: Checkout & Soft-lock Inventory ==

Customer -> OS : checkout(bookList, quantities)

activate OS

OS -> Order : create Order
activate Order

Order --> OS : Order(status = CREATED)

deactivate Order

OS -> Order : create OrderItems

OS -> IS : softLockInventory(items)
activate IS

IS --> OS : inventory locked

deactivate IS

== Step 2: Calculate Total ==

OS -> Order : calculateTotal()
activate Order

Order --> OS : totalAmount

deactivate Order

== Step 3: Payment Integration ==

OS -> Order : updateStatus(PENDING_PAYMENT)

OS -> PG : processPayment(orderId, totalAmount)
activate PG

PG --> OS : paymentUrl / qrCode

deactivate PG

OS --> Customer : display payment URL

== Async Webhook Callback ==

PG -> OS : paymentSuccessCallback(transactionCode)

== Step 4: Record Payment ==

OS -> Order : updateStatus(PAID)

OS -> Payment : create Payment
activate Payment

Payment --> OS : payment created

deactivate Payment

OS -> Order : setPayment(payment)

== Step 5: Fulfillment & Invoicing ==

OS -> Order : updateStatus(PROCESSING)

OS -> IS : hardDeductInventory(items)
activate IS

IS --> OS : inventory deducted

deactivate IS

OS -> BS : updateSoldCount(items)
activate BS

BS --> OS : sold count updated

deactivate BS

OS -> IVS : generateInvoice(order, payment)
activate IVS

IVS --> OS : invoice generated

deactivate IVS

OS -> NS : sendOrderSuccessNotification()
activate NS

NS --> OS : notification sent

deactivate NS

OS --> Customer : order completed

deactivate OS

@enduml

```

### 2.4. Biểu đồ Gói (Package Diagram)

```plantuml
@startuml

skinparam packageStyle rectangle

package "customer" {
    class Customer
}

package "book" {
    class Book
    class BookService
}

package "order" {
    class Order
    class OrderItem
    class OrderService
    enum OrderStatus
}

package "payment" {
    class Payment
    interface IPaymentGateway
    enum PaymentMethod
}

package "inventory" {
    class InventoryService
}

package "invoice" {
    class Invoice
    class InvoiceService
}

package "notification" {
    class NotificationService
}

'========================
' PACKAGE DEPENDENCIES
'========================

order ..> customer
order ..> book
order ..> payment
order ..> inventory
order ..> invoice
order ..> notification

payment ..> order

inventory ..> book

invoice ..> order
invoice ..> payment

notification ..> order

@enduml

```