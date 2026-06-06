import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelVIPCho.css";

export default function HotelVIPCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel VIP Cho Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Dog Hotel", to: "/DichVu/Pet-hotel/Dog-hotel" },
          { name: "Hotel VIP Cho Chó", to: "/DichVu/Pet-hotel/Dog-hotel/Hotel-VIP-cho" }
        ]} 
      />
      
      <div className="hotelVIPc-content">
        <h1>HOTEL VIP CHO CHÓ</h1>
        
        <div className="hotelVIPc-banner">
          <img src="/Petcare8.png" alt="Hotel VIP Chó" />
        </div>

        <div className="hotelVIPc-table-wrapper">
          <table className="hotelVIPc-table">
            <thead>
              <tr>
                <th>Hạng cân</th>
                <th>Giá (Ngày)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dưới 15kg</td>
                <td>250.000đ</td>
              </tr>
              <tr>
                <td>Trên 15kg</td>
                <td>300.000đ</td>
              </tr>
              <tr>
                <td>Bé thứ 2</td>
                <td>Giảm 5%</td>
              </tr>
              <tr>
                <td>Bé thứ 3 trở lên</td>
                <td>Giảm 15%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="hotelVIPc-features">
          <h3>Trải nghiệm đẳng cấp tại phòng VIP:</h3>
          <ul>
            <li><strong>Chế độ dinh dưỡng:</strong> Shop chuẩn bị sẵn 1 cữ hạt & 2 cữ pate (hoặc cơm thịt gà, bò, heo luộc) theo nhu cầu của bé.</li>
            <li><strong>Không gian lưu trú:</strong> Phòng gỗ riêng biệt, ấm cúng và sang trọng.</li>
            <li><strong>Vệ sinh & Tiện nghi:</strong> Vệ sinh chuồng 2 lần/ngày, phòng luôn có máy lạnh, xịt khử khuẩn định kỳ.</li>
            <li><strong>Hoạt động:</strong> Thả chơi, không nhốt (với điều kiện bé đủ sức khỏe và lành tính).</li>
          </ul>
        </div>

        <div className="hotelVIPc-promotion">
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