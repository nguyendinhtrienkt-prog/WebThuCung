import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelDeluxeCho.css"; // Dùng chung file CSS với Deluxe Mèo

export default function HotelDeluxeCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel Deluxe Cho Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Dog Hotel", to: "/DichVu/Pet-hotel/Dog-hotel" },
          { name: "Hotel Deluxe Cho Chó", to: "/DichVu/Pet-hotel/Dog-hotel/Hotel-deluxe-cho" }
        ]} 
      />
      
      <div className="hotelDeluxeC-content">
        <h1>HOTEL DELUXE CHO CHÓ</h1>

        <div className="hotelDeluxeC-banner">
          <img src="/Petcare8.png" alt="Hotel Deluxe Chó" />
        </div>
        
        <div className="hotelDeluxeC-table-wrapper">
          <table className="hotelDeluxeC-table">
            <thead>
              <tr>
                <th>Hạng cân</th>
                <th>Giá (Ngày)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Dưới 15kg</td><td>170.000đ</td></tr>
              <tr><td>Trên 15kg</td><td>220.000đ</td></tr>
              <tr><td>Bé thứ 2</td><td>Giảm 5%</td></tr>
              <tr><td>Từ bé thứ 3 trở lên</td><td>Giảm 15%</td></tr>
            </tbody>
          </table>
        </div>

        <div className="hotelDeluxeC-features">
          <h3>Trải nghiệm Deluxe:</h3>
          <ul>
            <li><strong>Chế độ dinh dưỡng:</strong> Shop chuẩn bị 2 cữ hạt & 1 cữ cơm thịt xay/pate theo nhu cầu.</li>
            <li><strong>Không gian lưu trú:</strong> Phòng gỗ riêng biệt, ấm cúng.</li>
            <li><strong>Tiện ích phòng:</strong> Phòng máy lạnh, vệ sinh 2 lần/ngày, xịt khử khuẩn định kỳ.</li>
            <li><strong>Hoạt động:</strong> Thả chơi, không nhốt (với điều kiện bé đủ sức khỏe và lành tính).</li>
          </ul>
        </div>

        <div className="hotelDeluxeC-promotion">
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