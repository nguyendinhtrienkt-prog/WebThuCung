import { useState } from "react";
import { Link } from "react-router-dom";

export default function QuenMatKhau() {
  const [input, setInput] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrEmail: input }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Không tìm thấy tài khoản!');
      }

      alert(`Mật khẩu của bạn là: ${data.password}`);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Quên Mật Khẩu</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Nhập email hoặc tên đăng nhập"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              padding: "10px",
              border: "none",
              borderRadius: "8px",
              background: "linear-gradient(45deg, #ff6b6b, #845ef7)",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Lấy Lại Mật Khẩu
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            fontSize: "14px",
          }}
        >
          <Link
            to="/DangNhap"
            style={{
              color: "#845ef7",
              textDecoration: "none",
            }}
          >
            Quay lại đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}