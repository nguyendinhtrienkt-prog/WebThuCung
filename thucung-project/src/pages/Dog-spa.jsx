import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function DogSpa() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Dog Spa" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Dog Spa", to: "/DichVu/Pet-spa-grooming/Dog-spa" }
        ]} 
      />

      <h1 className="Service-title">DOG SPA</h1>
      
      <div className="services-list">
        <NavLink to="/DichVu/Pet-spa-grooming/Dog-spa/Combo-thang-cho" className="service-item">
          <img src="/AnhChoMeo5.jpeg" alt="Combo spa" />
          <h2>Combo spa tháng cho chó</h2>
          <p>Bảng giá dịch vụ spa chó theo số kg/tháng</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-spa-grooming/Dog-spa/Spa-cho" className="service-item">
          <img src="/AnhChoMeo6.jpeg" alt="Spa cơ bản" />
          <h2>Spa Chó</h2>
          <p>Bảng giá dịch vụ spa chó theo số kí.</p>
        </NavLink>
      </div>
    </div>
  );
}