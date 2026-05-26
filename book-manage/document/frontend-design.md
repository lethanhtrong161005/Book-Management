# Frontend Design – Bookstore Order Management

## Tech Stack

| Mục | Lựa chọn | Lý do |
|-----|----------|-------|
| Framework | **React 18 + TypeScript** | Type-safe, ecosystem lớn |
| Build tool | **Vite** | Nhanh, zero-config |
| UI Library | **Ant Design (antd)** | Bộ component phong phú, dễ dùng, có sẵn Table/Form/Modal/Steps |
| HTTP Client | **Axios** | Interceptor tiện, dễ handle lỗi |
| State | **React Query (TanStack Query)** | Server state, caching, loading/error built-in |
| Routing | **React Router v6** | Standard routing |
| CSS | **Ant Design + CSS Modules** | Dùng antd theme, css module cho override nhỏ |

> **Lý do chọn Ant Design:** có sẵn `Steps`, `Table`, `Descriptions`, `Tag`, `Timeline` – map thẳng vào 5 bước luồng Order, không cần build từ đầu.

---

## Khởi tạo Project

```bash
npm create vite@latest bookstore-fe -- --template react-ts
cd bookstore-fe
npm install antd @ant-design/icons axios @tanstack/react-query react-router-dom
```

---

## Cấu trúc Thư mục

```
src/
├── api/                    # Axios instances + API functions
│   ├── axios.ts            # Base axios config (baseURL, interceptors)
│   ├── bookApi.ts          # Gọi /api/books
│   ├── orderApi.ts         # Gọi /api/orders
│   ├── customerApi.ts      # Gọi /api/customers
│   └── invoiceApi.ts       # Gọi /api/invoices
│
├── types/                  # TypeScript interfaces (mirror BE DTOs)
│   ├── book.ts
│   ├── order.ts
│   ├── payment.ts
│   └── invoice.ts
│
├── pages/                  # Màn hình chính (1 file = 1 route)
│   ├── BookListPage.tsx     # UC1 – Search + list sách
│   ├── BookDetailPage.tsx   # UC2 – Chi tiết sách
│   ├── CartPage.tsx         # UC3 – Giỏ hàng
│   ├── CheckoutPage.tsx     # UC4,5,6,7 – Checkout flow
│   ├── PaymentPage.tsx      # UC7 – Màn chờ thanh toán (hiển thị paymentUrl)
│   ├── OrderSuccessPage.tsx # UC8-12 – Kết quả sau callback
│   └── OrderDetailPage.tsx  # Xem lại đơn hàng
│
├── components/             # Shared components
│   ├── BookCard.tsx         # Card hiển thị 1 cuốn sách
│   ├── BookTable.tsx        # Table danh sách sách
│   ├── CartDrawer.tsx       # Sidebar giỏ hàng
│   ├── OrderSteps.tsx       # Ant Design <Steps> 5 bước luồng order
│   ├── OrderSummary.tsx     # Tổng kết đơn hàng
│   ├── InvoiceCard.tsx      # Hiển thị Invoice
│   └── AppHeader.tsx        # Header + Cart icon
│
├── hooks/                  # Custom hooks (dùng React Query)
│   ├── useBooks.ts          # useQuery books list/detail
│   ├── useCheckout.ts       # useMutation checkout
│   ├── usePaymentCallback.ts# useMutation payment callback
│   └── useOrder.ts          # useQuery order detail
│
├── store/                  # Local state (không cần Redux)
│   └── cartStore.ts         # Zustand (optional) hoặc Context API cho giỏ hàng
│
├── App.tsx                 # Routes setup
└── main.tsx                # Entry point + QueryClient + ConfigProvider (antd theme)
```

---

## Routing (React Router v6)

```tsx
// App.tsx
<Routes>
  <Route path="/"               element={<BookListPage />}    />
  <Route path="/books/:id"      element={<BookDetailPage />}  />
  <Route path="/cart"           element={<CartPage />}        />
  <Route path="/checkout"       element={<CheckoutPage />}    />
  <Route path="/payment/:orderId" element={<PaymentPage />}   />
  <Route path="/orders/:orderId"  element={<OrderDetailPage />} />
  <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
</Routes>
```

---

## Mapping Trang ↔ Requirement

