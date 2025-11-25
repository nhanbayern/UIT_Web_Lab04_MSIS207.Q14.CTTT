/* Báo cáo Thu nhập */

import { useState, useEffect } from "react";

export const RevenueReport = () => {
  const [revenueData, setRevenueData] = useState({
    streams: [],
    daily: [],
    comparison: {},
    forecast: [],
  });

  const [viewMode, setViewMode] = useState("daily"); // daily, weekly, monthly

  useEffect(() => {
    generateRevenueData();
  }, [viewMode]);

  const generateRevenueData = () => {
    // Revenue streams
    const streams = [
      {
        source: "Bán hàng trực tuyến",
        amount: 450000000,
        percentage: 45,
        change: 18.5,
        color: "#4CAF50",
      },
      {
        source: "Bán hàng tại cửa hàng",
        amount: 350000000,
        percentage: 35,
        change: 12.3,
        color: "#2196F3",
      },
      {
        source: "Dịch vụ",
        amount: 120000000,
        percentage: 12,
        change: -5.2,
        color: "#FF9800",
      },
      {
        source: "Đối tác/Affiliate",
        amount: 80000000,
        percentage: 8,
        change: 25.7,
        color: "#9C27B0",
      },
    ];

    // Daily revenue data (last 30 days)
    const daily = Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      revenue: Math.floor(Math.random() * 50000000) + 10000000,
      transactions: Math.floor(Math.random() * 200) + 50,
      avgOrderValue: 0,
    }));

    daily.forEach((item) => {
      item.avgOrderValue = item.revenue / item.transactions;
    });

    // Comparison data
    const thisMonth = daily.reduce((sum, item) => sum + item.revenue, 0);
    const lastMonth = thisMonth * (1 - Math.random() * 0.2);
    const comparison = {
      thisMonth,
      lastMonth,
      growth: (((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1),
      thisYear: thisMonth * 11,
      lastYear: thisMonth * 10,
    };

    // Forecast data
    const forecast = [
      { period: "Tháng 12/2025", predicted: thisMonth * 1.15, confidence: 85 },
      { period: "Tháng 1/2026", predicted: thisMonth * 1.08, confidence: 75 },
      { period: "Tháng 2/2026", predicted: thisMonth * 1.12, confidence: 70 },
      { period: "Quý 1/2026", predicted: thisMonth * 3.5, confidence: 65 },
    ];

    setRevenueData({ streams, daily, comparison, forecast });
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
    <div className="revenue-report">
      <div className="report-header">
        <h1>💰 Báo cáo Thu nhập</h1>
        <div className="view-mode-toggle">
          <button
            className={viewMode === "daily" ? "active" : ""}
            onClick={() => setViewMode("daily")}
          >
            Ngày
          </button>
          <button
            className={viewMode === "weekly" ? "active" : ""}
            onClick={() => setViewMode("weekly")}
          >
            Tuần
          </button>
          <button
            className={viewMode === "monthly" ? "active" : ""}
            onClick={() => setViewMode("monthly")}
          >
            Tháng
          </button>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="comparison-section">
        <div className="comparison-card">
          <h3>Thu nhập Tháng này</h3>
          <p className="comparison-value">
            {formatCurrency(revenueData.comparison.thisMonth)}
          </p>
          <span
            className={`comparison-change ${
              parseFloat(revenueData.comparison.growth) >= 0
                ? "positive"
                : "negative"
            }`}
          >
            {parseFloat(revenueData.comparison.growth) >= 0 ? "↗" : "↘"}{" "}
            {Math.abs(revenueData.comparison.growth)}% so với tháng trước
          </span>
        </div>
        <div className="comparison-card">
          <h3>Thu nhập Tháng trước</h3>
          <p className="comparison-value">
            {formatCurrency(revenueData.comparison.lastMonth)}
          </p>
          <span className="comparison-detail">
            Trung bình: {formatCurrency(revenueData.comparison.lastMonth / 30)}
            /ngày
          </span>
        </div>
        <div className="comparison-card">
          <h3>Thu nhập Năm nay</h3>
          <p className="comparison-value">
            {formatCurrency(revenueData.comparison.thisYear)}
          </p>
          <span className="comparison-change positive">
            ↗ 12.5% so với năm ngoái
          </span>
        </div>
      </div>

      {/* Revenue Streams */}
      <div className="streams-section">
        <h2>💵 Nguồn Thu nhập</h2>
        <div className="streams-grid">
          {revenueData.streams.map((stream, index) => (
            <div key={index} className="stream-card">
              <div className="stream-header">
                <h3>{stream.source}</h3>
                <span
                  className={`stream-change ${
                    stream.change >= 0 ? "positive" : "negative"
                  }`}
                >
                  {stream.change >= 0 ? "↗" : "↘"} {Math.abs(stream.change)}%
                </span>
              </div>
              <p className="stream-amount">
                {formatFullCurrency(stream.amount)}
              </p>
              <div className="stream-bar">
                <div
                  className="stream-fill"
                  style={{
                    width: `${stream.percentage}%`,
                    backgroundColor: stream.color,
                  }}
                ></div>
              </div>
              <p className="stream-percentage">
                {stream.percentage}% tổng thu nhập
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Revenue Chart */}
      <div className="chart-section">
        <h2>📈 Biểu đồ Thu nhập Hàng ngày (30 ngày gần nhất)</h2>
        <div className="line-chart">
          <div className="chart-grid">
            {[0, 25, 50, 75, 100].map((value) => (
              <div key={value} className="grid-line">
                <span className="grid-label">{value}M</span>
              </div>
            ))}
          </div>
          <div className="chart-data">
            {revenueData.daily.map((data, index) => {
              const maxRevenue = Math.max(
                ...revenueData.daily.map((d) => d.revenue)
              );
              const height = (data.revenue / maxRevenue) * 100;

              return (
                <div key={index} className="data-point">
                  <div
                    className="data-bar"
                    style={{ height: `${height}%` }}
                    title={`Ngày ${data.day}: ${formatFullCurrency(
                      data.revenue
                    )}`}
                  ></div>
                  {index % 5 === 0 && (
                    <span className="data-label">{data.day}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Revenue Table */}
      <div className="table-section">
        <h2>📋 Chi tiết Thu nhập</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Ngày</th>
              <th>Thu nhập</th>
              <th>Số giao dịch</th>
              <th>Giá trị TB/Đơn</th>
              <th>So với TB</th>
            </tr>
          </thead>
          <tbody>
            {revenueData.daily
              .slice(-10)
              .reverse()
              .map((data, index) => {
                const avgRevenue =
                  revenueData.daily.reduce((sum, d) => sum + d.revenue, 0) /
                  revenueData.daily.length;
                const vsAvg = (
                  ((data.revenue - avgRevenue) / avgRevenue) *
                  100
                ).toFixed(1);

                return (
                  <tr key={index}>
                    <td>Ngày {data.day}</td>
                    <td>{formatFullCurrency(data.revenue)}</td>
                    <td>{data.transactions.toLocaleString()}</td>
                    <td>{formatFullCurrency(data.avgOrderValue)}</td>
                    <td>
                      <span
                        className={`vs-avg ${
                          parseFloat(vsAvg) >= 0 ? "positive" : "negative"
                        }`}
                      >
                        {parseFloat(vsAvg) >= 0 ? "↗" : "↘"} {Math.abs(vsAvg)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* Forecast Section */}
      <div className="forecast-section">
        <h2>🔮 Dự báo Thu nhập</h2>
        <div className="forecast-grid">
          {revenueData.forecast.map((item, index) => (
            <div key={index} className="forecast-card">
              <h3>{item.period}</h3>
              <p className="forecast-amount">
                {formatCurrency(item.predicted)}
              </p>
              <div className="confidence-bar">
                <div
                  className="confidence-fill"
                  style={{ width: `${item.confidence}%` }}
                ></div>
              </div>
              <p className="confidence-text">Độ tin cậy: {item.confidence}%</p>
            </div>
          ))}
        </div>
        <p className="forecast-note">
          ℹ️ Dự báo dựa trên dữ liệu lịch sử và xu hướng thị trường
        </p>
      </div>

      {/* Key Insights */}
      <div className="insights-section">
        <h2>💡 Thông tin Quan trọng</h2>
        <div className="insights-list">
          <div className="insight-item success">
            <span className="insight-icon">✅</span>
            <p>Doanh thu trực tuyến tăng 18.5%, vượt chỉ tiêu kế hoạch</p>
          </div>
          <div className="insight-item warning">
            <span className="insight-icon">⚠️</span>
            <p>Doanh thu dịch vụ giảm 5.2%, cần xem xét lại chiến lược</p>
          </div>
          <div className="insight-item info">
            <span className="insight-icon">📊</span>
            <p>Giá trị đơn hàng trung bình tăng 8.3% so với tháng trước</p>
          </div>
          <div className="insight-item success">
            <span className="insight-icon">🚀</span>
            <p>Kênh affiliate tăng trưởng 25.7%, triển vọng tốt</p>
          </div>
        </div>
      </div>
    </div>
  );
};
