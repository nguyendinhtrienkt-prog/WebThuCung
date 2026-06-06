import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function SelfServiceWash() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Self - Service Wash" 
          links={[
            { name: "Trang chủ", to: "/" },
            { name: "Dịch Vụ", to: "/DichVu" },
            { name: "Self - Service Wash", to: "/DichVu/Self-service-wash" }
          ]} 
      />

      <h1 className="Service-title">SELF - SERVICE WASH</h1>
            
      <div className="services-list">
        <NavLink to="/DichVu/Self-service-wash/Tam-cat" className="service-item">
          <img src="/AnhChoMeo15.jpeg" alt="Tắm cắt" />
          <h2>Tắm cắt - Grooming</h2>
          <p>Quy trình gói tắm cắt cơ bản</p>
        </NavLink>
      
        <NavLink to="/DichVu/Self-service-wash/Tam-combo" className="service-item">
          <img src="/AnhChoMeo16.jpeg" alt="Tắm combo" />
          <h2>Tắm combo</h2>
          <p>Quy trình gói tắm combo</p>
        </NavLink>

        <NavLink to="/DichVu/Self-service-wash/Tam-co-ban" className="service-item">
          <img src="/AnhChoMeo17.jpeg" alt="Tắm cơ bản" />
          <h2>Tắm cơ bản</h2>
          <p>Quy trình gói tắm cơ bản</p>
        </NavLink>
      </div>
    </div>
  );
}