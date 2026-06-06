import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function PetShipping() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Pet Shipping" 
          links={[
            { name: "Trang chủ", to: "/" },
            { name: "Dịch Vụ", to: "/DichVu" },
            { name: "Pet Shipping", to: "/DichVu/Pet-shipping" }
          ]} 
      />

      <h1 className="Service-title">PET SHIPPING</h1>
            
      <div className="services-list">
        <NavLink to="/DichVu/Pet-shipping/Dich-vu-dua-don-thu-cung-tan-noi-Kon-Tum" className="service-item">
          <img src="/AnhChoMeo18.jpeg" alt="Đưa đón" />
          <h2>Pet Shipping - Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum Uy Tín</h2>
          <p>Bạn đang cần tìm một địa chỉ cung cấp dịch vụ đưa đón thú cưng tận nơi Kon Tum để hỗ trợ khi quá bận rộn, không thể tự mình đưa boss đi spa, khám bệnh hay khách sạn thú cưng?</p>
        </NavLink>
      </div>
    </div>
  );
}