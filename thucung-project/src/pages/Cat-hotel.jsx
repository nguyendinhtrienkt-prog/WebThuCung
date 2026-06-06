import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function CatHotel() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Cat Hotel" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Cat Hotel", to: "/DichVu/Pet-hotel/Cat-hotel" }
        ]} 
      />
      
      <h1 className="Service-title">CAT HOTEL</h1>
      
      <div className="services-list">
        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-theo-gio-meo" className="service-item">
          <img src="/AnhChoMeo7.jpeg" alt="Hotel theo giờ" />
          <h2>Hotel gửi theo giờ cho mèo</h2>
          <p>Nhận giữ bé theo tiếng trong ngày từ 9h - 21h</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-VIP-meo" className="service-item">
          <img src="/AnhChoMeo8.jpeg" alt="Hotel VIP cho mèo" />
          <h2>Hotel VIP cho mèo</h2>
          <p>Giá 230k/ngày Đồ ăn shop chuẩn bị, 1 cữ hạt, 2 cữ pate theo nhu cầu / thịt gà, bò, heo luộc, cát đậu nành, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-deluxe-meo" className="service-item">
          <img src="/AnhChoMeo9.jpeg" alt="Hotel Deluxe cho mèo" />
          <h2>Hotel Deluxe cho mèo</h2>
          <p>Giá 150k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-standard-meo" className="service-item">
          <img src="/AnhChoMeo10.jpeg" alt="Hotel Standard cho mèo" />
          <h2>Hotel Standard cho mèo</h2>
          <p>Giá 110k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt</p>
        </NavLink>
      </div>
    </div>
  );
}