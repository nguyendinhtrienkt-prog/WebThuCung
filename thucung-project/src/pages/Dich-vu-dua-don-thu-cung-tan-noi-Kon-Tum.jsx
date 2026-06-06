import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/DichVuDuaDonThuCung.css";

export default function DichVuDuaDonThuCungTanNoiKonTum() {
  return (
    <div className="Service-page">
      <Breadcrumb 
        title="Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Dịch Vụ", to: "/DichVu" },
          { name: "Pet Shipping", to: "/DichVu/Pet-shipping" },
          { name: "Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum", to: "/DichVu/Pet-shipping/Dich-vu-dua-don-thu-cung-tan-noi-Kon-Tum" }
        ]} 
      />
      
      <div className="petshipping-content">
        <h1>Pet Shipping Pet Care – Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum Uy Tín</h1>
        
        <p>Bạn đang cần tìm một địa chỉ cung cấp dịch vụ đưa đón thú cưng tận nơi Kon Tum để hỗ trợ khi quá bận rộn, không thể tự mình đưa boss đi spa, khám bệnh hay khách sạn thú cưng?</p>
        <p><strong>Pet Care</strong> chính là lựa chọn đáng tin cậy dành cho bạn – với dịch vụ Pet Shipping hiện đại, an toàn và hoàn toàn miễn phí đưa đón trong bán kính 5km.</p>

        <div className="petshipping-banner">
          {/* Thay đường dẫn ảnh của bạn vào đây */}
          <img src="/AnhChoMeo18.jpeg" alt="Pet Shipping Kon Tum" />
        </div>

        <h2>Vì sao nên chọn dịch vụ đưa đón thú cưng tận nơi tại Kon Tum của Pet Care?</h2>
        
        <div className="reason-item">
          <h4>1. Tiện lợi – Giúp sen tiết kiệm thời gian và công sức</h4>
          <p>Pet Care triển khai dịch vụ đưa đón thú cưng tận nơi tại Kon Tum, hỗ trợ đón tận cửa và trả bé về đúng hẹn. Chỉ cần đặt lịch trước, đội ngũ Pet Care sẽ đến tận nơi để đón boss – dù là để đi tắm spa, khám sức khỏe, lưu trú hay mua hàng.</p>
        </div>

        <div className="reason-item">
          <h4>2. Miễn phí đưa đón trong bán kính 5km</h4>
          <p>Pet Care áp dụng chính sách miễn phí vận chuyển thú cưng trong bán kính 5km, tính từ cửa hàng. Điều này giúp sen vừa tiết kiệm chi phí, vừa không phải lo lắng về phương tiện. Với các khách hàng ở xa hơn, Pet Care vẫn hỗ trợ với mức phụ phí ưu đãi, rõ ràng và minh bạch.</p>
        </div>

        <div className="reason-item">
          <h4>3. Đảm bảo an toàn tuyệt đối cho boss</h4>
          <p>Dịch vụ Pet Shipping sử dụng lồng vận chuyển riêng biệt cho chó và mèo, tránh tình trạng hoảng loạn hoặc say xe. Nhân viên phụ trách đều là những người yêu thú cưng, đã qua đào tạo cách chăm sóc và trấn an các bé.</p>
        </div>

        <div className="reason-item">
          <h4>4. Phù hợp với nhiều nhu cầu</h4>
          <p>Pet Care hỗ trợ đa dạng các trường hợp: đưa đón đi spa, khám bệnh, tiêm phòng, gửi khách sạn hoặc giao nhận các sản phẩm thức ăn, phụ kiện kèm tư vấn chăm sóc.</p>
        </div>

        <div className="petshipping-footer">
          <h3>Cam kết từ Pet Care với dịch vụ Pet Shipping</h3>
          <ul>
            <li>✅ Đưa đón đúng giờ, nhanh chóng.</li>
            <li>✅ Luôn giữ vệ sinh sạch sẽ cho thú cưng trong quá trình vận chuyển.</li>
            <li>✅ Bảo mật thông tin khách hàng.</li>
            <li>✅ Tư vấn tận tâm, hỗ trợ mọi vấn đề về sức khoẻ hoặc tâm lý thú cưng.</li>
            <li>✅ Giá cả rõ ràng, minh bạch, không phát sinh.</li>
          </ul>
        </div>

        <div className="contact-section">
          <h3>THÔNG TIN LIÊN HỆ:</h3>
          <p>📍 <strong>Địa chỉ:</strong> 704 Phan Đình Phùng, Phường Kon Tum, tỉnh Quảng Ngãi</p>
          <p>📞 <strong>Hotline:</strong> 0123.456.789</p>
          <p>📦 <em>Giao hàng toàn quốc – Đưa đón thú cưng khu vực Kon Tum</em></p>
        </div>
      </div>
    </div>
  );
}