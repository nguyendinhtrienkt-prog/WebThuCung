import { useState } from "react";
import { Link } from "react-router-dom";

export default function DangNhap() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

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
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrEmail: username, password }),
      });

      const data = await response.json();
      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Sai tài khoản hoặc mật khẩu!');
      }

      localStorage.setItem('isLogin', 'true');
      localStorage.setItem('currentUser', data.data.username);
      // store extra profile info for dashboard (name, email)
      const profile = {
        name: data.data.name || data.data.username,
        email: data.data.email || "",
        username: data.data.username
      };
      localStorage.setItem('userProfile', JSON.stringify(profile));
      window.location.href = '/';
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
        <h2 style={{ textAlign: "center" }}>Đăng Nhập</h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          
          {/* Username */}
          <input
            type="text"
            placeholder="Email hoặc tên đăng nhập"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />

          {/* Password */}
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "12px",
                color: "gray",
              }}
            >
              {showPassword ? "Ẩn" : "Hiện"}
            </span>
          </div>

          {/* Remember + Forgot */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px",
            }}
          >
            <label>
              <input type="checkbox" /> Ghi nhớ
            </label>

            <Link
              to="/QuenMatKhau"
              style={{ textDecoration: "none", color: "#845ef7" }}
            >
              Quên mật khẩu?
            </Link>
          </div>

          {/* Button */}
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
            Đăng Nhập
          </button>

          {/* Register */}
          <p style={{ textAlign: "center", fontSize: "14px" }}>
            Chưa có tài khoản?{" "}
            <Link to="/DangKy" style={{ color: "#845ef7", textDecoration: "none" }}>Đăng ký</Link>
          </p>
        </form>
      </div>
    </div>
  );
}