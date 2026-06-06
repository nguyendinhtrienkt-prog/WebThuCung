import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/ChinhSachThanhToan.css";

export default function ChinhSachThanhToan() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Chính Sách Thanh Toán" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Chính Sách Thanh Toán", to: "/ChinhSachThanhToan" }
        ]} 
      />

      <div className="payment-content">
        <h1>Chính Sách Thanh Toán</h1>
        <p className="payment-intro">
          Chúng mình hỗ trợ nhiều hình thức thanh toán linh hoạt và tiện lợi, phù hợp với nhu cầu của khách hàng.
        </p>

        <h3>Hình thức thanh toán:</h3>
        <ul>
          <li><strong>Tiền mặt:</strong> Thanh toán trực tiếp tại cửa hàng.</li>
          <li><strong>Chuyển khoản:</strong> Qua tài khoản ngân hàng chính thức của cửa hàng.</li>
          <li><strong>QR Code:</strong> Quét mã QR tại quầy thu ngân để thanh toán nhanh chóng.</li>
        </ul>

        <div className="payment-note">
          <h3>Quy định thêm:</h3>
          <ul>
            <li>Các dịch vụ có giá trị lớn hoặc đặt chỗ trong giờ cao điểm có thể yêu cầu đặt cọc.</li>
            <li>Bee Pet Shop hỗ trợ xuất hóa đơn theo yêu cầu của khách hàng.</li>
            <li>Chính sách hoàn tiền hoặc đổi lịch sẽ được hỗ trợ tùy theo từng trường hợp cụ thể.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}