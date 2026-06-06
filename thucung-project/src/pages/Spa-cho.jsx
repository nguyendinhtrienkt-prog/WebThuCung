import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/SpaCho.css";

export default function SpaCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Spa Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Dog Spa", to: "/DichVu/Pet-spa-grooming/Dog-spa" },
          { name: "Spa Chó", to: "/DichVu/Pet-spa-grooming/Dog-spa/Spa-cho" }
        ]} 
      />
      <div className="spaC-content">
        <h1>SPA CHÓ</h1>
        
        <div className="spaC-banner-gallery">
          <img src="/Petcare6.png" alt="Spa 1" />
          <img src="/Petcare3.png" alt="Spa 2" />
        </div>

        <div className="spaC-table-wrapper">
          <table className="spaC-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Spa</th>
                <th>Spa combo</th>
                <th>groom</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;3kg</td><td>100.000</td><td>160.000</td><td>290.000</td></tr>
              <tr><td>3.1-5kg</td><td>130.000</td><td>190.000</td><td>320.000</td></tr>
              <tr><td>5.1-7kg</td><td>160.000</td><td>220.000</td><td>350.000</td></tr>
              <tr><td>7.1-10kg</td><td>190.000</td><td>250.000</td><td>380.000</td></tr>
              <tr><td>10.1-15kg</td><td>230.000</td><td>290.000</td><td>420.000</td></tr>
              <tr><td>15.1-20kg</td><td>270.000</td><td>330.000</td><td>510.000</td></tr>
              <tr><td>20.1-25kg</td><td>330.000</td><td>390.000</td><td>590.000</td></tr>
              <tr><td>25.1-30kg</td><td>400.000</td><td>460.000</td><td>660.000</td></tr>
              <tr><td>30.1-40kg</td><td>590.000</td><td>550.000</td><td>750.000</td></tr>
              <tr><td>&gt;40kg</td><td>640.000</td><td>700.000</td><td>900.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="spaC-table-wrapper">
          <table className="spaC-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Cắt móng, mài móng</th>
                <th>Vệ sinh tai</th>
                <th>Cạo đệm chân, bụng</th>
                <th>Cạo toàn thân</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;10kg</td><td>50.000</td><td>60.000</td><td>50.000</td><td>180.000</td></tr>
              <tr><td>10.1-20kg</td><td>100.000</td><td>110.000</td><td>100.000</td><td>250.000</td></tr>
              <tr><td>&gt;20kg</td><td>150.000</td><td>160.000</td><td>150.000</td><td>320.000</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}