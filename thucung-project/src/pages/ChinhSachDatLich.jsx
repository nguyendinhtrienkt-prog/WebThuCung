import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/ChinhSachDatLich.css";

export default function ChinhSachDatLich() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Chính Sách Đặt Lịch" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Chính Sách Đặt Lịch", to: "/ChinhSachDatLich" }
        ]} 
      />
      
      <div className="policy-content">
        <h1>Chính Sách Đặt Lịch Hẹn Dịch Vụ</h1>
        <p className="intro-text">
          Để đảm bảo chất lượng chăm sóc và hạn chế tình trạng quá tải, Pet Care Shop khuyến khích 
          khách hàng đặt lịch hẹn trước khi sử dụng các dịch vụ spa, grooming hoặc lưu trú.
        </p>

        <h3>Hình thức đặt lịch:</h3>
        <ul>
          <li><strong>Qua điện thoại:</strong> 0123 456 789</li>
          <li><strong>Nhắn tin fanpage:</strong> <a>Pet Care Shop – Thức ăn, Phụ kiện, Lưu trú thú cưng Kon Tum</a></li>
          <li><strong>Trực tiếp tại cửa hàng:</strong> 704 Phan Đình Phùng, Phường Kon Tum, tỉnh Quảng Ngãi</li>
        </ul>

        <div className="note-box">
          <h3>Lưu ý:</h3>
          <ul>
            <li>Khuyến khích đặt lịch trước ít nhất 1–2 ngày, đặc biệt vào cuối tuần hoặc dịp lễ.</li>
            <li>Vui lòng báo huỷ hoặc thay đổi lịch hẹn ít nhất 4 giờ trước giờ đã đặt.</li>
            <li>Với các dịch vụ grooming combo hoặc lưu trú, Pet Care có thể yêu cầu đặt cọc trước để giữ chỗ.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}