| Trang | Route | API gọi | Requirement |
|-------|-------|---------|-------------|
| `BookListPage` | `/` | `GET /api/books?keyword=` | UC1 – Search Book |
| `BookDetailPage` | `/books/:id` | `GET /api/books/:id` | UC2 – View Book Detail |
| `CartPage` | `/cart` | _(local state)_ | UC3 – Add To Cart |
| `CheckoutPage` | `/checkout` | `POST /api/orders/checkout` | UC4,5,6,7 |
| `PaymentPage` | `/payment/:orderId` | `POST /api/orders/:id/payment-callback` | UC8,9,10,11,12 |
| `OrderDetailPage` | `/orders/:orderId` | `GET /api/orders/:id` | Xem lại đơn |
| `OrderSuccessPage` | `/order-success/:orderId` | `GET /api/invoices/:orderId` | UC11,12 |

---

## Types (mirror BE DTOs)

```ts
// types/book.ts
export interface Book {
  bookId: number;
  title: string;
  price: number;
  stockQuantity: number;
  soldCount: number;
}

// types/order.ts
export interface CheckoutRequest {
  customerId: number;
  items: { bookId: number; quantity: number }[];
}

export interface CheckoutResponse {
  orderId: number;
  status: string;
  totalAmount: number;
  paymentUrl: string;
}

export interface OrderDetail {
  orderId: number;
  customerName: string;
  createdAt: string;
  totalAmount: number;
  status: 'CREATED' | 'PENDING_PAYMENT' | 'PAID' | 'PROCESSING';
  items: OrderItemDetail[];
  payment?: PaymentDetail;
  invoice?: InvoiceDetail;
}
```

---

## API Layer (Axios)

```ts
// api/axios.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

// Global error interceptor
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || 'Lỗi không xác định';
    // Hiển thị Ant Design notification
    return Promise.reject(new Error(msg));
  }
);

export default api;
```

```ts
// api/orderApi.ts
export const checkout = (data: CheckoutRequest) =>
  api.post<CheckoutResponse>('/api/orders/checkout', data);

export const paymentCallback = (orderId: number, data: PaymentCallbackRequest) =>
  api.post<PaymentCallbackResponse>(`/api/orders/${orderId}/payment-callback`, data);

export const getOrderDetail = (orderId: number) =>
  api.get<OrderDetail>(`/api/orders/${orderId}`);
```

---

## Hooks (React Query)

```ts
// hooks/useBooks.ts
export const useBooks = (keyword?: string) =>
  useQuery({
    queryKey: ['books', keyword],
    queryFn: () => bookApi.searchBooks(keyword).then(r => r.data),
  });

// hooks/useCheckout.ts
export const useCheckout = () =>
  useMutation({
    mutationFn: (req: CheckoutRequest) => orderApi.checkout(req).then(r => r.data),
    onSuccess: (data) => {
      // Navigate to /payment/:orderId
    },
  });
```

---

## Ant Design Component Mapping

| Ant Design Component | Dùng ở đâu |
|---------------------|-----------|
| `<Table>` | `BookListPage` – danh sách sách có phân trang |
| `<Input.Search>` | `BookListPage` – tìm kiếm theo keyword |
| `<Card>` | `BookDetailPage`, `BookCard` |
| `<Steps>` | `CheckoutPage` – hiển thị 5 bước luồng Order |
| `<Form>` | `CheckoutPage` – nhập customerId |
| `<Drawer>` | `CartDrawer` – giỏ hàng slide-in |
| `<Tag>` | Hiển thị `OrderStatus` (PAID → xanh, PROCESSING → xanh đậm) |
| `<Descriptions>` | `OrderDetailPage` – chi tiết đơn hàng |
| `<Result>` | `OrderSuccessPage` – màn thành công có icon tick |
| `<Timeline>` | _(optional)_ Log các bước xử lý |
| `<Spin>` | Loading state khi gọi API |
| `<notification>` | Global error/success toast |

---

## Khởi chạy Frontend

```bash
cd bookstore-fe
npm run dev
# → http://localhost:5173
```

> Đảm bảo BE đang chạy tại `http://localhost:8080` trước khi test FE.
> Nếu gặp CORS, thêm vào `application.properties`:
> ```properties
> spring.web.cors.allowed-origins=http://localhost:5173
> ```
> Hoặc thêm `@CrossOrigin` vào từng Controller.
