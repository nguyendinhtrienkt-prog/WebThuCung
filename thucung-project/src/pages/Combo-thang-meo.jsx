import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/ComboThangMeo.css";

export default function ComboThangMeo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Combo spa tháng cho mèo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Cat Spa", to: "/DichVu/Pet-spa-grooming/Cat-spa" },
          { name: "Combo spa tháng cho mèo", to: "/DichVu/Pet-spa-grooming/Cat-spa/Combo-thang-meo" }
        ]} 
      />

      <div className="comboM-content">
        <h1>COMBO SPA THÁNG CHO MÈO</h1>
        
        <div className="comboM-banner-gallery">
          <img src="/Petcare1.png" alt="Combo spa 1" />
          <img src="/Petcare2.png" alt="Combo spa 2" />
        </div>

        <div className="comboM-table-wrapper">
          <table className="comboM-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Giá gốc (4 lần)</th>
                <th>Ưu đãi</th>
                <th>Giá combo tháng</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;2kg</td><td>400.000</td><td>10%</td><td>360.000</td></tr>
              <tr><td>2.1-5kg</td><td>600.000</td><td>12%</td><td>528.000</td></tr>
              <tr><td>5.1-7kg</td><td>800.000</td><td>15%</td><td>680.000</td></tr>
              <tr><td>7.1-10kg</td><td>1.000.000</td><td>20%</td><td>800.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="termsM-section">
          <h3>ĐIỀU KIỆN ÁP DỤNG</h3>
          <ul>
            <li>Thanh toán full combo trong buổi đầu tiên.</li>
            <li>Chỉ áp dụng 1 bé / combo.</li>
            <li>Có hiệu lực trong vòng 1 tháng (4 lần) kể từ ngày sử dụng gói đầu tiên.</li>
            <li>Chỉ có combo tháng cho gói Spa.</li>
            <li>Không hoàn, đổi trả khi không sử dụng hết combo.</li>
          </ul>
          
          <div className="familyM-discount">
            <p><strong>Đối với gia đình đông con:</strong></p>
            <p>• 2 bé giảm thêm 5% tổng combo.</p>
            <p>• 3 bé trở lên giảm thêm 10% combo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}