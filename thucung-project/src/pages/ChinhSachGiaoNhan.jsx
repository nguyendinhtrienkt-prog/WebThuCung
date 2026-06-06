import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/ChinhSachGiaoNhan.css";

export default function ChinhSachGiaoNhan() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Chính Sách Giao Nhận" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Chính Sách Giao Nhận", to: "/ChinhSachGiaoNhan" }
        ]} 
      />

      <div className="policyN-content">
        <h1>Chính Sách Giao – Nhận Thú Cưng Tại Nhà</h1>
        <p className="introN-text">
          Pet Care Shop cung cấp dịch vụ đưa đón thú cưng tại nhà nhằm hỗ trợ khách hàng bận rộn 
          vẫn có thể sử dụng dịch vụ chăm sóc cho Boss một cách thuận tiện nhất.
        </p>

        <h3>Phạm vi và điều kiện áp dụng:</h3>
        <ul>
          <li><strong>Phạm vi:</strong> Áp dụng trong bán kính 5km tính từ cửa hàng (Kon Tum và các khu vực lân cận).</li>
          <li><strong>Chi phí:</strong> Phí vận chuyển sẽ được nhân viên thông báo rõ ràng trước khi xác nhận lịch trình.</li>
          <li><strong>Cam kết:</strong> Nhân viên Pet Care đảm bảo vận chuyển thú cưng an toàn, đúng giờ và thân thiện.</li>
          <li><strong>Dịch vụ hỗ trợ:</strong> Dịch vụ đưa đón áp dụng cho các hạng mục: grooming, tắm – spa và lưu trú.</li>
        </ul>
      </div>
    </div>
  );
}