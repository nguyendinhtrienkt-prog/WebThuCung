import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/TamCombo.css";

export default function TamCombo() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Tắm Combo" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Self - Service Wash", to: "/DichVu/Self-service-wash" },
          { name: "Tắm Combo", to: "/DichVu/Self-service-wash/Tam-combo" }
        ]} 
      />
      
      <div className="tamcombo-content">
        <h1>TẮM COMBO</h1>

        <div className="tamcombo-banner">
          <img src="/Petcare10.png" alt="Tắm Combo" />
        </div>

        <div className="tamcombo-process">
          <h3>Quy trình gói tắm combo:</h3>
          <ol>
            <li>Kiểm tra tổng quát da, lông, sức khoẻ; Tư vấn kiểu cắt phù hợp.</li>
            <li>Chải lông rối, gỡ rối cơ bản.</li>
            <li>Cắt móng, mài móng.</li>
            <li>Cạo đệm chân.</li>
            <li>Cạo hậu môn.</li>
            <li>Vệ sinh tai bằng gel chuyên dụng.</li>
            <li>Vệ sinh mắt, mũi.</li>
            <li>Tắm massage 2 lần bằng sữa tắm nước hoa, nước ấm.</li>
            <li>Sấy khô bằng lồng sấy, máy sấy chuyên giúp bé tránh tình trạng viêm da, ẩm da do thời tiết ẩm hay cảm lạnh.</li>
            <li>Vệ sinh tai lần 2.</li>
            <li>Thoa dưỡng lông, xịt nước hoa.</li>
            <li>Kiểm tra sau dịch vụ.</li>
          </ol>
        </div>

        <div className="tamcombo-reason">
          <h2>Vì sao nên thường xuyên tắm vệ sinh cho thú cưng? – Pet Care mách sen lý do cực thuyết phục!</h2>
          <p>Việc tắm rửa định kỳ không chỉ giúp thú cưng sạch sẽ, thơm tho mà còn là một phần quan trọng trong chăm sóc sức khỏe tổng thể cho boss. Pet Care bật mí ngay 3 lý do “không thể làm ngơ” dưới đây:</p>
          
          <div className="reason-item">
            <h4>🛡️ 1. Giúp thú cưng phòng tránh các bệnh ngoài da</h4>
            <p>Việc tắm rửa định kỳ bằng sữa tắm chuyên dụng, kết hợp vệ sinh kỹ càng sẽ giúp loại bỏ bụi bẩn, tế bào chết, từ đó phòng ngừa hiệu quả các bệnh như nấm, ghẻ, viêm da.</p>
          </div>

          <div className="reason-item">
            <h4>🌸 2. Giữ cho boss luôn sạch sẽ và thơm lâu</h4>
            <p>Tại Pet Care, các bé được sử dụng sữa tắm chuyên dụng giúp lưu hương lâu. Nhờ vậy, các bé không chỉ sạch mà còn giữ được mùi thơm mát dễ chịu suốt cả ngày dài!</p>
          </div>

          <div className="reason-item">
            <h4>✨ 3. Làm đẹp – cho boss "tỏa sáng" mọi lúc mọi nơi!</h4>
            <p>Chăm chút ngoại hình giúp boss luôn xinh đẹp và phong cách. Kết hợp với những phụ kiện xinh xắn, boss sẽ có ngay diện mạo lung linh để trở thành tâm điểm của mọi ánh nhìn.</p>
          </div>
        </div>

        <div className="tamcombo-footer">
          <h3>Pet Care – Chăm sóc boss từ những điều nhỏ nhất</h3>
          <p>Tại Pet Care Spa, chúng mình hiểu rằng mỗi bé đều là một “thiên thần nhỏ”. Tất cả dịch vụ đều sử dụng sản phẩm an toàn, quy trình chuẩn sạch – khô – thơm – thoáng.</p>
          <ul>
            <li>Tắm gội chuyên sâu</li>
            <li>Cắt tỉa lông cơ bản</li>
            <li>Vệ sinh tai, cắt móng, làm sạch tuyến hôi</li>
            <li>Gói spa toàn diện dành cho boss siêu xịn</li>
          </ul>
        </div>
      </div>
    </div>
  );
}