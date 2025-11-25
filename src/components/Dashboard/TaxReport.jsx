/* Báo cáo Thuế */

import { useState, useEffect } from "react";

export const TaxReport = () => {
  const [taxData, setTaxData] = useState({
    summary: {},
    breakdown: [],
    payments: [],
    deductions: [],
  });

  const [calculatorMode, setCalculatorMode] = useState(false);
  const [calculatorInput, setCalculatorInput] = useState({
    revenue: 0,
    expenses: 0,
    type: "personal", // personal or business
  });

  useEffect(() => {
    generateTaxData();
  }, []);

  const generateTaxData = () => {
    const grossRevenue = 1200000000;
    const deductibleExpenses = 720000000;
    const taxableIncome = grossRevenue - deductibleExpenses;

    // Vietnam Corporate Income Tax (CIT) - 20%
    const corporateTax = taxableIncome * 0.2;

    // VAT - 10%
    const vat = grossRevenue * 0.1;

    // Personal Income Tax (if applicable)
    const personalIncomeTax = 0;

    // Other taxes
    const propertyTax = 15000000;
    const environmentTax = 5000000;

    const totalTax =
      corporateTax + vat + personalIncomeTax + propertyTax + environmentTax;

    const summary = {
      grossRevenue,
      deductibleExpenses,
      taxableIncome,
      corporateTax,
      vat,
      personalIncomeTax,
      propertyTax,
      environmentTax,
      totalTax,
      effectiveRate: ((totalTax / grossRevenue) * 100).toFixed(2),
      paidAmount: totalTax * 0.75, // 75% paid
      remainingAmount: totalTax * 0.25, // 25% remaining
    };

    // Tax breakdown by type
    const breakdown = [
      {
        name: "Thuế Thu nhập Doanh nghiệp (CIT)",
        amount: corporateTax,
        rate: "20%",
        description: "Thuế trên thu nhập chịu thuế",
        status: "partial",
        paid: corporateTax * 0.8,
      },
      {
        name: "Thuế Giá trị Gia tăng (VAT)",
        amount: vat,
        rate: "10%",
        description: "Thuế trên doanh thu",
        status: "paid",
        paid: vat,
      },
      {
        name: "Thuế Tài sản",
        amount: propertyTax,
        rate: "Fixed",
        description: "Thuế bất động sản và tài sản",
        status: "pending",
        paid: 0,
      },
      {
        name: "Thuế Bảo vệ Môi trường",
        amount: environmentTax,
        rate: "Fixed",
        description: "Thuế môi trường",
        status: "paid",
        paid: environmentTax,
      },
    ];

    // Payment schedule
    const payments = [
      {
        quarter: "Quý 1/2025",
        dueDate: "31/03/2025",
        amount: totalTax * 0.25,
        status: "paid",
        paidDate: "28/03/2025",
      },
      {
        quarter: "Quý 2/2025",
        dueDate: "30/06/2025",
        amount: totalTax * 0.25,
        status: "paid",
        paidDate: "25/06/2025",
      },
      {
        quarter: "Quý 3/2025",
        dueDate: "30/09/2025",
        amount: totalTax * 0.25,
        status: "paid",
        paidDate: "27/09/2025",
      },
      {
        quarter: "Quý 4/2025",
        dueDate: "31/12/2025",
        amount: totalTax * 0.25,
        status: "pending",
        paidDate: null,
      },
    ];

    // Deductions
    const deductions = [
      { item: "Chi phí Nhân viên", amount: 420000000, valid: true },
      { item: "Chi phí Vận hành", amount: 180000000, valid: true },
      { item: "Khấu hao Tài sản", amount: 80000000, valid: true },
      { item: "Chi phí Marketing", amount: 40000000, valid: true },
    ];

    setTaxData({ summary, breakdown, payments, deductions });
  };

  const calculateTax = () => {
    const { revenue, expenses, type } = calculatorInput;
    const taxableAmount = revenue - expenses;

    let tax = 0;
    if (type === "personal") {
      // Progressive tax rates for personal income
      if (taxableAmount <= 60000000) tax = taxableAmount * 0.05;
      else if (taxableAmount <= 120000000)
        tax = 3000000 + (taxableAmount - 60000000) * 0.1;
      else if (taxableAmount <= 216000000)
        tax = 9000000 + (taxableAmount - 120000000) * 0.15;
      else if (taxableAmount <= 384000000)
        tax = 23400000 + (taxableAmount - 216000000) * 0.2;
      else if (taxableAmount <= 624000000)
        tax = 57000000 + (taxableAmount - 384000000) * 0.25;
      else if (taxableAmount <= 960000000)
        tax = 117000000 + (taxableAmount - 624000000) * 0.3;
      else tax = 217800000 + (taxableAmount - 960000000) * 0.35;
    } else {
      // Corporate tax - 20%
      tax = taxableAmount * 0.2;
    }

    return {
      taxableAmount,
      tax,
      netIncome: taxableAmount - tax,
      effectiveRate: ((tax / revenue) * 100).toFixed(2),
    };
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const badges = {
      paid: { text: "Đã thanh toán", class: "status-paid" },
      pending: { text: "Chưa thanh toán", class: "status-pending" },
      partial: { text: "Thanh toán một phần", class: "status-partial" },
      overdue: { text: "Quá hạn", class: "status-overdue" },
    };
    return badges[status] || badges.pending;
  };

  return (
    <div className="tax-report">
      <div className="report-header">
        <h1>📑 Báo cáo Thuế</h1>
        <button
          className="calculator-toggle"
          onClick={() => setCalculatorMode(!calculatorMode)}
        >
          {calculatorMode ? "📊 Xem Báo cáo" : "🧮 Máy tính Thuế"}
        </button>
      </div>

      {calculatorMode ? (
        /* Tax Calculator */
        <div className="tax-calculator">
          <h2>🧮 Máy tính Thuế</h2>
          <div className="calculator-form">
            <div className="form-group">
              <label>Loại hình:</label>
              <select
                value={calculatorInput.type}
                onChange={(e) =>
                  setCalculatorInput({
                    ...calculatorInput,
                    type: e.target.value,
                  })
                }
              >
                <option value="personal">Cá nhân</option>
                <option value="business">Doanh nghiệp</option>
              </select>
            </div>
            <div className="form-group">
              <label>Tổng thu nhập:</label>
              <input
                type="number"
                value={calculatorInput.revenue}
                onChange={(e) =>
                  setCalculatorInput({
                    ...calculatorInput,
                    revenue: Number(e.target.value),
                  })
                }
                placeholder="Nhập số tiền"
              />
            </div>
            <div className="form-group">
              <label>Chi phí được khấu trừ:</label>
              <input
                type="number"
                value={calculatorInput.expenses}
                onChange={(e) =>
                  setCalculatorInput({
                    ...calculatorInput,
                    expenses: Number(e.target.value),
                  })
                }
                placeholder="Nhập số tiền"
              />
            </div>
            <button
              className="calculate-btn"
              onClick={() => {
                const result = calculateTax();
                alert(
                  `Thu nhập chịu thuế: ${formatCurrency(
                    result.taxableAmount
                  )}\n` +
                    `Thuế phải nộp: ${formatCurrency(result.tax)}\n` +
                    `Thu nhập sau thuế: ${formatCurrency(result.netIncome)}\n` +
                    `Thuế suất hiệu quả: ${result.effectiveRate}%`
                );
              }}
            >
              Tính thuế
            </button>
          </div>
        </div>
      ) : (
        /* Tax Report */
        <>
          {/* Summary Section */}
          <div className="tax-summary">
            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-label">Tổng Doanh thu</span>
                <span className="summary-value">
                  {formatCurrency(taxData.summary.grossRevenue)}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Chi phí Khấu trừ</span>
                <span className="summary-value deduction">
                  {formatCurrency(taxData.summary.deductibleExpenses)}
                </span>
              </div>
              <div className="summary-item highlight">
                <span className="summary-label">Thu nhập Chịu thuế</span>
                <span className="summary-value">
                  {formatCurrency(taxData.summary.taxableIncome)}
                </span>
              </div>
              <div className="summary-item alert">
                <span className="summary-label">Tổng Thuế Phải nộp</span>
                <span className="summary-value">
                  {formatCurrency(taxData.summary.totalTax)}
                </span>
              </div>
            </div>
            <div className="tax-progress">
              <div className="progress-info">
                <span>
                  Đã thanh toán: {formatCurrency(taxData.summary.paidAmount)}
                </span>
                <span>
                  Còn lại: {formatCurrency(taxData.summary.remainingAmount)}
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: "75%" }}></div>
              </div>
              <p className="progress-text">75% đã thanh toán</p>
            </div>
          </div>

          {/* Tax Breakdown */}
          <div className="tax-breakdown-section">
            <h2>📊 Chi tiết Các loại Thuế</h2>
            <div className="breakdown-grid">
              {taxData.breakdown.map((item, index) => (
                <div key={index} className="breakdown-card">
                  <div className="breakdown-header">
                    <h3>{item.name}</h3>
                    <span
                      className={`status-badge ${
                        getStatusBadge(item.status).class
                      }`}
                    >
                      {getStatusBadge(item.status).text}
                    </span>
                  </div>
                  <p className="breakdown-description">{item.description}</p>
                  <div className="breakdown-details">
                    <div className="detail-row">
                      <span>Thuế suất:</span>
                      <strong>{item.rate}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Số tiền:</span>
                      <strong>{formatCurrency(item.amount)}</strong>
                    </div>
                    <div className="detail-row">
                      <span>Đã thanh toán:</span>
                      <strong className="paid-amount">
                        {formatCurrency(item.paid)}
                      </strong>
                    </div>
                  </div>
                  <div className="payment-progress">
                    <div
                      className="payment-fill"
                      style={{ width: `${(item.paid / item.amount) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Schedule */}
          <div className="payment-schedule-section">
            <h2>📅 Lịch Thanh toán Thuế</h2>
            <table className="payment-table">
              <thead>
                <tr>
                  <th>Kỳ</th>
                  <th>Hạn nộp</th>
                  <th>Số tiền</th>
                  <th>Trạng thái</th>
                  <th>Ngày thanh toán</th>
                </tr>
              </thead>
              <tbody>
                {taxData.payments.map((payment, index) => {
                  const badge = getStatusBadge(payment.status);
                  return (
                    <tr key={index}>
                      <td>{payment.quarter}</td>
                      <td>{payment.dueDate}</td>
                      <td>{formatCurrency(payment.amount)}</td>
                      <td>
                        <span className={`status-badge ${badge.class}`}>
                          {badge.text}
                        </span>
                      </td>
                      <td>{payment.paidDate || "-"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Deductions */}
          <div className="deductions-section">
            <h2>💼 Chi phí Được khấu trừ</h2>
            <table className="deductions-table">
              <thead>
                <tr>
                  <th>Hạng mục</th>
                  <th>Số tiền</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {taxData.deductions.map((deduction, index) => (
                  <tr key={index}>
                    <td>{deduction.item}</td>
                    <td>{formatCurrency(deduction.amount)}</td>
                    <td>
                      <span
                        className={`validity-badge ${
                          deduction.valid ? "valid" : "invalid"
                        }`}
                      >
                        {deduction.valid ? "✓ Hợp lệ" : "✗ Không hợp lệ"}
                      </span>
                    </td>
                  </tr>
                ))}
                <tr className="total-row">
                  <td>
                    <strong>Tổng chi phí khấu trừ</strong>
                  </td>
                  <td>
                    <strong>
                      {formatCurrency(taxData.summary.deductibleExpenses)}
                    </strong>
                  </td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tax Tips */}
          <div className="tax-tips-section">
            <h2>💡 Lưu ý về Thuế</h2>
            <div className="tips-grid">
              <div className="tip-card info">
                <span className="tip-icon">ℹ️</span>
                <div className="tip-content">
                  <h4>Hạn nộp thuế Quý 4</h4>
                  <p>
                    Hạn cuối: <strong>31/12/2025</strong>
                  </p>
                  <p>
                    Còn lại: <strong>36 ngày</strong>
                  </p>
                </div>
              </div>
              <div className="tip-card warning">
                <span className="tip-icon">⚠️</span>
                <div className="tip-content">
                  <h4>Chứng từ cần bổ sung</h4>
                  <p>Cần bổ sung hóa đơn cho chi phí marketing</p>
                </div>
              </div>
              <div className="tip-card success">
                <span className="tip-icon">✅</span>
                <div className="tip-content">
                  <h4>Ưu đãi thuế</h4>
                  <p>Đủ điều kiện giảm thuế 10% cho doanh nghiệp công nghệ</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-section">
            <button className="action-button primary">
              💳 Thanh toán Thuế
            </button>
            <button className="action-button secondary">
              📄 Tải Báo cáo PDF
            </button>
            <button className="action-button secondary">📧 Gửi Email</button>
          </div>
        </>
      )}
    </div>
  );
};
