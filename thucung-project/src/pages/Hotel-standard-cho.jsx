import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelStandardCho.css";

export default function HotelStandardCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel Standard Cho Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Dog Hotel", to: "/DichVu/Pet-hotel/Dog-hotel" },
          { name: "Hotel Standard Cho Chó", to: "/DichVu/Pet-hotel/Dog-hotel/Hotel-standard-cho" }
        ]} 
      />
      
      <div className="hotelStandardC-content">
        <h1>HOTEL STANDARD CHO CHÓ</h1>

        <div className="hotelStandardC-banner">
          <img src="/Petcare8.png" alt="Hotel Standard Chó" />
        </div>
        
        <div className="hotelStandardC-table-wrapper">
          <table className="hotelStandardC-table">
            <thead>
              <tr>
                <th>Hạng cân</th>
                <th>Giá (Ngày)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Dưới 15kg</td><td>130.000đ</td></tr>
              <tr><td>Trên 15kg</td><td>180.000đ</td></tr>
            </tbody>
          </table>
        </div>

        <div className="hotelStandardC-features">
          <h3>Tiện ích Standard:</h3>
          <ul>
            <li><strong>Chế độ dinh dưỡng:</strong> Hạt ăn uống tự do 24/24.</li>
            <li><strong>Không gian lưu trú:</strong> Lồng riêng biệt, trang bị nệm êm ái.</li>
            <li><strong>Tiện ích phòng:</strong> Phòng máy lạnh, máy lọc không khí.</li>
            <li><strong>Vệ sinh:</strong> Dọn dẹp tối thiểu 2 lần/ngày, xịt khử khuẩn định kỳ.</li>
          </ul>
        </div>

        <div className="hotelStandardC-promotion">
          <h3>Ưu đãi đặc biệt:</h3>
          <ul>
            <li>✨ <strong>Gửi trên 5 ngày:</strong> Giảm 5% + Miễn phí Spa (áp dụng bé dưới 10kg).</li>
            <li>✨ <strong>Gửi trên 10 ngày:</strong> Giảm 10% + Miễn phí Spa (áp dụng bé dưới 10kg).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}