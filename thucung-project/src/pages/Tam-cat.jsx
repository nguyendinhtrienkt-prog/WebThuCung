import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/TamCat.css";

export default function TamCat() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Tắm Cắt - Grooming" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Self - Service Wash", to: "/DichVu/Self-service-wash" },
          { name: "Tắm Cắt - Grooming", to: "/DichVu/Self-service-wash/Tam-cat" }
        ]} 
      />
      
      <div className="tamcat-content">
        <h1>TẮM CẮT - GROOMING</h1>

        <div className="tamcat-banner">
          <img src="/Petcare9.png" alt="Tắm Cắt Grooming" />
        </div>

        <div className="tamcat-process">
          <h3>Quy trình gói tắm cắt grooming:</h3>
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
            <li>Cắt tạo kiểu (cún), cạo tạo kiểu (mèo).</li>
            <li>Thoa dưỡng lông, xịt nước hoa.</li>
            <li>Kiểm tra sau dịch vụ.</li>
          </ol>
        </div>

        <div className="tamcat-reason">
          <h2>Vì sao nên thường xuyên tắm vệ sinh & cắt tỉa lông cho thú cưng?</h2>
          <p>Việc tắm rửa và cắt tỉa lông định kỳ không chỉ giúp thú cưng sạch sẽ, thơm tho mà còn là một phần quan trọng trong chăm sóc sức khỏe tổng thể. Pet Care bật mí ngay 3 lý do "không thể làm ngơ" để sen hiểu vì sao spa định kỳ là điều không thể thiếu:</p>
          
          <div className="reason-item">
            <h4>🛡️ 1. Giúp thú cưng phòng tránh các bệnh ngoài da</h4>
            <p>Việc tắm rửa định kỳ bằng sữa tắm chuyên dụng, kết hợp vệ sinh kỹ càng sẽ giúp loại bỏ bụi bẩn, tế bào chết, từ đó phòng ngừa hiệu quả các bệnh ngoài da như nấm, ghẻ, viêm da – vốn rất dễ mắc và điều trị lâu khỏi.</p>
          </div>

          <div className="reason-item">
            <h4>🌸 2. Giữ cho boss luôn sạch sẽ và thơm lâu</h4>
            <p>Tại Pet Care, các bé sẽ được sử dụng sữa tắm chuyên dụng giúp lưu hương lâu, đồng thời cắt tỉa gọn gàng phần lông dễ bết như bụng, mông, nách. Nhờ vậy, các bé không chỉ sạch mà còn giữ được mùi thơm mát dễ chịu suốt cả ngày dài!</p>
          </div>

          <div className="reason-item">
            <h4>✨ 3. Làm đẹp – cho boss "tỏa sáng" mọi lúc mọi nơi!</h4>
            <p>Tại Pet Care, các bé có thể chọn đủ kiểu “lông hot trend” theo mùa, từ cạo sư tử đến tỉa lông nghệ thuật siêu đáng yêu để luôn lung linh khi dạo phố.</p>
          </div>
        </div>

        <div className="tamcat-footer">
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