import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react"; 
import ScrollToTop from "./ScrollToTop";
import DatLich from "./DatLich";
import "./Layout.css";

export default function Layout() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [menuMobileOpen, setMenuMobileOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false); 
  const [isDatLichOpen, setIsDatLichOpen] = useState(false);

  // Lắng nghe sự kiện cuộn chuột toàn trang
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) { 
        setIsSticky(true);
      } else {
        setIsSticky(false); 
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (menuMobileOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [menuMobileOpen]);

  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`); // Chuyển hướng
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const [isDichVuOpen, setIsDichVuOpen] = useState(false);
  const [isSpaOpen, setIsSpaOpen] = useState(false);
  const [isHotelOpen, setIsHotelOpen] = useState(false);
  const isLogin = localStorage.getItem("isLogin");
  const currentUser = localStorage.getItem("currentUser");

  const logout = () => {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("currentUser");
    window.location.reload();
  };

  const activeStyle = {
    background: "linear-gradient(45deg, #ff6b6b, #845ef7)",
    color: "white",
    padding: "6px 14px",
    borderRadius: "10px",
    textDecoration: "none",
  };

  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: "#5f3dc4",
    ...(isActive ? activeStyle : {}),
  });

  return (
    <div className="layout-container">
      <ScrollToTop />
      {/* --- HEADER CHỈ CHỨA NAVBAR CHÍNH --- */}
      <header className={isSticky ? "sticky" : ""}>
        <nav>
          <ul className="navbar-ul">
            
            <li className="logo-item">
              <NavLink to="/">
                <img src="/Logo.png" alt="logo" className="logo-img" />
              </NavLink>
            </li>

            <li className="search-container-mobile">
              <div className="search-wrapper-mobile">
                <input 
                  type="text" 
                  className="search-input-mobile" 
                  placeholder="Tìm..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <span 
                  className="search-icon-btn-mobile" 
                  onClick={handleSearch} 
                />
              </div>
            </li>

            <div className="menu-desktop">
              <li><NavLink to="/" end className="menu-link-style">Trang Chủ</NavLink></li>
              <li className="menu-item-dropdown">
                <NavLink to="/DichVu" className="menu-link-style">Dịch Vụ</NavLink>
                <ul className="submenu-desktop">
                  <li className="has-submenu">
                    <NavLink to="/DichVu/Pet-spa-grooming">Pet Spa - Grooming</NavLink>
                    <ul className="nested-submenu">
                      <li><NavLink to="/DichVu/Pet-spa-grooming/Cat-spa">Cat Spa</NavLink></li>
                      <li><NavLink to="/DichVu/Pet-spa-grooming/Dog-spa">Dog Spa</NavLink></li>
                    </ul>
                  </li>
                  <li className="has-submenu">
                    <NavLink to="/DichVu/Pet-hotel">Pet Hotel</NavLink>
                    <ul className="nested-submenu">
                      <li><NavLink to="/DichVu/Pet-hotel/Cat-hotel">Cat Hotel</NavLink></li>
                      <li><NavLink to="/DichVu/Pet-hotel/Dog-hotel">Dog Hotel</NavLink></li>
                    </ul>
                  </li>
                  <li><NavLink to="/DichVu/Self-service-wash">Self - Service Wash</NavLink></li>
                  <li><NavLink to="/DichVu/Pet-shipping">Pet Shipping</NavLink></li>
                </ul>
              </li>
              <li><NavLink to="/GioiThieu" className="menu-link-style">Giới Thiệu</NavLink></li>
              <li><NavLink to="/LienHe" className="menu-link-style">Liên Hệ</NavLink></li>
              <li onClick={() => setIsDatLichOpen(true)} className="menu-link-style btn-datlich" style={{ cursor: 'pointer' }}>
                Đặt Lịch
              </li>
              <li className="search-container">
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Tìm kiếm..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
                <span className="search-icon-btn" onClick={handleSearch}></span>
              </li>

              {!isLogin ? (
                <li>
                  <NavLink to="/DangNhap" style={linkStyle}>Đăng Nhập</NavLink>
                </li>
              ) : (
                <li className="avatar-container">
                  <div onClick={() => setOpen(!open)} className="avatar-circle">
                    {currentUser?.charAt(0).toUpperCase()}
                  </div>

                  {open && (
                    <div className="avatar-dropdown">
                      <div className="avatar-dropdown-user">{currentUser}</div>
                      <div className="avatar-dropdown-item" onClick={() => { 
                          setOpen(false); 
                          navigate("/user-dashboard"); // Đảm bảo bạn đã định nghĩa route này trong App.js
                      }}>
                        Thông tin cá nhân
                      </div>
                      <div className="avatar-dropdown-item" onClick={() => { 
                          setOpen(false); 
                          navigate("/user-dashboard?tab=history"); 
                      }}>
                        Lịch sử đặt lịch
                      </div>
                      <div className="avatar-dropdown-logout" onClick={logout}>Đăng xuất</div>
                    </div>
                  )}
                </li>
              )}
            </div>

            {/* Nút Hamburger bật tắt menu di động */}
            <div className="hamburger-btn" onClick={() => setMenuMobileOpen(!menuMobileOpen)}>
              {menuMobileOpen ? "✖" : "☰"}
            </div>

          </ul>
        </nav>
      </header>

      {/* --- ĐƯA MENU MOBILE RA NGOÀI THẺ HEADER (SỬA LỖI ĐÈ GIAO DIỆN) --- */}
      {menuMobileOpen && (
        <>
          <div className="menu-mobile-overlay" onClick={() => setMenuMobileOpen(false)}></div>
          
          <div className="menu-mobile-dropdown">

            <div className="menu-mobile-header">
              <div className="menu-mobile-logo">
                <NavLink to="/" end onClick={() => setMenuMobileOpen(false)}>
                  <img src="/Logo.png" alt="logo" />
                </NavLink>
              </div>
              <div className="menu-mobile-close" onClick={() => setMenuMobileOpen(false)}>✖</div>
            </div>

            <ul className="menu-mobile">
              <li>
                <NavLink to="/" end className="menu-link-style" onClick={() => setMenuMobileOpen(false)}>Trang Chủ</NavLink>
              </li>
              
              {/* PHẦN DỊCH VỤ MOBILE CÓ MŨI TÊN BẤM MỚI HIỆN */}
              <li style={{ width: '100%' }}>
                <div className="menu-link-style" style={{ justifyContent: 'space-between', padding: '0 20px' }} onClick={() => setIsDichVuOpen(!isDichVuOpen)}>
                  <NavLink to="/DichVu" className="menu-link-style" onClick={() => setMenuMobileOpen(false)}>Dịch Vụ</NavLink>
                  <span style={{ fontSize: '12px' }}>{isDichVuOpen ? "▲" : "▼"}</span>
                </div>
                
                {isDichVuOpen && (
                  <ul className="submenu-mobile">
                    {/* Thêm onClick vào từng link con ở đây */}
                    <li style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', borderBottom: '1px solid #ddd' }}>
                      <NavLink to="/DichVu/Pet-spa-grooming" onClick={() => setMenuMobileOpen(false)}>Pet Spa - Grooming</NavLink>
                      <span onClick={() => setIsSpaOpen(!isSpaOpen)} style={{ cursor: 'pointer', fontSize: '12px' }}>
                        {isSpaOpen ? "▲" : "▼"}
                      </span>
                    </li>
                    {isSpaOpen && (
                      <ul style={{ borderBottom: '1px solid #f1f3f5', width: '100%', paddingLeft: '0px' }}>
                        <li><NavLink to="/DichVu/Pet-spa-grooming/Cat-spa" onClick={() => setMenuMobileOpen(false)}>Cat Spa</NavLink></li>
                        <li><NavLink to="/DichVu/Pet-spa-grooming/Dog-spa" onClick={() => setMenuMobileOpen(false)}>Dog Spa</NavLink></li>
                      </ul>
                    )}
                    <li style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <NavLink to="/DichVu/Pet-hotel" onClick={() => setMenuMobileOpen(false)}>Pet Hotel</NavLink>
                      <span onClick={() => setIsHotelOpen(!isHotelOpen)} style={{ cursor: 'pointer', fontSize: '12px' }}>
                        {isHotelOpen ? "▲" : "▼"}
                      </span>
                    </li>
                    {isHotelOpen && (
                      <ul style={{ borderBottom: '1px solid #f1f3f5', width: '100%', paddingLeft: '0px' }}>
                        <li><NavLink to="/DichVu/Pet-hotel/Cat-hotel" onClick={() => setMenuMobileOpen(false)}>Cat Hotel</NavLink></li>
                        <li><NavLink to="/DichVu/Pet-hotel/Dog-hotel" onClick={() => setMenuMobileOpen(false)}>Dog Hotel</NavLink></li>
                      </ul>
                    )}
                    <li><NavLink to="/DichVu/Self-service-wash" onClick={() => setMenuMobileOpen(false)}>Self - Service Wash</NavLink></li>
                    <li><NavLink to="/DichVu/Pet-shipping" onClick={() => setMenuMobileOpen(false)}>Pet Shipping</NavLink></li>
                  </ul>
                )}
              </li>

              <li>
                <NavLink to="/GioiThieu" className="menu-link-style" onClick={() => setMenuMobileOpen(false)}>Giới Thiệu</NavLink>
              </li>
              <li>
                <NavLink to="/LienHe" className="menu-link-style" onClick={() => setMenuMobileOpen(false)}>Liên Hệ</NavLink>
              </li>
              <li>
                <div className="menu-link-style btn-datlich" onClick={() => {
                  setMenuMobileOpen(false); // Đóng menu mobile
                  setIsDatLichOpen(true);    // Mở Modal đặt lịch
                }}>
                  Đặt Lịch
                </div>
              </li>
              
              {!isLogin && (
                <li>
                  <NavLink to="/DangNhap" className="menu-link-style" onClick={() => setMenuMobileOpen(false)}>Đăng Nhập</NavLink>
                </li>
              )}
            </ul>

            {isLogin && (
              <div className="mobile-user-box">
                {/* Dòng chào mừng */}
                <div className="user-greeting">Xin chào, {currentUser}</div>
                
                {/* Mục Thông tin cá nhân */}
                <div 
                  className="avatar-dropdown-item" 
                  onClick={() => { 
                    setMenuMobileOpen(false); // Đóng menu mobile
                    navigate("/user-dashboard"); // Chuyển trang
                  }}
                >
                  Thông tin cá nhân
                </div>

                {/* Mục Lịch sử đặt lịch */}
                <div 
                  className="avatar-dropdown-item" 
                  onClick={() => { 
                    setMenuMobileOpen(false); // Đóng menu mobile
                    navigate("/user-dashboard?tab=history"); // Chuyển trang kèm query
                  }}
                >
                  Lịch sử đặt lịch
                </div>

                {/* Mục Đăng xuất */}
                <div 
                  className="avatar-dropdown-logout" 
                  onClick={() => {
                    setMenuMobileOpen(false); // Đóng menu
                    logout(); // Gọi hàm đăng xuất
                  }}
                >
                  Đăng xuất
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {/* --- MAIN CONTENT --- */}
      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        {/* 1. Logo trên cùng */}
        <div className="footer-logo-section">
          <NavLink to="/">
            <img src="/Logo.png" alt="logo" className="footer-logo" />
          </NavLink>
          <p>Hệ thống chăm sóc và làm đẹp thú cưng uy tín, tận tâm. Chúng tôi mang đến không gian yêu thương tốt nhất cho người bạn nhỏ của bạn.</p>

          <div className="footer-contact-highlight">
            <h4 className="contact-title">Liên hệ với chúng tôi</h4>
            <div className="hotline-flash">
              📞 Hotline: <span>0123.456.789</span>
            </div>
            <p className="opening-hours">Giờ mở cửa: 9h00 - 22h00 (T2 - CN)</p>
          </div>
        </div>

        {/* 2. Ba cột nội dung ở giữa */}
        <div className="footer-container">
          <div className="footer-column">
            <h3>THÔNG TIN LIÊN HỆ</h3>
            <p>Địa chỉ: 704 Phan Đình Phùng, Phường Kon Tum, tỉnh Quảng Ngãi</p>
            <p>Hotline: 0123.456.789</p>
            <p>Email: info@petcare.com</p>
          </div>

          <div className="footer-column">
            <h3>DỊCH VỤ</h3>
            <ul>
              <li><NavLink to="/DichVu/Pet-spa-grooming">Pet Spa - Grooming</NavLink></li>
              <li><NavLink to="/DichVu/Pet-hotel">Pet Hotel</NavLink></li>
              <li><NavLink to="/DichVu/Self-service-wash">Self - Service Wash</NavLink></li>
              <li><NavLink to="/DichVu/Pet-shipping">Pet Shipping</NavLink></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>CHÍNH SÁCH</h3>
            <ul>
              <li><NavLink to="/Trangchu/ChinhSachDatLich">Chính sách đặt lịch</NavLink></li>
              <li><NavLink to="/Trangchu/ChinhSachGiaoNhan">Chính sách giao nhận</NavLink></li>
              <li><NavLink to="/Trangchu/ChinhSachThanhToan">Chính sách thanh toán</NavLink></li>
            </ul>
          </div>
        </div>

        {/* 3. Bản đồ dưới cùng */}
        <div className="footer-map-section">
          <h3>BẢN ĐỒ ĐỊA CHỈ</h3>
          {/* Thêm class map-wrapper vào đây */}
          <div className="map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7730.2914185851605!2d107.9985426284759!3d14.360978245719487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316bff0807d7fbf1%3A0x2561667f95c163d2!2sThe%20University%20of%20Danang%20-%20Campus%20in%20Kontum!5e0!3m2!1svi!2s!4v1779734871920!5m2!1svi!2s" 
              width="100%" 
              height="300" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Phân hiệu ĐHĐN tại Kon Tum"
            ></iframe>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Website Đặt Lịch Chăm Sóc Thú Cưng PetCare. Designed by Nguyễn Đình Triển</p>
        </div>
      </footer>
      {isDatLichOpen && <DatLich onClose={() => setIsDatLichOpen(false)} />}
    </div>
  );
}