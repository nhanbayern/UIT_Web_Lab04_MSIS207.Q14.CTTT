# Dashboard với Protected Routes - Lab 4

## 📊 Tổng quan Dashboard

Dashboard quản lý kinh doanh với 3 báo cáo chính:

- **Báo cáo Kinh doanh** - Phân tích hiệu suất kinh doanh
- **Báo cáo Thu nhập** - Theo dõi nguồn thu và dự báo
- **Báo cáo Thuế** - Quản lý thuế và nghĩa vụ thuế

## 🔐 Protected Routes Implementation

Dashboard sử dụng **Protected Routes** pattern từ Section 5.4 của Lab 4:

```jsx
// Router configuration
{
  element: <ProtectedRoute />,
  children: [
    {
      path: "dashboard",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <DashboardOverview /> },
        { path: "business", element: <BusinessReport /> },
        { path: "revenue", element: <RevenueReport /> },
        { path: "tax", element: <TaxReport /> }
      ]
    }
  ]
}
```

### Authentication Flow:

1. User cố truy cập `/dashboard` mà chưa login → Redirect to `/login`
2. User login với credentials (admin/password)
3. AuthContext lưu user state
4. ProtectedRoute check `isAuthenticated`
5. Nếu authenticated → Render Dashboard
6. Nếu không → Navigate to login

## 🏗️ Cấu trúc Dashboard

### 1. Dashboard Layout (`DashboardLayout.jsx`)

- **Sidebar Navigation**
  - Collapsible sidebar
  - Menu items với icons
  - User info display
  - Logout button
- **Main Content Area**
  - Outlet for child routes
  - Responsive layout

### 2. Dashboard Overview (`DashboardOverview.jsx`)

**Features:**

- 📊 Stats Cards: Doanh thu, Chi phí, Lợi nhuận, Thuế
- 👥 Quick Stats: Khách hàng, Đơn hàng, Sản phẩm, Nhân viên
- 📋 Recent Activity: Hoạt động gần đây
- ⚡ Quick Actions: Shortcuts to reports

**Data Generation:**

```javascript
useEffect(() => {
  const generateStats = () => {
    const totalRevenue = Math.floor(Math.random() * 1000000) + 500000;
    // ... generate other stats
  };
  generateStats();
  const interval = setInterval(generateStats, 30000); // Update every 30s
  return () => clearInterval(interval);
}, []);
```

### 3. Báo cáo Kinh doanh (`BusinessReport.jsx`)

**Sections:**

#### A. Summary Cards

- Tổng Doanh thu (với trend)
- Tổng Chi phí
- Lợi nhuận Ròng
- Tỷ suất Lợi nhuận

#### B. Monthly Performance Chart

- Bar chart 12 tháng
- So sánh Doanh thu vs Chi phí
- Interactive tooltips

```jsx
const revenueHeight = (data.revenue / maxValue) * 100;
<div className="bar" style={{ height: `${revenueHeight}%` }}></div>;
```

#### C. Top Products Table

- Top 5 sản phẩm bán chạy
- Số lượng bán
- Doanh thu
- Growth percentage badges

#### D. Category Distribution

- Pie chart (CSS conic-gradient)
- 5 danh mục chính
- Percentage breakdown

#### E. Monthly Detail Table

- Chi tiết từng tháng
- Doanh thu, Chi phí, Lợi nhuận
- Số đơn hàng và khách hàng

**Controls:**

- Period selector (Tháng/Quý/Năm)
- Year selector
- Real-time data updates

### 4. Báo cáo Thu nhập (`RevenueReport.jsx`)

**Sections:**

#### A. Comparison Cards

- Thu nhập Tháng này
- Thu nhập Tháng trước
- Thu nhập Năm nay
- Growth percentages

#### B. Revenue Streams

4 nguồn thu chính:

1. **Bán hàng trực tuyến** (45%) - ↗ 18.5%
2. **Bán hàng tại cửa hàng** (35%) - ↗ 12.3%
3. **Dịch vụ** (12%) - ↘ 5.2%
4. **Đối tác/Affiliate** (8%) - ↗ 25.7%

```jsx
<div className="stream-bar">
  <div
    className="stream-fill"
    style={{
      width: `${stream.percentage}%`,
      backgroundColor: stream.color,
    }}
  ></div>
</div>
```

#### C. Daily Revenue Chart

