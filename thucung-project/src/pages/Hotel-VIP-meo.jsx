import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelVIPMeo.css";

export default function HotelVIPMeo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel VIP Cho Mèo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Cat Hotel", to: "/DichVu/Pet-hotel/Cat-hotel" },
          { name: "Hotel VIP Cho Mèo", to: "/DichVu/Pet-hotel/Cat-hotel/Hotel-VIP-meo" }
        ]} 
      />
      
      <div className="hotelVIPm-content">
        <h1>HOTEL VIP CHO MÈO</h1>
        
        <div className="hotelVIPm-banner">
          <img src="/Petcare7.png" alt="Hotel VIP Mèo" />
        </div>

        <div className="hotelVIPm-table-wrapper">
          <table className="hotelVIPm-table">
            <thead>
              <tr>
                <th>Dịch vụ</th>
                <th>Giá</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Giá cơ bản / ngày / bé</td>
                <td>230.000đ</td>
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

        <div className="hotelVIPm-features">
          <h3>Trải nghiệm đẳng cấp tại phòng VIP:</h3>
          <ul>
            <li><strong>Chế độ dinh dưỡng:</strong> Shop chuẩn bị sẵn 1 cữ hạt & 2 cữ pate (hoặc thịt gà, bò, heo luộc) theo nhu cầu của bé.</li>
            <li><strong>Không gian lưu trú:</strong> Phòng gỗ riêng biệt, ấm cúng và sang trọng.</li>
            <li><strong>Vệ sinh & Tiện nghi:</strong> Sử dụng cát đậu nành cao cấp, vệ sinh chuồng 2 lần/ngày, phòng luôn có máy lạnh và xịt khử khuẩn định kỳ.</li>
            <li><strong>Chăm sóc đặc biệt:</strong> Miễn phí dịch vụ vệ sinh tai và cắt móng.</li>
          </ul>
        </div>

        <div className="hotelVIPm-promotion">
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