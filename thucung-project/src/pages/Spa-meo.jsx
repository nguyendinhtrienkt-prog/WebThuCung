import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/SpaMeo.css";

export default function SpaMeo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Spa Mèo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Cat Spa", to: "/DichVu/Pet-spa-grooming/Cat-spa" },
          { name: "Spa Mèo", to: "/DichVu/Pet-spa-grooming/Cat-spa/Spa-meo" }
        ]} 
      />
      <div className="spaM-content">
        <h1>SPA MÈO</h1>
        
        <div className="spaM-banner-gallery">
          <img src="/Petcare5.png" alt="Spa 1" />
          <img src="/Petcare3.png" alt="Spa 2" />
        </div>

        <div className="spaM-table-wrapper">
          <table className="spaM-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Spa</th>
                <th>Spa combo</th>
                <th>Groom</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;2kg</td><td>90.000</td><td>150.000</td><td>250.000</td></tr>
              <tr><td>2.1-4kg</td><td>120.000</td><td>180.000</td><td>290.000</td></tr>
              <tr><td>4.1-6kg</td><td>150.000</td><td>210.000</td><td>330.000</td></tr>
              <tr><td>&gt;6kg</td><td>180.000</td><td>240.000</td><td>380.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="spaM-table-wrapper">
          <table className="spaM-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Cắt móng, mài móng</th>
                <th>Vệ sinh tai</th>
                <th>Cạo đệm chân, bụng</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;3kg</td><td>40.000</td><td>50.000</td><td>40.000</td></tr>
              <tr><td>3.1-6kg</td><td>70.000</td><td>80.000</td><td>70.000</td></tr>
              <tr><td>&gt;6kg</td><td>100.000</td><td>110.000</td><td>100.000</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}