- Line chart 30 ngày gần nhất
- Hover tooltips
- Grid lines with labels

#### D. Revenue Table

- Top 10 ngày gần nhất
- So sánh với trung bình
- Color-coded performance

#### E. Forecast Section

- Dự báo 4 kỳ tiếp theo
- Confidence level indicator
- Progress bars

#### F. Key Insights

- Success insights (green)
- Warning insights (yellow)
- Info insights (blue)

**View Modes:**

- Daily
- Weekly
- Monthly

### 5. Báo cáo Thuế (`TaxReport.jsx`)

**Sections:**

#### A. Tax Summary

- Tổng Doanh thu
- Chi phí Khấu trừ
- Thu nhập Chịu thuế
- Tổng Thuế Phải nộp
- Progress bar (75% paid)

#### B. Tax Breakdown

4 loại thuế:

1. **CIT** (20%) - Thu nhập doanh nghiệp
2. **VAT** (10%) - Giá trị gia tăng
3. **Property Tax** - Tài sản
4. **Environment Tax** - Môi trường

Status badges:

- ✓ Đã thanh toán (green)
- ⚠ Chưa thanh toán (yellow)
- 🔄 Thanh toán một phần (blue)

#### C. Payment Schedule

Table với 4 quý:

- Kỳ thanh toán
- Hạn nộp
- Số tiền
- Trạng thái
- Ngày thanh toán thực tế

#### D. Deductible Expenses

Chi phí được khấu trừ:

- Chi phí Nhân viên: 420M
- Chi phí Vận hành: 180M
- Khấu hao Tài sản: 80M
- Chi phí Marketing: 40M

#### E. Tax Calculator (Toggle Mode)

```jsx
const [calculatorMode, setCalculatorMode] = useState(false);
```

Features:

- Chọn loại: Cá nhân / Doanh nghiệp
- Nhập thu nhập
- Nhập chi phí khấu trừ
- Tự động tính thuế
- Progressive tax rates cho cá nhân
- 20% flat rate cho doanh nghiệp

#### F. Tax Tips

- Info cards: Hạn nộp thuế
- Warning cards: Chứng từ cần bổ sung
- Success cards: Ưu đãi thuế

#### G. Action Buttons

- 💳 Thanh toán Thuế
- 📄 Tải Báo cáo PDF
- 📧 Gửi Email

## 💾 Data Management

### Fake Data Generation

**Business Report:**

```javascript
const monthlyData = months.map((month, index) => ({
  month,
  revenue: Math.floor(Math.random() * 200000000) + 50000000,
  expense: Math.floor(Math.random() * 100000000) + 30000000,
  profit: revenue - expense,
  orders: Math.floor(Math.random() * 500) + 100,
}));
```

**Revenue Report:**

```javascript
const daily = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  revenue: Math.floor(Math.random() * 50000000) + 10000000,
  transactions: Math.floor(Math.random() * 200) + 50,
}));
```

**Tax Report:**

```javascript
const corporateTax = taxableIncome * 0.2; // Vietnam CIT
const vat = grossRevenue * 0.1; // Vietnam VAT
```

### Real-time Updates

```javascript
useEffect(() => {
  generateStats();
  const interval = setInterval(generateStats, 30000); // 30 seconds
  return () => clearInterval(interval);
}, []);
```

## 🎨 Styling Features

### Responsive Design

```css
@media (max-width: 1024px) {
  .dashboard-sidebar {
    width: 80px; /* Collapsed */
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr; /* Stack vertically */
  }
}
```

### Interactive Elements

- Hover effects on cards
- Smooth transitions
- Color-coded data
- Progress bars
- Status badges

### Color Scheme

- Primary: `#3b82f6` (Blue)
- Success: `#10b981` (Green)
- Warning: `#f59e0b` (Orange)
- Danger: `#ef4444` (Red)
- Dark: `#1e293b`
- Light: `#f8fafc`

## 🔧 Technical Implementation

### Custom Hooks Used

```javascript
import { useFetch } from "../../hooks/customHooks";
import { useAuth } from "../../contexts/AppContext";
```

### Context Usage

```javascript
const { user, logout } = useAuth();
const { theme } = useTheme();
```

### Navigation

```javascript
import { Link, Outlet, useLocation } from "react-router-dom";

// Nested routing with Outlet
<DashboardLayout>
  <Outlet /> {/* Renders child routes */}
</DashboardLayout>;
```

