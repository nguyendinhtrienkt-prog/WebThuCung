import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/TamCoBan.css";

export default function TamCoBan() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Tắm Cơ Bản" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Self - Service Wash", to: "/DichVu/Self-service-wash" },
          { name: "Tắm Cơ Bản", to: "/DichVu/Self-service-wash/Tam-co-ban" }
        ]} 
      />
      
      <div className="tamcoban-content">
        <h1>TẮM CƠ BẢN</h1>

        <div className="tamcoban-banner">
          <img src="/Petcare3.png" alt="Tắm Cơ Bản" />
        </div>

        <div className="tamcoban-process">
          <h3>Quy trình gói tắm cơ bản:</h3>
          <ol>
            <li>Kiểm tra tổng quát.</li>
            <li>Tắm & massage 2 lần bằng sữa tắm nước hoa, nước ấm.</li>
            <li>Sấy khô bằng lồng sấy, máy sấy chuyên dụng giúp bé tránh tình trạng viêm da, nấm da do thời tiết hay cảm lạnh.</li>
            <li>Thoa dưỡng lông, xịt nước hoa.</li>
            <li>Kiểm tra sau dịch vụ.</li>
          </ol>
        </div>

        <div className="tamcoban-reason">
          <h2>Vì sao nên thường xuyên tắm vệ sinh cho thú cưng? – Pet Care mách sen lý do cực thuyết phục!</h2>
          <p>Việc tắm rửa định kỳ không chỉ giúp thú cưng sạch sẽ, thơm tho mà còn là một phần quan trọng trong chăm sóc sức khỏe tổng thể. Pet Care bật mí ngay 3 lý do "không thể làm ngơ" dưới đây:</p>
          
          <div className="reason-item">
            <h4>🛡️ 1. Giúp thú cưng phòng tránh các bệnh ngoài da</h4>
            <p>Việc tắm rửa định kỳ bằng sữa tắm chuyên dụng sẽ giúp loại bỏ bụi bẩn, tế bào chết, từ đó phòng ngừa hiệu quả các bệnh như nấm, ghẻ, viêm da.</p>
          </div>

          <div className="reason-item">
            <h4>🌸 2. Giữ cho boss luôn sạch sẽ và thơm lâu</h4>
            <p>Tại Pet Care, các bé được sử dụng sữa tắm chuyên dụng giúp lưu hương lâu. Nhờ vậy, các bé không chỉ sạch mà còn giữ được mùi thơm mát dễ chịu suốt cả ngày dài!</p>
          </div>

          <div className="reason-item">
            <h4>✨ 3. Làm đẹp – cho boss "tỏa sáng" mọi lúc mọi nơi!</h4>
            <p>Chăm chút ngoại hình giúp boss luôn xinh đẹp và phong cách, tự tin tỏa sáng mọi lúc mọi nơi.</p>
          </div>
        </div>

        <div className="tamcoban-footer">
          <h3>Pet Care – Chăm sóc boss từ những điều nhỏ nhất</h3>
          <p>Tại Pet Care Spa, chúng mình hiểu rằng mỗi bé đều là một “thiên thần nhỏ”. Tất cả dịch vụ đều sử dụng sản phẩm an toàn, quy trình chuẩn sạch – khô – thơm – thoáng.</p>
          <ul>
            <li>Tắm gội chuyên sâu</li>
            <li>Cắt tỉa lông theo yêu cầu</li>
            <li>Vệ sinh tai, cắt móng, làm sạch tuyến hôi</li>
            <li>Gói spa toàn diện dành cho boss siêu xịn</li>
          </ul>
        </div>
      </div>
    </div>
  );
}