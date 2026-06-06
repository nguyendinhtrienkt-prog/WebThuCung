import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function PetSpaGrooming() {
    return (
        <div className="Service-page">
            <Breadcrumb 
                title="Pet Spa - Grooming" 
                links={[
                    { name: "Trang chủ", to: "/" },
                    { name: "Dịch Vụ", to: "/DichVu" },
                    { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" }
                ]} 
            />

            <h1 className="Service-title">PET SPA - GROOMING</h1>
                  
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