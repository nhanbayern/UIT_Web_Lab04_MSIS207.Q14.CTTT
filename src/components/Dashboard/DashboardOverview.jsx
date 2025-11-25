/* Dashboard Overview - Tổng quan */

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/customHooks";

export const DashboardOverview = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    totalExpenses: 0,
    netProfit: 0,
    taxAmount: 0,
    customers: 0,
    orders: 0,
    growth: 0,
  });

  // Simulate data generation
  useEffect(() => {
    const generateStats = () => {
      const totalRevenue = Math.floor(Math.random() * 1000000) + 500000;
      const monthlyRevenue = Math.floor(Math.random() * 150000) + 50000;
      const totalExpenses = Math.floor(totalRevenue * 0.6);
      const netProfit = totalRevenue - totalExpenses;
      const taxAmount = Math.floor(netProfit * 0.2);
      const customers = Math.floor(Math.random() * 500) + 100;
      const orders = Math.floor(Math.random() * 1000) + 200;
      const growth = (Math.random() * 30 - 5).toFixed(1);

      setStats({
        totalRevenue,
        monthlyRevenue,
        totalExpenses,
        netProfit,
        taxAmount,
        customers,
        orders,
        growth,
      });
    };

    generateStats();
    const interval = setInterval(generateStats, 30000); // Update every 30s

    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const statCards = [
    {
      title: "Tổng Doanh thu",
      value: formatCurrency(stats.totalRevenue),
      icon: "💰",
      color: "blue",
      change: `+${stats.growth}%`,
      link: "/dashboard/revenue",
    },
    {
      title: "Doanh thu Tháng này",
      value: formatCurrency(stats.monthlyRevenue),
      icon: "📈",
      color: "green",
      change: "+12.5%",
      link: "/dashboard/revenue",
    },
    {
      title: "Lợi nhuận Ròng",
      value: formatCurrency(stats.netProfit),
      icon: "💎",
      color: "purple",
      change: "+8.2%",
      link: "/dashboard/business",
    },
    {
      title: "Thuế Phải nộp",
      value: formatCurrency(stats.taxAmount),
      icon: "📑",
      color: "orange",
      change: "Đến hạn 31/12",
      link: "/dashboard/tax",
    },
  ];

  const quickStats = [
    { label: "Khách hàng", value: stats.customers, icon: "👥" },
    { label: "Đơn hàng", value: stats.orders, icon: "📦" },
    { label: "Sản phẩm", value: 248, icon: "🏷️" },
    { label: "Nhân viên", value: 42, icon: "👨‍💼" },
  ];

  return (
    <div className="dashboard-overview">
      <div className="dashboard-header">
        <h1>📊 Tổng quan Dashboard</h1>
        <p className="dashboard-subtitle">
          Cập nhật lúc: {new Date().toLocaleString("vi-VN")}
        </p>
      </div>

      {/* Main Stats Cards */}
      <div className="stats-grid">
        {statCards.map((card, index) => (
          <Link
            to={card.link}
            key={index}
            className={`stat-card ${card.color}`}
          >
            <div className="stat-icon">{card.icon}</div>
            <div className="stat-content">
              <h3 className="stat-title">{card.title}</h3>
              <p className="stat-value">{card.value}</p>
              <span className="stat-change">{card.change}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        {quickStats.map((stat, index) => (
          <div key={index} className="quick-stat-item">
            <span className="quick-stat-icon">{stat.icon}</span>
            <div className="quick-stat-info">
              <p className="quick-stat-value">{stat.value.toLocaleString()}</p>
              <p className="quick-stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <h2>📋 Hoạt động Gần đây</h2>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-icon">✅</span>
            <div className="activity-content">
              <p className="activity-title">Đơn hàng #12345 đã hoàn thành</p>
              <p className="activity-time">5 phút trước</p>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">💰</span>
            <div className="activity-content">
              <p className="activity-title">
                Thanh toán {formatCurrency(5000000)} đã được xác nhận
              </p>
              <p className="activity-time">15 phút trước</p>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">👤</span>
            <div className="activity-content">
              <p className="activity-title">Khách hàng mới đã đăng ký</p>
              <p className="activity-time">1 giờ trước</p>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">📊</span>
            <div className="activity-content">
              <p className="activity-title">Báo cáo tháng 11 đã sẵn sàng</p>
              <p className="activity-time">2 giờ trước</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>⚡ Thao tác Nhanh</h2>
        <div className="action-buttons">
          <Link to="/dashboard/business" className="action-btn">
            <span className="action-icon">💼</span>
            <span>Xem báo cáo KD</span>
          </Link>
          <Link to="/dashboard/revenue" className="action-btn">
            <span className="action-icon">💰</span>
            <span>Phân tích thu nhập</span>
          </Link>
          <Link to="/dashboard/tax" className="action-btn">
            <span className="action-icon">📑</span>
            <span>Tính toán thuế</span>
          </Link>
          <button className="action-btn" onClick={() => window.print()}>
            <span className="action-icon">🖨️</span>
            <span>Xuất báo cáo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
