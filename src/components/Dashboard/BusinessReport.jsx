/* Báo cáo Kinh doanh */

import { useState, useEffect } from "react";

export const BusinessReport = () => {
  const [reportData, setReportData] = useState({
    monthly: [],
    products: [],
    categories: [],
    summary: {},
  });

  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedYear, setSelectedYear] = useState(2025);

  useEffect(() => {
    generateBusinessData();
  }, [selectedPeriod, selectedYear]);

  const generateBusinessData = () => {
    // Generate monthly data
    const months = [
      "T1",
      "T2",
      "T3",
      "T4",
      "T5",
      "T6",
      "T7",
      "T8",
      "T9",
      "T10",
      "T11",
      "T12",
    ];
    const monthlyData = months.map((month, index) => ({
      month,
      revenue: Math.floor(Math.random() * 200000000) + 50000000,
      expense: Math.floor(Math.random() * 100000000) + 30000000,
      profit: 0,
      orders: Math.floor(Math.random() * 500) + 100,
      customers: Math.floor(Math.random() * 200) + 50,
    }));

    monthlyData.forEach((item) => {
      item.profit = item.revenue - item.expense;
    });

    // Generate product performance data
    const products = [
      { name: "Sản phẩm A", sold: 1250, revenue: 125000000, growth: 15.3 },
      { name: "Sản phẩm B", sold: 980, revenue: 98000000, growth: 8.7 },
      { name: "Sản phẩm C", sold: 750, revenue: 75000000, growth: -3.2 },
      { name: "Sản phẩm D", sold: 650, revenue: 65000000, growth: 22.1 },
      { name: "Sản phẩm E", sold: 540, revenue: 54000000, growth: 5.8 },
    ];

    // Generate category data
    const categories = [
      { name: "Điện tử", revenue: 450000000, percentage: 35, color: "#4CAF50" },
      {
        name: "Thời trang",
        revenue: 350000000,
        percentage: 27,
        color: "#2196F3",
      },
      {
        name: "Gia dụng",
        revenue: 250000000,
        percentage: 19,
        color: "#FF9800",
      },
      {
        name: "Thực phẩm",
        revenue: 150000000,
        percentage: 12,
        color: "#9C27B0",
      },
      { name: "Khác", revenue: 90000000, percentage: 7, color: "#607D8B" },
    ];

    // Calculate summary
    const totalRevenue = monthlyData.reduce(
      (sum, item) => sum + item.revenue,
      0
    );
    const totalExpense = monthlyData.reduce(
      (sum, item) => sum + item.expense,
      0
    );
    const totalProfit = totalRevenue - totalExpense;
    const avgOrderValue =
      totalRevenue / monthlyData.reduce((sum, item) => sum + item.orders, 0);

    setReportData({
      monthly: monthlyData,
      products,
      categories,
      summary: {
        totalRevenue,
        totalExpense,
        totalProfit,
        avgOrderValue,
        profitMargin: ((totalProfit / totalRevenue) * 100).toFixed(1),
      },
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(amount);
  };

  const formatFullCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  return (
    <div className="business-report">
      <div className="report-header">
        <h1>💼 Báo cáo Kinh doanh</h1>
        <div className="report-controls">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="period-select"
          >
            <option value="month">Tháng</option>
            <option value="quarter">Quý</option>
            <option value="year">Năm</option>
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="year-select"
          >
            <option value={2025}>2025</option>
            <option value={2024}>2024</option>
            <option value={2023}>2023</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card revenue">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <p className="card-label">Tổng Doanh thu</p>
            <p className="card-value">
              {formatCurrency(reportData.summary.totalRevenue)}
            </p>
            <span className="card-trend positive">+15.3% so với kỳ trước</span>
          </div>
        </div>
        <div className="summary-card expense">
          <div className="card-icon">💸</div>
          <div className="card-content">
            <p className="card-label">Tổng Chi phí</p>
            <p className="card-value">
              {formatCurrency(reportData.summary.totalExpense)}
            </p>
            <span className="card-trend negative">+8.2% so với kỳ trước</span>
          </div>
        </div>
        <div className="summary-card profit">
          <div className="card-icon">💎</div>
          <div className="card-content">
            <p className="card-label">Lợi nhuận Ròng</p>
            <p className="card-value">
              {formatCurrency(reportData.summary.totalProfit)}
            </p>
            <span className="card-trend positive">+22.1% so với kỳ trước</span>
          </div>
        </div>
        <div className="summary-card margin">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <p className="card-label">Tỷ suất Lợi nhuận</p>
            <p className="card-value">{reportData.summary.profitMargin}%</p>
            <span className="card-trend positive">+3.2% so với kỳ trước</span>
          </div>
        </div>
      </div>

      {/* Monthly Performance Chart */}
      <div className="chart-section">
        <h2>📈 Biểu đồ Hiệu suất Theo tháng</h2>
        <div className="bar-chart">
          {reportData.monthly.map((data, index) => {
            const maxValue = Math.max(
              ...reportData.monthly.map((d) => d.revenue)
            );
            const revenueHeight = (data.revenue / maxValue) * 100;
            const expenseHeight = (data.expense / maxValue) * 100;

            return (
              <div key={index} className="bar-group">
                <div className="bars">
                  <div
                    className="bar revenue-bar"
                    style={{ height: `${revenueHeight}%` }}
                    title={`Doanh thu: ${formatFullCurrency(data.revenue)}`}
                  ></div>
                  <div
                    className="bar expense-bar"
                    style={{ height: `${expenseHeight}%` }}
                    title={`Chi phí: ${formatFullCurrency(data.expense)}`}
                  ></div>
                </div>
                <p className="bar-label">{data.month}</p>
              </div>
            );
          })}
        </div>
        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-color revenue"></span>
            Doanh thu
          </span>
          <span className="legend-item">
            <span className="legend-color expense"></span>
            Chi phí
          </span>
        </div>
      </div>

      {/* Product Performance */}
      <div className="table-section">
        <h2>🏆 Top Sản phẩm Bán chạy</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Sản phẩm</th>
              <th>Số lượng bán</th>
              <th>Doanh thu</th>
              <th>Tăng trưởng</th>
            </tr>
          </thead>
          <tbody>
            {reportData.products.map((product, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td className="product-name">{product.name}</td>
                <td>{product.sold.toLocaleString()}</td>
                <td>{formatFullCurrency(product.revenue)}</td>
                <td>
                  <span
                    className={`growth-badge ${
                      product.growth >= 0 ? "positive" : "negative"
                    }`}
                  >
                    {product.growth >= 0 ? "↗" : "↘"} {Math.abs(product.growth)}
                    %
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Category Distribution */}
      <div className="category-section">
        <h2>📊 Phân bổ Doanh thu Theo danh mục</h2>
        <div className="category-chart">
          <div className="pie-chart">
            {reportData.categories.map((category, index) => (
              <div
                key={index}
                className="pie-segment"
                style={{
                  "--percentage": category.percentage,
                  "--color": category.color,
                }}
              ></div>
            ))}
          </div>
          <div className="category-list">
            {reportData.categories.map((category, index) => (
              <div key={index} className="category-item">
                <span
                  className="category-color"
                  style={{ backgroundColor: category.color }}
                ></span>
                <div className="category-info">
                  <p className="category-name">{category.name}</p>
                  <p className="category-value">
                    {formatCurrency(category.revenue)} ({category.percentage}%)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Detail Table */}
      <div className="table-section">
        <h2>📋 Chi tiết Theo tháng</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Tháng</th>
              <th>Doanh thu</th>
              <th>Chi phí</th>
              <th>Lợi nhuận</th>
              <th>Đơn hàng</th>
              <th>Khách hàng</th>
            </tr>
          </thead>
          <tbody>
            {reportData.monthly.map((data, index) => (
              <tr key={index}>
                <td>{data.month}</td>
                <td>{formatFullCurrency(data.revenue)}</td>
                <td>{formatFullCurrency(data.expense)}</td>
                <td className="profit-cell">
                  {formatFullCurrency(data.profit)}
                </td>
                <td>{data.orders.toLocaleString()}</td>
                <td>{data.customers.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
