// DatLich.jsx
import { useState, useEffect } from "react";
import "./DatLich.css";

export default function DatLich({ onClose }) {
  const [dateTime, setDateTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const isLogin = localStorage.getItem("isLogin");
  const currentUser = localStorage.getItem("currentUser");
  const userProfile = JSON.parse(localStorage.getItem("userProfile") || "null");
  const [service, setService] = useState(services[0]?.name || "");

  useEffect(() => {
    const now = new Date();
    const offset = 7 * 60 * 60 * 1000;
    const localTime = new Date(now.getTime() + offset);
    setDateTime(localTime.toISOString().slice(0, 16));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ... (các đoạn kiểm tra khác giữ nguyên)

    try {
      const response = await fetch('http://localhost:3000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: currentUser,
          service: service, // SỬA: Dùng biến state 'service' ở đây
          booking_date: dateTime,
          name,
          phone,
          email,
          note,
        }),
      });

      // ...

      const history = JSON.parse(localStorage.getItem("bookingHistory") || "[]");
    
      // Lưu vào localStorage cũng dùng biến 'service'
      history.push({ 
        service: service, // SỬA: Dùng biến state 'service' ở đây
        date: dateTime, 
        status: 'Đang chờ duyệt', 
        note: note
      });
      
      localStorage.setItem("bookingHistory", JSON.stringify(history));
      alert("Đặt lịch thành công!");
      onClose();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>Đặt Lịch</h2>
        <p>Nhận ngay ưu đãi hấp dẫn</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Họ và tên *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => {
              if (!name && currentUser) {
                setName(currentUser);
              }
            }}
            required
          />
          <input
            type="tel"
            placeholder="Số điện thoại *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => {
              if (!email && userProfile?.email) {
                setEmail(userProfile.email);
              }
            }}
            required
          />
          <label>Chọn dịch vụ *</label>
          <select 
            value={service} 
            onChange={(e) => setService(e.target.value)} 
            required
          >
            {services.map((s, index) => (
              <option key={index} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <textarea
            placeholder="Nội dung muốn tư vấn"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          ></textarea>

          <button type="submit" className="submit-btn">🐾 Đăng ký ngay</button>
        </form>
      </div>
    </div>
  );
}