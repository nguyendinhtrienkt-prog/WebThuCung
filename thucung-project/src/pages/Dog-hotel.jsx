import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function DogHotel() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Dog Hotel" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Hotel", to: "/DichVu/Pet-hotel" },
          { name: "Dog Hotel", to: "/DichVu/Pet-hotel/Dog-hotel" }
        ]} 
      />

      <h1 className="Service-title">DOG HOTEL</h1>
      
      <div className="services-list">
        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-theo-gio-cho" className="service-item">
          <img src="/AnhChoMeo11.jpeg" alt="Hotel theo giờ" />
          <h2>Hotel gửi theo giờ cho chó</h2>
          <p>Nhận giữ bé theo giờ (từ 9h-21h mỗi ngày)</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-VIP-cho" className="service-item">
          <img src="/AnhChoMeo12.jpeg" alt="Hotel VIP cho chó" />
          <h2>Hotel VIP cho chó</h2>
          <p>Giá: 250k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 2 cử pate theo nhu cầu / cơm thịt gà, bò, heo luộc, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-deluxe-cho" className="service-item">
          <img src="/AnhChoMeo13.jpeg" alt="Hotel Deluxe cho chó" />
          <h2>Hotel Deluxe cho chó</h2>
          <p>Giá: 130k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-standard-cho" className="service-item">
          <img src="/AnhChoMeo14.jpeg" alt="Hotel Standard cho chó" />
          <h2>Hotel Standard cho chó</h2>
          <p>Giá: 170k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt</p>
        </NavLink>
      </div>
    </div>
  );
}