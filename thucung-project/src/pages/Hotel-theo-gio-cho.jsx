import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/HotelTheoGioCho.css";

export default function HotelTheoGioCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Hotel Gửi Theo Giờ Cho Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Dog Hotel", to: "/DichVu/Pet-hotel/Dog-hotel" },
          { name: "Hotel Gửi Theo Giờ Cho Chó", to: "/DichVu/Pet-hotel/Dog-hotel/Hotel-theo-gio-cho" }
        ]} 
      />
      
      <div className="hotelC-content">
        <h1>HOTEL GỬI THEO GIỜ CHO CHÓ</h1>
        
        <div className="hotelC-intro">
          <p>Dịch vụ gửi chó theo giờ tại PetCare mang đến không gian nghỉ ngơi an toàn, sạch sẽ và thoải mái cho các "người bạn bốn chân" khi bạn bận rộn việc đột xuất.</p>
        </div>

        <div className="hotelC-table-wrapper">
          <table className="hotelC-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Giá (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1 - 3 giờ</td><td>60.000</td></tr>
              <tr><td>4 - 6 giờ</td><td>100.000</td></tr>
              <tr><td>7 - 9 giờ</td><td>150.000</td></tr>
              <tr><td>Trên 10 giờ</td><td>200.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="hotelC-services">
          <h3>Tiện ích và Dịch vụ:</h3>
          <ul>
            <li>Hạt ăn uống tự do 24/24 (được nạp đầy liên tục).</li>
            <li>Có phục vụ thêm pate, soup nếu khách có yêu cầu (phí tùy loại).</li>
            <li>Nước sạch được thay mới thường xuyên.</li>
            <li>Không gian sạch sẽ, vệ sinh chuồng thường xuyên.</li>
            <li>Nhân viên trực, quan sát và hỗ trợ bé 24/24.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}