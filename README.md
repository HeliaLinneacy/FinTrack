# 🍿 Website Bán Đồ Ăn Vặt - Snack Shop

Website thương mại điện tử hoàn chỉnh để bán đồ ăn vặt, xây dựng với React, TypeScript, Tailwind CSS và Supabase.

## 📋 Tổng quan dự án

### Mục tiêu
Xây dựng ứng dụng web hoàn chỉnh phục vụ nghiệp vụ bán đồ ăn vặt trực tuyến với cơ sở dữ liệu, giao diện người dùng, chức năng xử lý và triển khai chạy thực tế.

### Công nghệ sử dụng
- **Frontend**: React 18.3.1, TypeScript, Tailwind CSS v4
- **UI Components**: Radix UI, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Authentication, Storage)
- **Server**: Hono (Edge Functions)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: Wouter
- **State Management**: React Context API

## 🎯 Các chức năng chính

### 1. Quản lý thực thể dữ liệu (5+ thực thể)
- ✅ **Users** (Người dùng): Quản lý tài khoản, phân quyền
- ✅ **Products** (Sản phẩm): Thông tin sản phẩm, giá, hình ảnh
- ✅ **Categories** (Danh mục): Phân loại sản phẩm
- ✅ **Orders** (Đơn hàng): Quản lý đơn hàng, trạng thái
- ✅ **Reviews** (Đánh giá): Đánh giá và nhận xét sản phẩm
- ✅ **Cart** (Giỏ hàng): Lưu trữ sản phẩm tạm thời

### 2. Vai trò người dùng

#### 👤 Khách (Guest)
- Xem danh sách sản phẩm
- Tìm kiếm và lọc sản phẩm
- Xem chi tiết sản phẩm và đánh giá
- Đăng ký tài khoản mới
- Đăng nhập

#### 👥 Người dùng đã đăng nhập
- Thêm sản phẩm vào giỏ hàng
- Đặt hàng và thanh toán
- Xem lịch sử đơn hàng
- Đánh giá sản phẩm
- Cập nhật thông tin cá nhân

#### 👨‍💼 Quản trị viên (Admin)
- Quản lý sản phẩm (CRUD)
- Quản lý danh mục (CRUD)
- Quản lý đơn hàng (xem, duyệt, hủy)
- Xem thống kê và báo cáo
- Quản lý người dùng

### 3. Chức năng CRUD

#### ✅ Sản phẩm (Products)
- **Create**: Thêm sản phẩm mới (Admin)
- **Read**: Xem danh sách và chi tiết sản phẩm (All users)
- **Update**: Chỉnh sửa thông tin sản phẩm (Admin)
- **Delete**: Xóa sản phẩm (Admin)
- **Tìm kiếm**: Tìm theo tên, mô tả
- **Lọc**: Theo danh mục
- **Sắp xếp**: Theo giá, tên, ngày tạo

#### ✅ Đơn hàng (Orders)
- **Create**: Tạo đơn hàng mới (User)
- **Read**: Xem danh sách đơn hàng (User: của mình, Admin: tất cả)
- **Update**: Cập nhật trạng thái đơn hàng (Admin)
- **Lọc**: Theo trạng thái (pending/approved/rejected)

#### ✅ Danh mục (Categories)
- **Create**: Thêm danh mục mới (Admin)
- **Read**: Xem danh sách danh mục (All users)

### 4. Nghiệp vụ đặc thù

#### 🛒 Luồng đặt hàng
1. **Khách hàng**: Thêm sản phẩm vào giỏ → Checkout → Điền thông tin giao hàng → Đặt hàng
2. **Hệ thống**: Tạo đơn hàng với trạng thái "pending"
3. **Admin**: Xem đơn hàng → Duyệt ("approved") hoặc Hủy ("rejected")
4. **Khách hàng**: Nhận thông báo trạng thái đơn hàng

#### ⭐ Luồng đánh giá sản phẩm
1. **Khách hàng đã đăng nhập**: Vào chi tiết sản phẩm → Viết đánh giá → Chọn số sao (1-5) → Gửi
2. **Hệ thống**: Lưu đánh giá kèm thông tin người dùng
3. **Hiển thị**: Tất cả người dùng có thể xem đánh giá

### 5. Thống kê & Báo cáo (Admin)

#### 📊 Biểu đồ cột - Doanh thu theo tháng
- Hiển thị doanh thu của 6 tháng gần nhất
- Trục X: Tháng
- Trục Y: Doanh thu (VNĐ)

#### 📈 Biểu đồ tròn - Trạng thái đơn hàng
- Phân bổ đơn hàng theo trạng thái:
  - Chờ xử lý (Pending)
  - Đã duyệt (Approved)
  - Đã hủy (Rejected)

#### 📋 Thống kê tổng quan
- Tổng số sản phẩm
- Tổng số đơn hàng
- Tổng số đánh giá
- Tổng doanh thu

### 6. Xác thực & Phân quyền

#### 🔐 Xác thực
- **Đăng ký**: Email + Password + Tên
- **Đăng nhập**: Email + Password
- **Đăng xuất**: Xóa session
- **Session management**: Tự động kiểm tra session khi load trang

