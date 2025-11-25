/* Section 5: React Router v6 - Protected Routes */

import {
  Link,
  useParams,
  useSearchParams,
  Outlet,
  Navigate,
} from "react-router-dom";
import { useAuth } from "../contexts/AppContext";

/**
 * Home Page Component
 */
export const HomePage = () => {
  return (
    <div className="page">
      <h2>🏠 Home Page</h2>
      <p>Welcome to Lab 4 - React Intermediate Demo</p>
      <nav>
        <Link to="/about">About</Link> |<Link to="/users">Users</Link> |
        <Link to="/dashboard">Dashboard (Protected)</Link> |
        <Link to="/search?q=react">Search</Link>
      </nav>
    </div>
  );
};

/**
 * About Page Component
 */
export const AboutPage = () => {
  return (
    <div className="page">
      <h2>📖 About</h2>
      <p>
        This is a comprehensive demo of React Intermediate concepts from Lab 4.
      </p>
    </div>
  );
};

/**
 * Users Page - Demonstrates dynamic routes with useParams
 * Section 5.3: Dynamic Routes
 * Displays list of employees from the system
 */
export const UsersPage = () => {
  const { employees } = useAuth();

  return (
    <div className="page">
      <h2>👥 Danh Sách Nhân Viên</h2>
      <p className="note">Click vào tên nhân viên để xem thông tin chi tiết</p>
      <div className="employees-list">
        {employees.map((emp, index) => (
          <Link
            key={index}
            to={`/users/${emp.username}`}
            className="employee-link"
          >
            <div className="employee-item">
              <div className="employee-icon">{emp.avatar}</div>
              <div className="employee-details">
                <div className="employee-name-main">{emp.name}</div>
                <div className="employee-role-main">{emp.role}</div>
                <div className="employee-dept-main">{emp.department}</div>
              </div>
              <div className="view-arrow">→</div>
            </div>
          </Link>
        ))}
      </div>
      <Outlet />
    </div>
  );
};

/**
 * UserProfile - Dynamic route using useParams
 * Shows detailed employee information
 */
export const UserProfile = () => {
  const { userId } = useParams();
  const { employees } = useAuth();

  // Find employee by username
  const employee = employees.find((emp) => emp.username === userId);

  if (!employee) {
    return (
      <div className="user-profile">
        <h3>❌ Không tìm thấy nhân viên</h3>
        <p>
          Username: <strong>{userId}</strong> không tồn tại trong hệ thống.
        </p>
        <Link to="/users">
          <button>← Quay lại danh sách</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <h3>📋 Thông Tin Nhân Viên</h3>
      <div className="profile-card">
        <div className="profile-avatar">{employee.avatar}</div>
        <div className="profile-info">
          <div className="info-row">
            <span className="info-label">👤 Họ và tên:</span>
            <span className="info-value">{employee.name}</span>
          </div>
          <div className="info-row">
            <span className="info-label">💼 Chức vụ:</span>
            <span className="info-value">{employee.role}</span>
          </div>
          <div className="info-row">
            <span className="info-label">🏢 Phòng ban:</span>
            <span className="info-value">{employee.department}</span>
          </div>
          <div className="info-row">
            <span className="info-label">📧 Email:</span>
            <span className="info-value">{employee.email}</span>
          </div>
          <div className="info-row">
            <span className="info-label">📱 Điện thoại:</span>
            <span className="info-value">{employee.phone}</span>
          </div>
          <div className="info-row">
            <span className="info-label">🔑 Username:</span>
            <span className="info-value">{employee.username}</span>
          </div>
          <div className="info-row">
            <span className="info-label">🔐 Quyền hạn:</span>
            <span className="info-value">
              {employee.permissions.join(", ")}
            </span>
          </div>
        </div>
      </div>
      <p className="note">
        Đây là trang profile động sử dụng <code>useParams</code> hook để lấy
        username từ URL
      </p>
    </div>
  );
};

/**
 * SearchPage - Demonstrates useSearchParams
 * Section 5.3: Query Strings
 */
export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newQuery = formData.get("query");
    setSearchParams({ q: newQuery });
  };

  return (
    <div className="page">
      <h2>🔍 Search Page</h2>
      <p>
        Current query: <strong>{query}</strong>
      </p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          name="query"
          defaultValue={query}
          placeholder="Enter search term"
        />
        <button type="submit">Search</button>
      </form>

      <p className="note">
        This demonstrates useSearchParams hook for managing URL query strings
      </p>
    </div>
  );
};

/**
 * LoginPage Component
 */
