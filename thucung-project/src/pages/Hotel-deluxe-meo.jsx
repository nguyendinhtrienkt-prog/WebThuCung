import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelDeluxeMeo.css";

export default function HotelDeluxeMeo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel Deluxe Cho Mèo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Cat Hotel", to: "/DichVu/Pet-hotel/Cat-hotel" },
          { name: "Hotel Deluxe Cho Mèo", to: "/DichVu/Pet-hotel/Cat-hotel/Hotel-deluxe-meo" }
        ]} 
      />
      
      <div className="hotelDeluxeM-content">
        <h1>HOTEL DELUXE CHO MÈO</h1>

        <div className="hotelDeluxeM-banner">
          <img src="/Petcare7.png" alt="Hotel Deluxe Mèo" />
        </div>
        
        <div className="hotelDeluxeM-table-wrapper">
          <table className="hotelDeluxeM-table">
            <thead>
              <tr>
                <th>Dịch vụ</th>
                <th>Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Giá cơ bản / ngày / bé</td><td>150.000đ</td></tr>
              <tr><td>Bé thứ 2</td><td>Giảm 5%</td></tr>
              <tr><td>Từ bé thứ 3</td><td>Giảm 15%</td></tr>
            </tbody>
          </table>
        </div>

        <div className="hotelDeluxeM-features">
          <h3>Trải nghiệm Deluxe:</h3>
          <ul>
            <li><strong>Chế độ dinh dưỡng:</strong> Shop chuẩn bị 2 cữ hạt & 1 cữ pate đầy đủ dinh dưỡng.</li>
            <li><strong>Không gian lưu trú:</strong> Phòng gỗ riêng biệt, trang bị nệm êm ái & khay cát đất sét riêng.</li>
            <li><strong>Tiện ích phòng:</strong> Máy lạnh, máy lọc không khí và không gian đón ánh nắng trực tiếp.</li>
            <li><strong>Vệ sinh:</strong> Dọn dẹp tối thiểu 2 lần/ngày, xịt khử khuẩn định kỳ đảm bảo sạch sẽ.</li>
          </ul>
        </div>

        <div className="hotelDeluxeM-promotion">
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