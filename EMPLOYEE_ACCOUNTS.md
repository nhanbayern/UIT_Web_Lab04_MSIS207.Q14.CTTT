# 👥 Danh Sách Tài Khoản Nhân Viên

## 🏢 Hệ thống Multi-User Authentication

Dashboard hiện hỗ trợ nhiều tài khoản nhân viên với vai trò và quyền hạn khác nhau.

---

## 📋 Danh Sách Nhân Viên

### 1. 👨‍💼 CEO - Nguyễn Văn An

**Thông tin đăng nhập:**

- **Username:** `ceo`
- **Password:** `ceo123`

**Chi tiết:**

- **Vai trò:** CEO (Giám Đốc Điều Hành)
- **Phòng ban:** Ban Giám Đốc
- **Email:** ceo@company.com
- **Điện thoại:** 0901234567
- **Quyền hạn:** Toàn quyền (all)

**Mô tả:**
Có quyền truy cập tất cả các báo cáo và chức năng trong hệ thống.

---

### 2. 👩‍💼 Kế Toán Trưởng - Trần Thị Bình

**Thông tin đăng nhập:**

- **Username:** `ketoan`
- **Password:** `kt123`

**Chi tiết:**

- **Vai trò:** Kế Toán Trưởng
- **Phòng ban:** Phòng Kế Toán
- **Email:** ketoan@company.com
- **Điện thoại:** 0902345678
- **Quyền hạn:** finance, tax, revenue

**Mô tả:**
Chuyên về tài chính, thuế và thu nhập. Có quyền xem báo cáo thu nhập và báo cáo thuế.

---

### 3. 👨‍💻 Trưởng Phòng Kinh Doanh - Lê Văn Cường

**Thông tin đăng nhập:**

- **Username:** `kinhdoanh`
- **Password:** `kd123`

**Chi tiết:**

- **Vai trò:** Trưởng Phòng Kinh Doanh
- **Phòng ban:** Phòng Kinh Doanh
- **Email:** kinhdoanh@company.com
- **Điện thoại:** 0903456789
- **Quyền hạn:** business, revenue, customers

**Mô tả:**
Quản lý hoạt động kinh doanh, theo dõi doanh số và khách hàng.

---

### 4. 👩‍🏫 Trưởng Phòng Nhân Sự - Phạm Thị Dung

**Thông tin đăng nhập:**

- **Username:** `nhansu`
- **Password:** `ns123`

**Chi tiết:**

- **Vai trò:** Trưởng Phòng Nhân Sự
- **Phòng ban:** Phòng Nhân Sự
- **Email:** nhansu@company.com
- **Điện thoại:** 0904567890
- **Quyền hạn:** hr, employees

**Mô tả:**
Quản lý nhân sự, tuyển dụng và đào tạo nhân viên.

---

### 5. 🎨 Trưởng Phòng Marketing - Hoàng Văn Em

**Thông tin đăng nhập:**

- **Username:** `marketing`
- **Password:** `mk123`

**Chi tiết:**

- **Vai trò:** Trưởng Phòng Marketing
- **Phòng ban:** Phòng Marketing
- **Email:** marketing@company.com
- **Điện thoại:** 0905678901
- **Quyền hạn:** marketing, business

**Mô tả:**
Phụ trách chiến lược marketing, quảng bá thương hiệu và sản phẩm.

---

### 6. 💻 Trưởng Phòng IT - Đặng Văn Phúc

**Thông tin đăng nhập:**

- **Username:** `it`
- **Password:** `it123`

**Chi tiết:**

- **Vai trò:** Trưởng Phòng IT
- **Phòng ban:** Phòng Công Nghệ
- **Email:** it@company.com
- **Điện thoại:** 0906789012
- **Quyền hạn:** tech, system

**Mô tả:**
Quản lý hạ tầng công nghệ, bảo trì hệ thống và phát triển phần mềm.

---

### 7. ⚙️ Admin - Quản Trị Viên

**Thông tin đăng nhập:**

- **Username:** `admin`
- **Password:** `password`

**Chi tiết:**

- **Vai trò:** Admin
- **Phòng ban:** Hệ Thống
- **Email:** admin@company.com
- **Điện thoại:** 0907890123
- **Quyền hạn:** Toàn quyền (all)

**Mô tả:**
Tài khoản quản trị hệ thống, có toàn quyền truy cập.

---

## 🎯 Hướng Dẫn Đăng Nhập

### Cách 1: Đăng nhập thủ công

1. Nhập **username** và **password** vào form
2. Click nút "Đăng Nhập"

### Cách 2: Đăng nhập nhanh (Quick Login)

1. Scroll xuống phần "Danh Sách Nhân Viên"
2. Click vào **thẻ nhân viên** bất kỳ
3. Hệ thống tự động đăng nhập

---

## 🔐 Hệ Thống Phân Quyền

### Permission Levels:

