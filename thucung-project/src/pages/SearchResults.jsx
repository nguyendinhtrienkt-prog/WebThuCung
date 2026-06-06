import React from "react";
import { useSearchParams, NavLink } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import "../css/SearchResults.css";

// 1. Tạo danh sách dịch vụ (Nên để ở file riêng)
const services = [
  // Nhóm Pet Spa
  { name: "Combo spa tháng cho mèo", link: "/DichVu/Pet-spa-grooming/Cat-spa/Combo-thang-meo", image: "/AnhChoMeo3.jpeg", description: "Bảng giá dịch vụ spa mèo theo số kg/tháng" },
  { name: "Spa Mèo", link: "/DichVu/Pet-spa-grooming/Cat-spa/Spa-meo", image: "/AnhChoMeo4.jpeg", description: "Bảng giá dịch vụ spa mèo theo số kí." },
  { name: "Combo spa tháng cho chó", link: "/DichVu/Pet-spa-grooming/Dog-spa/Combo-thang-cho", image: "/AnhChoMeo5.jpeg", description: "Bảng giá dịch vụ spa chó theo số kg/tháng" },
  { name: "Spa Chó", link: "/DichVu/Pet-spa-grooming/Dog-spa/Spa-cho", image: "/AnhChoMeo6.jpeg", description: "Bảng giá dịch vụ spa chó theo số kí." },

  // Nhóm Pet Hotel
  { name: "Hotel gửi theo giờ cho mèo", link: "/DichVu/Pet-hotel/Cat-hotel/Hotel-theo-gio-meo", image: "/AnhChoMeo7.jpeg", description: "Nhận giữ bé theo tiếng trong ngày từ 9h - 21h" },
  { name: "Hotel VIP cho mèo", link: "/DichVu/Pet-hotel/Cat-hotel/Hotel-VIP-meo", image: "/AnhChoMeo8.jpeg", description: "Giá 230k/ngày Đồ ăn shop chuẩn bị, 1 cữ hạt, 2 cữ pate theo nhu cầu / thịt gà, bò, heo luộc, cát đậu nành, phòng gỗ riêng biệt" },
  { name: "Hotel Deluxe cho mèo", link: "/DichVu/Pet-hotel/Cat-hotel/Hotel-deluxe-meo", image: "/AnhChoMeo9.jpeg", description: "Giá 150k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt" },
  { name: "Hotel Standard cho mèo", link: "/DichVu/Pet-hotel/Cat-hotel/Hotel-standard-meo", image: "/AnhChoMeo10.jpeg", description: "Giá 110k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt" },
  
  { name: "Hotel gửi theo giờ cho chó", link: "/DichVu/Pet-hotel/Dog-hotel/Hotel-theo-gio-cho", image: "/AnhChoMeo11.jpeg", description: "Nhận giữ bé theo giờ (từ 9h-21h mỗi ngày)" },
  { name: "Hotel VIP cho chó", link: "/DichVu/Pet-hotel/Dog-hotel/Hotel-VIP-cho", image: "/AnhChoMeo12.jpeg", description: "Giá: 250k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 2 cử pate theo nhu cầu / cơm thịt gà, bò, heo luộc, phòng gỗ riêng biệt" },
  { name: "Hotel Deluxe cho chó", link: "/DichVu/Pet-hotel/Dog-hotel/Hotel-deluxe-cho", image: "/AnhChoMeo13.jpeg", description: "Giá: 130k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt" },
  { name: "Hotel Standard cho chó", link: "/DichVu/Pet-hotel/Dog-hotel/Hotel-standard-cho", image: "/AnhChoMeo14.jpeg", description: "Giá: 170k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt" },

  // Nhóm Self-service Wash
  { name: "Tắm cắt - Grooming", link: "/DichVu/Self-service-wash/Tam-cat", image: "/AnhChoMeo15.jpeg", description: "Quy trình gói tắm cắt cơ bản" },
  { name: "Tắm combo", link: "/DichVu/Self-service-wash/Tam-combo", image: "/AnhChoMeo16.jpeg", description: "Quy trình gói tắm combo" },
  { name: "Tắm cơ bản", link: "/DichVu/Self-service-wash/Tam-co-ban", image: "/AnhChoMeo17.jpeg", description: "Quy trình gói tắm cơ bản" },

  // Nhóm Pet Shipping
  { name: "Pet Shipping - Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum Uy Tín", link: "/DichVu/Pet-shipping/Dich-vu-dua-don-thu-cung-tan-noi-Kon-Tum", image: "/AnhChoMeo18.jpeg", description: "Bạn đang cần tìm một địa chỉ cung cấp dịch vụ đưa đón thú cưng tận nơi Kon Tum để hỗ trợ khi quá bận rộn, không thể tự mình đưa boss đi spa, khám bệnh hay khách sạn thú cưng?" }
];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";

  // Logic lọc: Tìm kiếm theo tên
  const filtered = services.filter((s) => 
    s.name.toLowerCase().includes(query)
  );

  const breadcrumbLinks = [
    { name: "Trang chủ", to: "/" },
    { name: "Tìm kiếm", to: "/search" }
  ];

  return (
    <div className="search-results-page">
      <Breadcrumb title="Kết quả tìm kiếm" links={breadcrumbLinks} />
      
      {/* Kiểm tra nếu có query và tìm thấy kết quả */}
      {query && filtered.length > 0 ? (
        <div className="results-list-container">
          <h2>Kết quả cho: "{query}"</h2>
          
          {/* Sử dụng lại class CSS của trang Dịch vụ */}
          <div className="services-list">
            {filtered.map((s, index) => (
              <NavLink key={index} to={s.link} className="service-item">
                {s.image && <img src={s.image} alt={s.name} />}
                <h2>{s.name}</h2>
                {s.description && <p>{s.description}</p>}
              </NavLink>
            ))}
          </div>
        </div>
      ) : (
        <div className="search-empty-state">
          <h2>Xin lỗi, chưa có kết quả cho "{query}"</h2>
          <p>Hãy thử từ khóa khác hoặc quay lại sau.</p>
          <NavLink to="/" className="back-home-btn">Về trang chủ</NavLink>
        </div>
      )}
    </div>
  );
}