### State Management

```javascript
const [stats, setStats] = useState({...});
const [reportData, setReportData] = useState({...});
const [calculatorMode, setCalculatorMode] = useState(false);
```

## 📊 Data Visualization Techniques

### 1. Bar Chart (CSS-based)

```jsx
<div className="bar" style={{ height: `${percentage}%` }}>
```

### 2. Line Chart

```jsx
{
  data.map((point, i) => (
    <div className="data-point">
      <div className="data-bar" style={{ height: `${height}%` }}></div>
    </div>
  ));
}
```

### 3. Progress Bars

```jsx
<div className="progress-bar">
  <div className="progress-fill" style={{ width: "75%" }}></div>
</div>
```

### 4. Pie Chart (Conic Gradient)

```css
background: conic-gradient(
  from 0deg,
  #4caf50 0deg 126deg,
  #2196f3 126deg 223deg,
  ...
);
```

## 🚀 Usage Guide

### Access Dashboard

1. Navigate to `http://localhost:5173/login`
2. Login với:
   - Username: `admin`
   - Password: `password`
3. Được redirect tới `/dashboard`

### Navigate Reports

- Click sidebar menu items
- Or use direct URLs:
  - `/dashboard` - Tổng quan
  - `/dashboard/business` - Báo cáo Kinh doanh
  - `/dashboard/revenue` - Báo cáo Thu nhập
  - `/dashboard/tax` - Báo cáo Thuế

### Use Tax Calculator

1. Go to `/dashboard/tax`
2. Click "🧮 Máy tính Thuế"
3. Select type (Cá nhân/Doanh nghiệp)
4. Enter revenue and expenses
5. Click "Tính thuế"

## 📱 Responsive Features

- **Desktop** (>1024px): Full sidebar, multi-column grids
- **Tablet** (768-1024px): Collapsed sidebar, 2-column grids
- **Mobile** (<768px): Hidden sidebar, single column

## 🔒 Security Features

1. **Protected Routes**: Authentication check before render
2. **Context-based Auth**: Centralized auth state
3. **Persistent Login**: LocalStorage for user session
4. **Secure Logout**: Clear all auth data

## 📈 Performance Optimizations

1. **Lazy Data Loading**: Generate on mount
2. **Debounced Updates**: 30-second intervals
3. **Memoized Calculations**: Avoid recalculations
4. **CSS-based Charts**: No heavy chart libraries

## 🎯 Lab 4 Concepts Demonstrated

### Section 1: useEffect

- Data fetching and generation
- Cleanup intervals
- Dependency arrays

### Section 2: useRef

- No direct useRef usage (focus on state)

### Section 3: Data Fetching

- Simulated API calls
- Loading/error states (not shown but can be added)

### Section 4: Forms

- Tax calculator form
- Controlled inputs
- Form validation

### Section 5: React Router v6

- **Nested routes** ✓
- **Protected routes** ✓
- **Dynamic navigation** ✓
- **useLocation** for active menu ✓

### Section 6: Context API

- useAuth for authentication ✓
- Global state management ✓

### Section 7: Custom Hooks

- Can use useFetch for real APIs
- useLocalStorage for preferences

## 🎨 Visual Features

- 📊 **Charts**: Bar, Line, Pie (CSS-based)
- 🎨 **Color Coding**: Status, trends, categories
- 💫 **Animations**: Smooth transitions, hover effects
- 📱 **Icons**: Emoji-based (no icon library needed)
- 🔔 **Badges**: Status indicators
- 📈 **Progress Bars**: Visual progress indicators

## 🛠️ Extensibility

### Add More Reports

```javascript
// In router.jsx
{
  path: "dashboard",
  children: [
    { path: "inventory", element: <InventoryReport /> },
    { path: "employees", element: <EmployeeReport /> }
  ]
}
```

### Add Real API

```javascript
// Replace fake data with useFetch
const { data, loading, error } = useFetch("/api/business-report");
```

### Add Charts Library

```bash
npm install recharts
# or
npm install chart.js react-chartjs-2
```

---

**Created for Lab 4 - React Intermediate**  
**Demonstrates: Protected Routes, Nested Routing, Context API, State Management**  
**Data: Simulated/Fake (can be replaced with real API calls)**
