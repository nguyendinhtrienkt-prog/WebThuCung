import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelTheoGioMeo.css";

export default function HotelTheoGioMeo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel Gửi Theo Giờ Cho Mèo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Cat Hotel", to: "/DichVu/Pet-hotel/Cat-hotel" },
          { name: "Hotel Gửi Theo Giờ Cho Mèo", to: "/DichVu/Pet-hotel/Cat-hotel/Hotel-theo-gio-meo" }
        ]} 
      />
      
      <div className="hotelM-content">
        <h1>HOTEL GỬI THEO GIỜ CHO MÈO</h1>
        
        <div className="hotelM-intro">
          <p>Dịch vụ gửi mèo theo giờ tại PetCare mang đến không gian nghỉ ngơi an toàn, sạch sẽ và thoải mái cho các "hoàng thượng" khi bạn bận rộn việc đột xuất.</p>
        </div>

        <div className="hotelM-table-wrapper">
          <table className="hotelM-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Giá (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1 - 3 giờ</td><td>40.000</td></tr>
              <tr><td>4 - 6 giờ</td><td>70.000</td></tr>
              <tr><td>7 - 9 giờ</td><td>100.000</td></tr>
              <tr><td>Trên 10 giờ</td><td>130.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="hotelM-services">
          <h3>Tiện ích và Dịch vụ:</h3>
          <ul>
            <li>Hạt ăn uống tự do 24/24 (được nạp đầy liên tục).</li>
            <li>Có phục vụ thêm pate, soup nếu khách có yêu cầu (phí tùy loại).</li>
            <li>Nước sạch được thay mới thường xuyên.</li>
            <li>Không gian thoáng mát, đảm bảo yên tĩnh cho bé nghỉ ngơi.</li>
            <li>Nhân viên trực, quan sát và hỗ trợ bé 24/24.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}