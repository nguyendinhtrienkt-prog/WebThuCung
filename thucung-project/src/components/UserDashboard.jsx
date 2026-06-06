import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom"; // 1. Import hook này
import "../components/UserDashboard.css";

export default function UserDashboard() {
  const [searchParams] = useSearchParams(); // 2. Lấy params từ URL
  const [activeTab, setActiveTab] = useState("profile");

  // 3. Tự động set tab dựa trên URL mỗi khi trang load
  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl === "history") {
      setActiveTab("history");
    } else {
      setActiveTab("profile");
    }
  }, [searchParams]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar">
        <button 
          className={activeTab === "profile" ? "active" : ""} 
          onClick={() => setActiveTab("profile")}
        >
          Thông tin cá nhân
        </button>
        <button 
          className={activeTab === "history" ? "active" : ""} 
          onClick={() => setActiveTab("history")}
        >
          Lịch sử đặt lịch
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === "profile" ? <ProfileSection /> : <HistorySection />}
      </div>
    </div>
  );
}

function ProfileSection() {
  const stored = JSON.parse(localStorage.getItem("userProfile") || "null");
  const currentUser = localStorage.getItem("currentUser") || "";
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(() => ({
    username: currentUser,
    email: stored?.email || "",
    password: ""
  }));

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("userProfile") || "null");
    if (s) {
      setProfile(p => ({ ...p, ...s }));
      return;
    }

    // if no profile in localStorage, try to fetch from backend by username
    if (currentUser) {
      fetch(`http://localhost:3000/api/user/${currentUser}`)
        .then(res => res.json())
        .then(d => {
          if (d && d.success && d.data) {
            const user = d.data;
            const partial = {
              email: user.email || "",
            };
            setProfile(p => ({ ...p, ...partial }));
            // store for future
            localStorage.setItem('userProfile', JSON.stringify({ username: currentUser, ...partial }));
          }
        })
        .catch(() => {});
    }
  }, []);

  async function handleSave(e) {
    e.preventDefault();

    const updatedProfile = {
      ...profile,
      email: profile.email,
      password: profile.password
    };

    try {
      const response = await fetch(`http://localhost:3000/api/user/${currentUser}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: profile.email,
          password: profile.password
        })
      });
      const data = await response.json();
      if (data.success) {
        const finalProfile = {
          username: currentUser,
          email: profile.email,
          password: ""
        };
        setProfile(finalProfile);
        localStorage.setItem("userProfile", JSON.stringify({ username: currentUser, email: profile.email }));
      } else {
        setProfile({ username: currentUser, email: profile.email, password: "" });
        localStorage.setItem("userProfile", JSON.stringify({ username: currentUser, email: profile.email }));
      }
    } catch (error) {
      setProfile({ username: currentUser, email: profile.email, password: "" });
      localStorage.setItem("userProfile", JSON.stringify({ username: currentUser, email: profile.email }));
    } finally {
      setEditing(false);
    }
  }

  return (
    <div className="profile-box">
      <h2>Thông tin cá nhân</h2>

      {!editing ? (
        <>
          <p><strong>Tài khoản:</strong> {profile.username}</p>
          <p><strong>Email:</strong> {profile.email || "-"}</p>
          <button className="edit-btn" onClick={() => setEditing(true)}>Chỉnh sửa thông tin</button>
        </>
      ) : (
        <form className="profile-form" onSubmit={handleSave}>
          <label>
            Email
            <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
          </label>

          <label>
            Mật khẩu mới
            <input
              type="password"
              value={profile.password}
              onChange={e => setProfile({ ...profile, password: e.target.value })}
              placeholder="Giữ trống nếu không đổi"
            />
          </label>

          <div style={{ marginTop: 12 }}>
            <button className="edit-btn" type="submit">Lưu</button>
            <button className="edit-btn" type="button" onClick={() => setEditing(false)} style={{ marginLeft: 8, background: '#888' }}>Hủy</button>
          </div>
        </form>
      )}
    </div>
  );
}

function HistorySection() {
  const [history, setHistory] = useState([]);
  const currentUser = localStorage.getItem("currentUser");
  const storedProfile = JSON.parse(localStorage.getItem("userProfile") || "null");
  const currentEmail = storedProfile?.email || "";

  useEffect(() => {
    if (!currentUser) {
      setHistory([]);
      return;
    }

    fetch(`http://localhost:3000/api/bookings`)
      .then((response) => response.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          const filtered = data.data.filter(b => {
            return (b.username && b.username === currentUser) || (b.email && b.email === currentEmail);
          });
          setHistory(filtered);
        } else {
          setHistory([]);
        }
      })
      .catch(() => {
        const data = JSON.parse(localStorage.getItem("bookingHistory") || "[]");
        const filtered = data.filter(b => (b.username && b.username === currentUser) || (b.email && b.email === currentEmail));
        setHistory(filtered);
      });
  }, [currentUser]);

  const formatDate = (raw) => {
    if (!raw) return '-';
    try {
      const d = new Date(raw);
      if (isNaN(d.getTime())) return raw;
      return d.toLocaleString();
    } catch (e) {
      return raw;
    }
  };

  return (
    <div className="history-box">
      <h2>Lịch sử đặt lịch</h2>
      <table>
        <thead>
          <tr>
            <th>Dịch vụ</th>
            <th>Ngày</th>
            <th>Khách</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {history.length > 0 ? (
            history.map((item, index) => (
              <tr key={index}>
                {/* SỬA PHẦN NÀY ĐỂ HIỆN THÊM NOTE */}
                <td>
                  <div style={{ fontWeight: 'bold' }}>
                    {/* Bỏ đi phần chữ "Pet Spa" cố định, chỉ giữ lại item.service */}
                    {item.service || '-'}
                  </div>
                  {item.note && (
                    <div style={{ fontSize: '0.85em', color: '#666', fontStyle: 'italic' }}>
                      Nội dung: {item.note}
                    </div>
                  )}
                </td>
                <td>{formatDate(item.booking_date || item.date)}</td>
                <td>{item.name || item.username || '-'}</td>
                <td>
                  <span className={item.status && item.status.toLowerCase().includes('hủy') ? 'status-cancel' : 'status-done'}>
                    {item.status || 'Chưa xác định'}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{textAlign: "center"}}>Chưa có lịch sử đặt lịch nào.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}