import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/GioiThieu.css"; 

export default function GioiThieu() {
  return (
    <div className="gt-page">
      <Breadcrumb 
        title="Giới thiệu" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Giới thiệu", to: "/GioiThieu" }
        ]} 
      />
      <div className="gt-container">
        <div className="gt-left-col">
          <h2 className="gt-main-title">Giải pháp đặt lịch chăm sóc thú cưng thông minh & tiện lợi</h2>
          <p className="gt-desc">
            Tại <strong>PetCare</strong>, chúng tôi hiểu rằng thú cưng không chỉ là vật nuôi mà là một thành viên trong gia đình. Với nhịp sống bận rộn, việc tìm kiếm và đặt lịch chăm sóc chất lượng cho các "người bạn nhỏ" đôi khi trở nên khó khăn.
          </p>
          <p className="gt-desc">
            Đó là lý do nền tảng PetCare ra đời. Chúng tôi cung cấp hệ thống đặt lịch trực tuyến nhanh chóng, giúp bạn chủ động thời gian và lựa chọn dịch vụ phù hợp nhất – từ cắt tỉa làm đẹp, spa thư giãn đến các gói chăm sóc sức khỏe định kỳ.
          </p>
          
          <h3>Tại sao chọn đặt lịch tại PetCare?</h3>
          <ul>
            <li><strong>Đặt lịch 24/7:</strong> Chủ động chọn khung giờ phù hợp với thời gian biểu của bạn.</li>
            <li><strong>Minh bạch chi phí:</strong> Giá dịch vụ được niêm yết rõ ràng, không phát sinh chi phí ẩn.</li>
            <li><strong>Đội ngũ chuyên nghiệp:</strong> Mọi dịch vụ đều được thực hiện bởi các chuyên viên giàu kinh nghiệm.</li>
            <li><strong>Quản lý dễ dàng:</strong> Theo dõi trạng thái lịch hẹn và nhận thông báo nhắc nhở tự động.</li>
          </ul>

          {/* Phần số liệu */}
          <div className="gt-stats-container">
            <div className="stat-item">
              <h3>10+</h3>
              <p>Năm kinh nghiệm</p>
            </div>
            <div className="stat-item">
              <h3>1.500+</h3>
              <p>Thú cưng được chăm sóc</p>
            </div>
            <div className="stat-item">
              <h3>12+</h3>
              <p>Chuyên gia thú y</p>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: ẢNH XẾP LỚP & ICON CHUYỂN ĐỘNG */}
        <div className="gt-right-col-styled">
          <img src="/bone.png" alt="Bone" className="floating-icon icon-bone" />
          <img src="/heart.png" alt="Heart" className="floating-icon icon-heart" />

          <div className="gt-img-bg-frame">
            <img src="/AnhChoMeo1.jpeg" alt="PetCare Main" className="gt-img-main" />
          </div>
          <div className="gt-img-overlay-frame">
            <img src="/AnhChoMeo2.jpeg" alt="PetCare Overlay" className="gt-img-overlay" />
          </div>
        </div>
      </div>
    </div>
  );
}