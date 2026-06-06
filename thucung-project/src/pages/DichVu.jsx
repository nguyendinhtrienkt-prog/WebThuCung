import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { NavLink } from "react-router-dom";
import "../css/CatDogSpaHotel.css";

export default function DichVu() {
  return (
    <div>
      <Breadcrumb 
        title="Dịch Vụ" 
          links={[
            { name: "Trang chủ", to: "/" },
            { name: "Dịch Vụ", to: "/DichVu" }
          ]} 
      />
      <h1 className="Service-title">DỊCH VỤ</h1>
                  
      <div className="services-list">
        <NavLink to="/DichVu/Pet-spa-grooming/Cat-spa/Combo-thang-meo" className="service-item">
          <img src="/AnhChoMeo3.jpeg" alt="Combo spa" />
          <h2>Combo spa tháng cho mèo</h2>
          <p>Bảng giá dịch vụ spa mèo theo số kg/tháng</p>
        </NavLink>
            
        <NavLink to="/DichVu/Pet-spa-grooming/Cat-spa/Spa-meo" className="service-item">
          <img src="/AnhChoMeo4.jpeg" alt="Spa cơ bản" />
          <h2>Spa Mèo</h2>
          <p>Bảng giá dịch vụ spa mèo theo số kí.</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-spa-grooming/Dog-spa/Combo-thang-cho" className="service-item">
          <img src="/AnhChoMeo5.jpeg" alt="Combo spa" />
          <h2>Combo spa tháng cho chó</h2>
          <p>Bảng giá dịch vụ spa chó theo số kg/tháng</p>
        </NavLink>
                
        <NavLink to="/DichVu/Pet-spa-grooming/Dog-spa/Spa-cho" className="service-item">
          <img src="/AnhChoMeo6.jpeg" alt="Spa cơ bản" />
          <h2>Spa Chó</h2>
          <p>Bảng giá dịch vụ spa chó theo số kí.</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-theo-gio-meo" className="service-item">
          <img src="/AnhChoMeo7.jpeg" alt="Hotel theo giờ" />
          <h2>Hotel gửi theo giờ cho mèo</h2>
          <p>Nhận giữ bé theo tiếng trong ngày từ 9h - 21h</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-VIP-meo" className="service-item">
          <img src="/AnhChoMeo8.jpeg" alt="Hotel VIP cho mèo" />
          <h2>Hotel VIP cho mèo</h2>
          <p>Giá 230k/ngày Đồ ăn shop chuẩn bị, 1 cữ hạt, 2 cữ pate theo nhu cầu / thịt gà, bò, heo luộc, cát đậu nành, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-deluxe-meo" className="service-item">
          <img src="/AnhChoMeo9.jpeg" alt="Hotel Deluxe cho mèo" />
          <h2>Hotel Deluxe cho mèo</h2>
          <p>Giá 150k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Cat-hotel/Hotel-standard-meo" className="service-item">
          <img src="/AnhChoMeo10.jpeg" alt="Hotel Standard cho mèo" />
          <h2>Hotel Standard cho mèo</h2>
          <p>Giá 110k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 1 cử pate, cát đất sét, phòng gỗ riêng biệt</p>
        </NavLink>
        
        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-theo-gio-cho" className="service-item">
          <img src="/AnhChoMeo11.jpeg" alt="Hotel theo giờ" />
          <h2>Hotel gửi theo giờ cho chó</h2>
          <p>Nhận giữ bé theo giờ (từ 9h-21h mỗi ngày)</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-VIP-cho" className="service-item">
          <img src="/AnhChoMeo12.jpeg" alt="Hotel VIP cho chó" />
          <h2>Hotel VIP cho chó</h2>
          <p>Giá: 250k/ngày Đồ ăn shop chuẩn bị, 1 cử hạt, 2 cử pate theo nhu cầu / cơm thịt gà, bò, heo luộc, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-deluxe-cho" className="service-item">
          <img src="/AnhChoMeo13.jpeg" alt="Hotel Deluxe cho chó" />
          <h2>Hotel Deluxe cho chó</h2>
          <p>Giá: 130k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-hotel/Dog-hotel/Hotel-standard-cho" className="service-item">
          <img src="/AnhChoMeo14.jpeg" alt="Hotel Standard cho chó" />
          <h2>Hotel Standard cho chó</h2>
          <p>Giá: 170k/ngày Đồ ăn shop chuẩn bị, 2 cử hạt, 1 cử cơm thịt xay/pate, phòng gỗ riêng biệt</p>
        </NavLink>

        <NavLink to="/DichVu/Self-service-wash/Tam-cat" className="service-item">
          <img src="/AnhChoMeo15.jpeg" alt="Tắm cắt" />
          <h2>Tắm cắt - Grooming</h2>
          <p>Quy trình gói tắm cắt cơ bản</p>
        </NavLink>
      
        <NavLink to="/DichVu/Self-service-wash/Tam-combo" className="service-item">
          <img src="/AnhChoMeo16.jpeg" alt="Tắm combo" />
          <h2>Tắm combo</h2>
          <p>Quy trình gói tắm combo</p>
        </NavLink>

        <NavLink to="/DichVu/Self-service-wash/Tam-co-ban" className="service-item">
          <img src="/AnhChoMeo17.jpeg" alt="Tắm cơ bản" />
          <h2>Tắm cơ bản</h2>
          <p>Quy trình gói tắm cơ bản</p>
        </NavLink>

        <NavLink to="/DichVu/Pet-shipping/Dich-vu-dua-don-thu-cung-tan-noi-Kon-Tum" className="service-item">
          <img src="/AnhChoMeo18.jpeg" alt="Đưa đón" />
          <h2>Pet Shipping - Dịch Vụ Đưa Đón Thú Cưng Tận Nơi Kon Tum Uy Tín</h2>
          <p>Bạn đang cần tìm một địa chỉ cung cấp dịch vụ đưa đón thú cưng tận nơi Kon Tum để hỗ trợ khi quá bận rộn, không thể tự mình đưa boss đi spa, khám bệnh hay khách sạn thú cưng?</p>
        </NavLink>
      </div>
    </div>
  );
}