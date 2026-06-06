import React, { useState } from "react";
import Breadcrumb from "../components/Breadcrumb";
import "../css/LienHe.css"; 

export default function LienHe() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
    title: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Gửi liên hệ thất bại');
      }

      alert(`Cảm ơn ${formData.name}! Yêu cầu liên hệ của bạn đã được gửi.`);
      setFormData({ name: "", phone: "", address: "", email: "", title: "", message: "" });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="lh-page">
      <Breadcrumb 
        title="Liên hệ" 
        links={[
          { name: "Trang chủ", to: "/" },
          { name: "Liên hệ", to: "/LienHe" }
        ]} 
      />

      {/* --- PHẦN NỘI DUNG CHÍNH --- */}
      <div className="lh-container">
        <div className="lh-left-col">
          <h2 className="lh-main-title">Chúng Tôi Luôn Sẵn Sàng Phục Vụ Bạn Và Thú Cưng Của Bạn.</h2>
          <p className="lh-desc">
            Hãy liên hệ với PetCare bất cứ khi nào bạn cần hỗ trợ về dịch vụ đặt lịch, chăm sóc sức khỏe hay làm đẹp cho các bé cưng. Đội ngũ tận tâm luôn túc trực 24/7.
          </p>
          <div className="lh-info-box">
            <h3>Thông tin liên hệ:</h3>
            
            <div className="lh-info-item">
              <span className="lh-info-label">Địa chỉ:</span>
              <span className="lh-info-value">704 Phan Đình Phùng, Phường Kon Tum, tỉnh Quảng Ngãi</span>
            </div>

            <div className="lh-info-item">
              <span className="lh-info-label">Hotline:</span>
              <span className="lh-info-value">
                <a href="tel:0123456789">0123.456.789</a>
              </span>
            </div>

            <div className="lh-info-item">
              <span className="lh-info-label">Email:</span>
              <span className="lh-info-value">
                <a href="mailto:info@petcare.com">info@petcare.com</a>
              </span>
            </div>
          </div>
        </div>

        <div className="lh-right-col">
          <div className="lh-form-card">
            <h2>Liên hệ với chúng tôi</h2>
            <p className="lh-form-note">Địa chỉ email của bạn sẽ không được công khai. Các trường bắt buộc được đánh dấu *</p>
            
            <form onSubmit={handleSubmit} className="lh-form">
              <div className="lh-form-row">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Họ và tên *"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Điện thoại *"
                  required
                />
              </div>

              <div className="lh-form-row">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Địa chỉ *"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email *"
                  required
                />
              </div>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Tiêu đề *"
                required
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                placeholder="Nội dung *"
                required
              ></textarea>

              <button type="submit" className="lh-btn-submit">Gửi liên hệ</button>
            </form>
          </div>
        </div>
      </div>

      {/* --- BẢN ĐỒ GOOGLE MAPS --- */}
      <div className="lh-map-container">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7730.2914185851605!2d107.9985426284759!3d14.360978245719487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316bff0807d7fbf1%3A0x2561667f95c163d2!2sThe%20University%20of%20Danang%20-%20Campus%20in%20Kontum!5e0!3m2!1svi!2s!4v1779734871920!5m2!1svi!2s" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Phân hiệu ĐHĐN tại Kon Tum"
        ></iframe>
      </div>
    </div>
  );
}