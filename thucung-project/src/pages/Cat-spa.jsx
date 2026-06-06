import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function CatSpa() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Cat Spa" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Cat Spa", to: "/DichVu/Pet-spa-grooming/Cat-spa" }
        ]} 
      />

      <h1 className="Service-title">CAT SPA</h1>
      
      <div className="services-list">
        <NavLink to="/DichVu/Pet-spa-grooming/Cat-spa/Combo-thang-meo" className="service-item">
          <img src="/AnhChoMeo3.jpeg" alt="Combo spa" />
          <h2>Combo spa tháng cho mèo</h2>
          <p>Bảng giá dịch vụ spa mèo theo số kg/tháng</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-spa-grooming/Cat-spa/Spa-meo" className="service-item">
          <img src="/AnhChoMeo4.jpeg" alt="Spa cơ bản" />
          <h2>Spa Mèo</h2>
          <p>Bảng giá dịch vụ spa mèo theo số kí.</p>
        </NavLink>
      </div>
    </div>
  );
}