export const LoginPage = () => {
  const { login, employees, user } = useAuth();
  const [error, setError] = React.useState("");
  const [selectedAccount, setSelectedAccount] = React.useState(null);
  const [loginSuccess, setLoginSuccess] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get("username");
    const password = formData.get("password");

    const result = login(username, password);
    if (!result.success) {
      setError(result.message);
      setLoginSuccess(false);
    } else {
      setError("");
      setLoginSuccess(true);
      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 2000);
    }
  };

  const handleQuickLogin = (employee) => {
    const result = login(employee.username, employee.password);
    if (!result.success) {
      setError(result.message);
      setLoginSuccess(false);
    } else {
      setError("");
      setLoginSuccess(true);
      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 2000);
    }
  };

  // If login successful, show success message
  if (loginSuccess && user) {
    return (
      <div className="page login-page">
        <div className="login-success">
          <div className="success-icon">✅</div>
          <h2>Đăng Nhập Thành Công!</h2>
          <div className="user-welcome">
            <div className="welcome-avatar">{user.avatar}</div>
            <p className="welcome-text">
              Chào mừng, <strong>{user.name}</strong>
            </p>
            <p className="welcome-role">{user.role}</p>
            <p className="welcome-dept">{user.department}</p>
          </div>
          <div className="redirect-message">
            <p>🔄 Đang chuyển hướng đến Dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page login-page">
      <h2>🔐 Đăng Nhập Hệ Thống</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Tên đăng nhập:</label>
          <input
            type="text"
            name="username"
            placeholder="Nhập username"
            required
            onFocus={() => setSelectedAccount(null)}
          />
        </div>
        <div className="form-group">
          <label>Mật khẩu:</label>
          <input
            type="password"
            name="password"
            placeholder="Nhập mật khẩu"
            required
            onFocus={() => setSelectedAccount(null)}
          />
        </div>
        <button type="submit" className="login-btn">
          Đăng Nhập
        </button>
      </form>

      <div className="divider">
        <span>hoặc đăng nhập nhanh</span>
      </div>

      <div className="quick-login">
        <h3>📋 Danh Sách Nhân Viên:</h3>
        <div className="employee-grid">
          {employees.map((emp, index) => (
            <div
              key={index}
              className={`employee-card ${
                selectedAccount === emp.username ? "selected" : ""
              }`}
              onClick={() => {
                setSelectedAccount(emp.username);
                handleQuickLogin(emp);
              }}
            >
              <div className="employee-avatar">{emp.avatar}</div>
              <div className="employee-info">
                <div className="employee-name">{emp.name}</div>
                <div className="employee-role">{emp.role}</div>
                <div className="employee-dept">{emp.department}</div>
              </div>
              <div className="employee-credentials">
                <small>👤 {emp.username}</small>
                <small>🔑 {emp.password}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hint">
        <p>💡 Click vào thẻ nhân viên để đăng nhập nhanh</p>
      </div>
    </div>
  );
};

/**
 * Dashboard - Protected Route
 */
export const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="page">
      <h2>📊 Dashboard (Protected)</h2>
      <p>
        Welcome, <strong>{user?.username}</strong>!
      </p>
      <p>This is a protected route. Only authenticated users can see this.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

/**
 * ProtectedRoute - Section 5.4: Protected Routes Pattern
 * Checks authentication and admin role before rendering child routes
 * Only admin users can access dashboard
 */
export const ProtectedRoute = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Check if user is admin or has admin role
  if (user?.username !== "admin" && user?.role !== "Admin") {
    // Not admin - show access denied page
    return (
      <div className="page error-page">
        <h2>🚫 Truy Cập Bị Từ Chối</h2>
        <p>
          Chỉ có <strong>Admin</strong> mới có quyền truy cập Dashboard.
        </p>
        <p>
          Tài khoản hiện tại: <strong>{user?.name}</strong> ({user?.role})
        </p>
        <p>Vui lòng đăng nhập bằng tài khoản Admin để tiếp tục.</p>
        <div style={{ marginTop: "2rem" }}>
          <Link to="/login" style={{ marginRight: "1rem" }}>
            <button>🔐 Đăng nhập lại</button>
          </Link>
          <Link to="/">
            <button>🏠 Về trang chủ</button>
          </Link>
        </div>
      </div>
    );
  }

  // Render child routes if authenticated and is admin
  return <Outlet />;
};

/**
 * ErrorPage - 404 Not Found
 */
export const ErrorPage = () => {
  return (
    <div className="page error-page">
      <h2>404 - Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go Home</Link>
    </div>
  );
};

/**
 * AppLayout - Layout component with Outlet for nested routes
 */
export const AppLayout = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="app-layout">
      <header>
        <h1>Lab 4 - React Router Demo</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/users">Users</Link>
          <Link to="/search">Search</Link>
          <Link to="/dashboard">Dashboard</Link>
          {isAuthenticated ? (
            <span className="user-info">👤 {user?.username}</span>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

// Import React for LoginPage useState
import React from "react";
