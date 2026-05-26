# 📚 BookStore Frontend – Bookstore Order Management

Ứng dụng frontend cho hệ thống quản lý đơn hàng sách trực tuyến, xây dựng bằng **React 18 + TypeScript** với giao diện **Ant Design** premium dark theme.

## 🛠 Tech Stack

| Công nghệ | Mục đích |
|-----------|----------|
| **React 18 + TypeScript** | UI framework, type-safe |
| **Vite** | Build tool, hot reload nhanh |
| **Ant Design (antd)** | UI component library (Table, Steps, Form, Card, Drawer...) |
| **@ant-design/icons** | Bộ icon |
| **Axios** | HTTP client với interceptor xử lý lỗi |
| **TanStack React Query** | Server state, caching, loading/error built-in |
| **React Router v6** | Client-side routing |
| **React Context API** | Quản lý state giỏ hàng (localStorage persist) |

## 📂 Cấu trúc thư mục

```
src/
├── api/                    # Axios config + API functions
│   ├── axios.ts            # Base Axios instance (baseURL, error interceptor)
│   ├── bookApi.ts          # GET /api/books, GET /api/books/:id
│   ├── orderApi.ts         # POST checkout, POST payment-callback, GET order
│   ├── customerApi.ts      # GET /api/customers/:id
│   └── invoiceApi.ts       # GET /api/invoices/:orderId
│
├── types/                  # TypeScript interfaces (mirror BE DTOs)
│   ├── book.ts             # Book interface
│   ├── order.ts            # CheckoutRequest, CheckoutResponse, OrderDetail...
│   ├── payment.ts          # PaymentCallbackRequest/Response
│   └── invoice.ts          # Invoice interface
│
├── store/
│   └── cartStore.ts        # Context API + useReducer, localStorage persist
│
├── hooks/                  # React Query custom hooks
│   ├── useBooks.ts         # useBooks(keyword?), useBookDetail(id)
│   ├── useCheckout.ts      # useCheckout() mutation
│   ├── usePaymentCallback.ts # usePaymentCallback(orderId) mutation
│   └── useOrder.ts         # useOrderDetail(orderId), useInvoice(orderId)
│
├── components/             # Shared UI components
│   ├── AppHeader.tsx       # Header + Cart badge + Navigation
│   ├── BookCard.tsx        # Card hiển thị sách (grid view)
│   ├── BookTable.tsx       # Table danh sách sách (table view)
│   ├── CartDrawer.tsx      # Sidebar giỏ hàng slide-in
│   ├── OrderSteps.tsx      # Ant Design Steps 5 bước luồng order
│   ├── OrderSummary.tsx    # Tổng kết đơn hàng + bảng items
│   └── InvoiceCard.tsx     # Card hiển thị hóa đơn
│
├── pages/                  # Màn hình chính (1 file = 1 route)
│   ├── BookListPage.tsx    # Trang chủ: tìm kiếm + grid/table sách
│   ├── BookDetailPage.tsx  # Chi tiết sách + thêm giỏ hàng
│   ├── CartPage.tsx        # Giỏ hàng: sửa số lượng, xóa, checkout
│   ├── CheckoutPage.tsx    # Xác nhận đơn: nhập Customer ID, review
│   ├── PaymentPage.tsx     # Thanh toán: mock payment callback
│   ├── OrderSuccessPage.tsx# Kết quả thành công + hóa đơn
│   └── OrderDetailPage.tsx # Chi tiết đơn hàng đầy đủ
│
├── App.tsx                 # Routes setup + Layout
├── main.tsx                # Entry: QueryClient + BrowserRouter + antd theme
└── index.css               # Global styles + dark theme + animations
```

## 🚀 Cài đặt & Chạy

### Yêu cầu
- **Node.js** >= 18
- **npm** >= 9
- **Backend** đang chạy tại `http://localhost:8080`

### Cài đặt
```bash
cd book-manage-fe
npm install
```

### Chạy Development
```bash
npm run dev
# → http://localhost:5173
```

### Build Production
```bash
npm run build
```

## 🗺 Routing

| Route | Trang | Mô tả |
|-------|-------|--------|
| `/` | BookListPage | Tìm kiếm + hiển thị sách (grid/table) |
| `/books/:id` | BookDetailPage | Chi tiết sách, thêm giỏ hàng |
| `/cart` | CartPage | Xem & chỉnh sửa giỏ hàng |
| `/checkout` | CheckoutPage | Xác nhận đơn hàng, nhập Customer ID |
| `/payment/:orderId` | PaymentPage | Mô phỏng thanh toán |
| `/order-success/:orderId` | OrderSuccessPage | Kết quả đặt hàng thành công |
| `/orders/:orderId` | OrderDetailPage | Chi tiết đơn hàng đầy đủ |

## 🔌 API Endpoints (Backend)

| Method | Endpoint | Mô tả |
|--------|----------|--------|
| `GET` | `/api/books` | Lấy danh sách sách |
| `GET` | `/api/books?keyword=xxx` | Tìm sách theo từ khóa |
| `GET` | `/api/books/:id` | Chi tiết sách |
| `GET` | `/api/customers/:id` | Thông tin khách hàng |
| `POST` | `/api/orders/checkout` | Tạo đơn hàng + thanh toán |
| `POST` | `/api/orders/:id/payment-callback` | Callback thanh toán |
| `GET` | `/api/orders/:id` | Chi tiết đơn hàng |
| `GET` | `/api/invoices/:orderId` | Xem hóa đơn |

## 🔄 Luồng sử dụng (Happy Case)

1. **Trang chủ** → Tìm kiếm sách, xem grid hoặc table
2. **Chi tiết sách** → Xem thông tin, chọn số lượng, thêm giỏ hàng
3. **Giỏ hàng** → Xem danh sách, chỉnh số lượng, xóa, tiến hành checkout
4. **Checkout** → Nhập Customer ID (demo: 1), xem tóm tắt đơn → Đặt hàng
5. **Thanh toán** → Chọn phương thức (VNPAY/MOMO/ZALOPAY) → Xác nhận thanh toán
6. **Thành công** → Xem kết quả, hóa đơn, chi tiết đơn hàng

## ⚠️ Lưu ý

- Backend phải chạy tại `http://localhost:8080` trước khi test FE
- Nếu gặp lỗi CORS, thêm vào `application.properties`:
  ```properties
  spring.web.cors.allowed-origins=http://localhost:5173
  ```
  Hoặc thêm `@CrossOrigin` vào Controller
- Giỏ hàng được lưu vào **localStorage**, không mất khi refresh trang
