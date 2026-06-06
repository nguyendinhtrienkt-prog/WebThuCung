import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/ComboThangCho.css";

export default function ComboThangCho() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Combo Spa Tháng Cho Chó" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Spa - Grooming", to: "/DichVu/Pet-spa-grooming" },
          { name: "Dog Spa", to: "/DichVu/Pet-spa-grooming/Dog-spa" },
          { name: "Combo Spa Tháng Cho Chó", to: "/DichVu/Pet-spa-grooming/Dog-spa/Combo-thang-cho" }
        ]} 
      />
      <div className="comboC-content">
        <h1>COMBO SPA THÁNG CHO CHÓ</h1>
        
        <div className="comboC-banner-gallery">
          <img src="/Petcare4.png" alt="Combo spa 1" />
          <img src="/Petcare2.png" alt="Combo spa 2" />
        </div>

        <div className="comboC-table-wrapper">
          <table className="comboC-table">
            <thead>
              <tr>
                <th>Cân nặng</th>
                <th>Giá gốc (4 lần)</th>
                <th>Ưu đãi</th>
                <th>Giá combo tháng</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt;3kg</td><td>640.000</td><td>10%</td><td>576.000</td></tr>
              <tr><td>3.1-5kg</td><td>760.000</td><td>10%</td><td>684.000</td></tr>
              <tr><td>5.1-7kg</td><td>880.000</td><td>12%</td><td>774.000</td></tr>
              <tr><td>7.1-10kg</td><td>1.000.000</td><td>15%</td><td>850.000</td></tr>
              <tr><td>10.1-15kg</td><td>1.160.000</td><td>15%</td><td>986.000</td></tr>
              <tr><td>15.1-20kg</td><td>1.320.000</td><td>20%</td><td>1.056.000</td></tr>
              <tr><td>20.1-25kg</td><td>1.560.000</td><td>20%</td><td>1.248.000</td></tr>
              <tr><td>25.1-30kg</td><td>1.840.000</td><td>20%</td><td>1.472.000</td></tr>
              <tr><td>30.1-40kg</td><td>2.200.000</td><td>20%</td><td>1.760.000</td></tr>
              <tr><td>&gt;40kg</td><td>2.800.000</td><td>20%</td><td>2.240.000</td></tr>
            </tbody>
          </table>
        </div>

        <div className="termsC-section">
          <h3>ĐIỀU KIỆN ÁP DỤNG</h3>
          <ul>
            <li>Thanh toán full combo trong buổi đầu tiên.</li>
            <li>Chỉ áp dụng 1 bé / combo.</li>
            <li>Có hiệu lực trong vòng 1 tháng (4 lần) kể từ ngày sử dụng gói đầu tiên.</li>
            <li>Chỉ có combo tháng cho gói Spa.</li>
            <li>Không hoàn, đổi trả khi không sử dụng hết combo.</li>
          </ul>

          <div className="familyC-discount">
            <p><strong>Đối với gia đình đông con:</strong></p>
            <p>• 2 bé giảm thêm 5% tổng combo.</p>
            <p>• 3 bé trở lên giảm thêm 10% combo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}