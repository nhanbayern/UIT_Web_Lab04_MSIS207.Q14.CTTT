/* Section 6: Context API for Global State Management */

import { createContext, useState, useContext } from "react";

// Create ThemeContext
export const ThemeContext = createContext("light");

// Create AuthContext
export const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

/**
 * ThemeProvider - Provides theme context to the application
 */
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

/**
 * AuthProvider - Provides authentication context to the application
 * Supports multiple employee accounts with roles
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Danh sách nhân viên trong công ty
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
    {
      username: "ketoan",
      password: "kt123",
      name: "Trần Thị Bình",
      role: "Kế Toán Trưởng",
      department: "Phòng Kế Toán",
      email: "ketoan@company.com",
      phone: "0902345678",
      avatar: "👩‍💼",
      permissions: ["finance", "tax", "revenue"],
    },
    {
      username: "kinhdoanh",
      password: "kd123",
      name: "Lê Văn Cường",
      role: "Trưởng Phòng Kinh Doanh",
      department: "Phòng Kinh Doanh",
      email: "kinhdoanh@company.com",
      phone: "0903456789",
      avatar: "👨‍💻",
      permissions: ["business", "revenue", "customers"],
    },
    {
      username: "nhansu",
      password: "ns123",
      name: "Phạm Thị Dung",
      role: "Trưởng Phòng Nhân Sự",
      department: "Phòng Nhân Sự",
      email: "nhansu@company.com",
      phone: "0904567890",
      avatar: "👩‍🏫",
      permissions: ["hr", "employees"],
    },
    {
      username: "marketing",
      password: "mk123",
      name: "Hoàng Văn Em",
      role: "Trưởng Phòng Marketing",
      department: "Phòng Marketing",
      email: "marketing@company.com",
      phone: "0905678901",
      avatar: "🎨",
      permissions: ["marketing", "business"],
    },
    {
      username: "it",
      password: "it123",
      name: "Đặng Văn Phúc",
      role: "Trưởng Phòng IT",
      department: "Phòng Công Nghệ",
      email: "it@company.com",
      phone: "0906789012",
      avatar: "💻",
      permissions: ["tech", "system"],
    },
    {
      username: "admin",
      password: "password",
      name: "Quản Trị Viên",
      role: "Admin",
      department: "Hệ Thống",
      email: "admin@company.com",
      phone: "0907890123",
      avatar: "⚙️",
      permissions: ["all"],
    },
  ];

  const login = (username, password) => {
    const employee = employees.find(
      (emp) => emp.username === username && emp.password === password
    );

    if (employee) {
      const { password: _, ...userData } = employee; // Remove password from user data
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return {
      success: false,
      message: "Tên đăng nhập hoặc mật khẩu không đúng",
    };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const hasPermission = (permission) => {
    if (!user) return false;
    return (
      user.permissions.includes("all") || user.permissions.includes(permission)
    );
  };

  const isAuthenticated = !!user;

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    hasPermission,
    employees, // For login page to show available accounts
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hooks for consuming contexts
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
