import React, { useState } from "react";
import { Link } from "react-router-dom";
import * as MarqueeModule from "react-fast-marquee";
import "../css/Trangchu.css";
import DatLich from "../components/DatLich";

const Marquee = MarqueeModule.default.default;

const services0 = [
  {
    img: "/Trangchu1.png",
    title: "Pet Spa - Grooming",
    desc: "Dịch vụ chăm sóc, cắt tỉa chuyên nghiệp giúp thú cưng luôn sạch đẹp.",
    path: "/DichVu/Pet-spa-grooming",
  },
  {
    img: "/Trangchu2.png",
    title: "Pet Hotel",
    desc: "Không gian lưu trú sạch sẽ, an toàn, thoải mái như ở nhà cho thú cưng.",
    path: "/DichVu/Pet-hotel",
  },
  {
    img: "/Trangchu3.png",
    title: "Self Service Wash",
    desc: "Dịch vụ tắm thú cưng tiện lợi, sạch sẽ với đầy đủ dụng cụ hỗ trợ.",
    path: "/DichVu/Self-service-wash",
  },
  {
    img: "/Trangchu4.png",
    title: "Pet Shipping",
    desc: "Đưa đón thú cưng tận nơi an toàn, đúng giờ và chuyên nghiệp.",
    path: "/DichVu/Pet-shipping",
  },
];

export default function Trangchu() {
  const [isDatLichOpen, setIsDatLichOpen] = useState(false);

  return (
    <div className="homepage">
      {/* Hero Section - Cấu trúc 2 cột giống trang mẫu */}
      <section className="hero-modern">
        <div className="hero-text">
          <h1>Welcome To Pet Care</h1>
          <p>
            Chào mừng bạn đến với Pet Care! Chúng mình không chỉ cung cấp dịch vụ, 
            chúng mình mang đến sự an tâm cho sen và trải nghiệm tuyệt vời nhất cho boss. 
            "Ngôi nhà thứ hai" đầy yêu thương dành cho bé yêu của bạn!
          </p>
          <div className="hero-buttons">
            <Link to="/DichVu" className="btn-primary">Dịch vụ cho Boss</Link>
            <button 
              className="btn-secondary" 
              onClick={() => setIsDatLichOpen(true)} // Bấm nút để mở
            >
              Đặt lịch ngay
            </button>
          </div>
          
          {/* Thông tin liên hệ nhanh giống trang mẫu */}
          <div className="quick-contact">
            <span>📞 Hotline: 0123.456.789</span>
            <span>📍 Địa chỉ: 704 Phan Đình Phùng, Phường Kon Tum, tỉnh Quảng Ngãi</span>
          </div>
        </div>
        
        <div className="hero-right">
          <div className="hero-image">
            <div className="banner-slider">
              <img src="/Banner1.png" alt="Banner Pet Care 1" />
              <img src="/Banner2.png" alt="Banner Pet Care 2" />
              <img src="/Banner3.png" alt="Banner Pet Care 3" />
            </div>
          </div>
          
          <div className="dog-decoration">
            <img src="/IconCho.png" alt="Icon Dog" />
          </div>
        </div>
      </section>

      {isDatLichOpen && (
        <DatLich onClose={() => setIsDatLichOpen(false)} /> // Hiển thị modal
      )}

      

      {/* Section Dịch vụ chuyển động liên tục */}
      <section className="services0-section"> 
        <h2>Dịch Vụ Pet Care</h2> 
        <p className="section-subtitle"> 
          “ Một số dịch vụ của chúng tôi đang hoạt động hiện nay trên thị trường mà bạn quan tâm ” 
        </p> 
        
        <Marquee 
          speed={50} 
          pauseOnHover 
          gradient={false} 
          autoFill={true} 
        > 
          {services0.map((item, index) => ( 
            <Link to={item.path} className="service0-item" key={index}> 
              <img src={item.img} alt={item.title} /> 
              <h3>{item.title}</h3> 
              <p>{item.desc}</p> 
            </Link> 
          ))} 
        </Marquee> 
      </section>

      {/* Section Kinh nghiệm chăm boss */}
      <section className="knowledge-corner">
        <h2>Kinh Nghiệm Chăm Boss</h2>
        <p className="section-subtitle">“ Các kiến thức chăm sóc thú cưng được chúng tôi liên tục cập nhật ”</p>
        
        <div className="knowledge-grid">
          {/* Thẻ 1 */}
          <div className="k-card">
            <img src="/Trangchu5.png" alt="Hotel Thú Cưng Kon Tum" />
            <div className="k-card-content">
              <h3>Hotel Thú Cưng Tại Pet Care</h3>
              <p>
                Khi chủ vắng nhà, việc gửi boss tại khách sạn thú cưng uy tín ở Pet Care là giải pháp an toàn nhất. 
                Các bé được đảm bảo chế độ ăn uống khoa học, được vệ sinh hằng ngày và có không gian vui chơi riêng biệt, 
                tránh tình trạng stress do thay đổi môi trường đột ngột.
              </p>
            </div>
          </div>
          
          {/* Thẻ 2 */}
          <div className="k-card">
            <img src="/Trangchu6.png" alt="Cắt Tỉa Lông Chó Mèo" />
            <div className="k-card-content">
              <h3>Cắt Tỉa Lông Chó Mèo</h3>
              <p>
                Cắt tỉa lông định kỳ không chỉ giúp thú cưng sở hữu vẻ ngoài xinh xắn mà còn là cách loại bỏ lông rụng, 
                ngăn ngừa ve rận và các bệnh ngoài da. Tại Pet Care, dịch vụ Grooming chuyên nghiệp giúp các bé luôn khô thoáng, 
                thoải mái vận động và giảm thiểu tình trạng lông vón cục.
              </p>
            </div>
          </div>
          
          {/* Thẻ 3 */}
          <div className="k-card">
            <img src="/Trangchu7.png" alt="Tắm Cho Boss Đúng Cách" />
            <div className="k-card-content">
              <h3>Tắm Cho Boss Đúng Cách</h3>
              <p>
                Tắm đúng cách là sử dụng sữa tắm chuyên dụng dành riêng cho thú cưng để cân bằng độ pH trên da. 
                Cần chú ý làm sạch kỹ các vùng kẽ chân, tai và sấy thật khô sau khi tắm để tránh nấm mốc. 
                Quy trình này giúp da boss khỏe mạnh, bộ lông luôn thơm tho và ngăn ngừa tối đa các bệnh về da liễu.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}