| Permission  | Mô tả                      | Áp dụng cho           |
| ----------- | -------------------------- | --------------------- |
| `all`       | Toàn quyền truy cập tất cả | CEO, Admin            |
| `finance`   | Quản lý tài chính          | Kế toán               |
| `tax`       | Quản lý thuế               | Kế toán               |
| `revenue`   | Xem báo cáo doanh thu      | Kế toán, Kinh doanh   |
| `business`  | Xem báo cáo kinh doanh     | Kinh doanh, Marketing |
| `customers` | Quản lý khách hàng         | Kinh doanh            |
| `hr`        | Quản lý nhân sự            | Nhân sự               |
| `employees` | Quản lý nhân viên          | Nhân sự               |
| `marketing` | Quản lý marketing          | Marketing             |
| `tech`      | Quản lý công nghệ          | IT                    |
| `system`    | Quản lý hệ thống           | IT                    |

---

## 🎨 Giao Diện Login Mới

### Features:

✅ **Employee Cards**: Hiển thị danh sách nhân viên dạng card
✅ **Avatar Icons**: Mỗi vai trò có emoji riêng
✅ **Quick Login**: Click để đăng nhập nhanh
✅ **Visual Feedback**: Card highlight khi hover/select
✅ **Responsive Design**: Tự động điều chỉnh trên mobile
✅ **Error Messages**: Thông báo lỗi bằng tiếng Việt

### Card Information:

- 👤 Tên nhân viên
- 💼 Vai trò/chức vụ
- 🏢 Phòng ban
- 🔑 Username và password (để test)

---

## 🛠️ Technical Implementation

### 1. AuthContext Updates

```javascript
// Danh sách nhân viên được lưu trong AuthContext
const employees = [
  {
    username: "ceo",
    password: "ceo123",
    name: "Nguyễn Văn An",
    role: "CEO",
    department: "Ban Giám Đốc",
    email: "ceo@company.com",
    phone: "0901234567",
    avatar: "👨‍💼",
    permissions: ["all"],
  },
  // ... more employees
];
```

### 2. Login Function

```javascript
const login = (username, password) => {
  const employee = employees.find(
    (emp) => emp.username === username && emp.password === password
  );

  if (employee) {
    const { password: _, ...userData } = employee;
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return { success: true, user: userData };
  }

  return { success: false, message: "Tên đăng nhập hoặc mật khẩu không đúng" };
};
```

### 3. Permission Check

```javascript
const hasPermission = (permission) => {
  if (!user) return false;
  return (
    user.permissions.includes("all") || user.permissions.includes(permission)
  );
};

// Usage:
if (hasPermission("finance")) {
  // Show finance reports
}
```

---

## 📱 Responsive Design

### Desktop (>1024px):

- Employee cards: 3-4 columns
- Full information displayed

### Tablet (768-1024px):

- Employee cards: 2-3 columns
- Optimized spacing

### Mobile (<768px):

- Employee cards: 1-2 columns
- Stacked layout

---

## 🎓 Demo Scenarios

### Scenario 1: CEO Login

```
Username: ceo
Password: ceo123
→ Access: Tất cả báo cáo (Business, Revenue, Tax)
```

### Scenario 2: Kế Toán Login

```
Username: ketoan
Password: kt123
→ Access: Revenue Report, Tax Report (có permission finance, tax, revenue)
```

### Scenario 3: Kinh Doanh Login

```
Username: kinhdoanh
Password: kd123
→ Access: Business Report, Revenue Report (có permission business, revenue, customers)
```

---

## 🔄 Session Management

### Persistence:

- User data lưu trong **localStorage**
- Tự động restore session khi refresh page
- Logout xóa data khỏi localStorage

### Security Note:

⚠️ Đây là demo application - không dùng cho production!

- Passwords không được hash
- Credentials hiển thị công khai
- Không có API backend thực
- Không có rate limiting
- Không có 2FA

---

## 🎯 Testing Checklist

- [ ] Test login với mỗi tài khoản
- [ ] Verify thông tin user hiển thị đúng
- [ ] Check permissions cho từng role
- [ ] Test quick login functionality
- [ ] Test logout và re-login
- [ ] Test session persistence (refresh page)
- [ ] Test responsive trên mobile
- [ ] Test error messages
- [ ] Verify dashboard sidebar shows full info
- [ ] Check avatar display cho mỗi user

---

## 📊 User Display in Dashboard

Khi đã login, thông tin user hiển thị trong sidebar:

```
┌─────────────────────┐
│  👨‍💼              │  ← Avatar
│  Nguyễn Văn An     │  ← Tên
│  CEO               │  ← Vai trò
│  Ban Giám Đốc      │  ← Phòng ban
└─────────────────────┘
```

---

## 🚀 Next Steps

### Potential Enhancements:

1. **Role-based UI**: Ẩn/hiện menu items theo permissions
2. **Activity Log**: Track user actions
3. **Profile Page**: Edit user information
4. **Team View**: See all logged-in users
5. **Real Auth**: Integrate with backend API
6. **Password Change**: Allow users to change password
7. **2FA**: Two-factor authentication
8. **Audit Trail**: Log all access and changes

---

**💡 Tip:** Click vào employee card để đăng nhập nhanh và test các tài khoản khác nhau!