#### 🛡️ Phân quyền
- **Public routes**: Trang chủ, Sản phẩm, Chi tiết sản phẩm
- **Protected routes**: Giỏ hàng, Checkout, Đơn hàng (yêu cầu đăng nhập)
- **Admin routes**: Dashboard, Quản lý sản phẩm, Quản lý đơn hàng (yêu cầu role admin)

## 🗂️ Cấu trúc dự án

```
/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   ├── ProductManagement.tsx
│   │   │   │   ├── CategoryManagement.tsx
│   │   │   │   └── OrderManagement.tsx
│   │   │   ├── ui/          # Shadcn UI components
│   │   │   └── Header.tsx
│   │   ├── pages/
│   │   │   ├── HomePage.tsx
│   │   │   ├── ProductsPage.tsx
│   │   │   ├── ProductDetailPage.tsx
│   │   │   ├── CartPage.tsx
│   │   │   ├── CheckoutPage.tsx
│   │   │   ├── OrdersPage.tsx
│   │   │   ├── AuthPage.tsx
│   │   │   └── AdminDashboard.tsx
│   │   └── App.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   └── CartContext.tsx
│   ├── lib/
│   │   └── supabase.ts       # API client
│   └── styles/
│       ├── index.css
│       ├── tailwind.css
│       └── theme.css
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx      # Backend server
│           └── kv_store.tsx   # Database utilities
└── package.json
```

## 🚀 Cài đặt và Chạy

### Tài khoản Demo
Website đã có sẵn dữ liệu mẫu và tài khoản demo:

**Admin:**
- Email: `admin@snackshop.com`
- Password: `admin123`

**User:**
- Email: `user@snackshop.com`
- Password: `user123`

### Dữ liệu mẫu
- 8 sản phẩm mẫu với hình ảnh và thông tin đầy đủ
- 5 danh mục: Bánh kẹo, Snack, Đồ uống, Hạt dinh dưỡng, Kẹo dẻo

## 📱 Tính năng UI/UX

- ✅ **Responsive Design**: Tương thích với mobile, tablet, desktop
- ✅ **Loading States**: Skeleton screens khi đang tải dữ liệu
- ✅ **Error Handling**: Thông báo lỗi rõ ràng
- ✅ **Toast Notifications**: Thông báo các hành động thành công/thất bại
- ✅ **Empty States**: Hiển thị thông báo khi không có dữ liệu
- ✅ **Form Validation**: Kiểm tra dữ liệu đầu vào
- ✅ **Confirmation Dialogs**: Xác nhận trước khi xóa

## 🔄 Quy trình nghiệp vụ đầu-cuối

### Quy trình mua hàng hoàn chỉnh:

1. **Khách truy cập trang web** → Xem sản phẩm
2. **Tìm kiếm/Lọc sản phẩm** → Tìm sản phẩm mong muốn
3. **Xem chi tiết sản phẩm** → Đọc mô tả, xem đánh giá
4. **Thêm vào giỏ hàng** → Chọn số lượng
5. **Đăng nhập/Đăng ký** (nếu chưa) → Tạo tài khoản
6. **Vào giỏ hàng** → Kiểm tra sản phẩm
7. **Checkout** → Điền thông tin giao hàng
8. **Đặt hàng** → Xác nhận đơn hàng
9. **Admin duyệt đơn** → Cập nhật trạng thái
10. **Khách hàng nhận hàng** → Đánh giá sản phẩm

## 🎨 Design System

- **Colors**: Gradient từ Orange (#f97316) đến Pink (#ec4899)
- **Typography**: System fonts với Tailwind typography
- **Components**: Sử dụng Radix UI và shadcn/ui
- **Icons**: Lucide React
- **Layout**: Container-based responsive layout

## 📊 Database Schema

### Key-Value Store Structure:
```
product:{id}     → Product object
category:{id}    → Category object
order:{id}       → Order object
review:{id}      → Review object
```

### Relationships:
- Products → Categories (many-to-one)
- Orders → Users (many-to-one)
- Orders → Products (many-to-many via items array)
- Reviews → Products (many-to-one)
- Reviews → Users (many-to-one)

## 🔒 Bảo mật

- ✅ Authentication với Supabase Auth
- ✅ Row Level Security (via middleware)
- ✅ Role-based Access Control
- ✅ Protected API routes
- ✅ Input validation & sanitization
- ✅ CORS configuration
- ✅ Secure password hashing (Supabase)

## 📈 Khả năng mở rộng

### Tính năng có thể thêm:
- 💳 Thanh toán online (VNPay, Momo)
- 📧 Email notifications
- 🔔 Real-time notifications
- 📦 Tracking đơn hàng
- 🎁 Mã giảm giá/Voucher
- 👤 Quản lý profile user
- 📸 Upload ảnh sản phẩm
- 📱 PWA support
- 🌐 Multi-language support
- 💬 Chat support

## 👥 Đóng góp

Website này được xây dựng như một dự án demo hoàn chỉnh cho mục đích học tập và phát triển kỹ năng.

## 📝 License

MIT License - Free to use for educational purposes.

---

**Lưu ý**: Đây là project demo. Không sử dụng cho mục đích thương mại hoặc lưu trữ dữ liệu nhạy cảm thực tế.
