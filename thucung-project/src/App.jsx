import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Trangchu from './pages/TrangChu';
import ChinhSachDatLich from "./pages/ChinhSachDatLich";
import ChinhSachGiaoNhan from "./pages/ChinhSachGiaoNhan";
import ChinhSachThanhToan from "./pages/ChinhSachThanhToan";
import UserDashboard from "./components/UserDashboard";
import DichVu from './pages/DichVu';
import PetSpaGrooming from './pages/Pet-spa-grooming';
import CatSpa from './pages/Cat-spa';
import ComboThangMeo from './pages/Combo-thang-meo';
import SpaMeo from './pages/Spa-meo';
import DogSpa from './pages/Dog-spa';
import ComboThangCho from './pages/Combo-thang-cho';
import SpaCho from './pages/Spa-cho';
import PetHotel from './pages/Pet-hotel';
import CatHotel from './pages/Cat-hotel';
import HotelTheoGioMeo from './pages/Hotel-theo-gio-meo';
import HotelVIPMeo from './pages/Hotel-VIP-meo';
import HotelDeluxeMeo from './pages/Hotel-deluxe-meo';
import HotelStandardMeo from './pages/Hotel-standard-meo';
import DogHotel from './pages/Dog-hotel';
import HotelTheoGioCho from './pages/Hotel-theo-gio-cho';
import HotelVIPCho from './pages/Hotel-VIP-cho';
import HotelDeluxeCho from './pages/Hotel-deluxe-cho';
import HotelStandardCho from './pages/Hotel-standard-cho';
import SelfServiceWash from './pages/Self-service-wash';
import TamCat from './pages/Tam-cat';
import TamCombo from './pages/Tam-combo';
import TamCoBan from './pages/Tam-co-ban';
import PetShipping from './pages/Pet-shipping';
import DichVuDuaDonThuCungTanNoiKonTum from './pages/Dich-vu-dua-don-thu-cung-tan-noi-Kon-Tum';
import GioiThieu from './pages/GioiThieu';
import LienHe from './pages/LienHe';
import DatLich from './components/DatLich';
import SearchResults from "./pages/SearchResults";
import DangNhap from './pages/DangNhap';
import DangKy from './pages/DangKy';
import QuenMatKhau from './pages/QuenMatKhau';
import NotFound from './pages/notFound';
import Layout from './components/Layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<Trangchu />} />
          <Route path="Trangchu/ChinhSachDatLich" element={<ChinhSachDatLich />} />
          <Route path="Trangchu/ChinhSachGiaoNhan" element={<ChinhSachGiaoNhan />} />
          <Route path="Trangchu/ChinhSachThanhToan" element={<ChinhSachThanhToan />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="DichVu" element={<DichVu />} />
          <Route path="DichVu/Pet-spa-grooming" element={<PetSpaGrooming />} />
          <Route path="DichVu/Pet-spa-grooming/Cat-spa" element={<CatSpa />} />
          <Route path="DichVu/Pet-spa-grooming/Cat-spa/Combo-thang-meo" element={<ComboThangMeo />} />
          <Route path="DichVu/Pet-spa-grooming/Cat-spa/Spa-meo" element={<SpaMeo />} />
          <Route path="DichVu/Pet-spa-grooming/Dog-spa" element={<DogSpa />} />
          <Route path="DichVu/Pet-spa-grooming/Dog-spa/Combo-thang-cho" element={<ComboThangCho />} />
          <Route path="DichVu/Pet-spa-grooming/Dog-spa/Spa-cho" element={<SpaCho />} />
          <Route path="DichVu/Pet-hotel" element={<PetHotel />} />
          <Route path="DichVu/Pet-hotel/Cat-hotel" element={<CatHotel />} />
          <Route path="DichVu/Pet-hotel/Cat-hotel/Hotel-theo-gio-meo" element={<HotelTheoGioMeo />} />
          <Route path="DichVu/Pet-hotel/Cat-hotel/Hotel-VIP-meo" element={<HotelVIPMeo />} />
          <Route path="DichVu/Pet-hotel/Cat-hotel/Hotel-deluxe-meo" element={<HotelDeluxeMeo />} />
          <Route path="DichVu/Pet-hotel/Cat-hotel/Hotel-standard-meo" element={<HotelStandardMeo />} />
          <Route path="DichVu/Pet-hotel/Dog-hotel" element={<DogHotel />} />
          <Route path="DichVu/Pet-hotel/Dog-hotel/Hotel-theo-gio-cho" element={<HotelTheoGioCho />} />
          <Route path="DichVu/Pet-hotel/Dog-hotel/Hotel-VIP-cho" element={<HotelVIPCho />} />
          <Route path="DichVu/Pet-hotel/Dog-hotel/Hotel-deluxe-cho" element={<HotelDeluxeCho />} />
          <Route path="DichVu/Pet-hotel/Dog-hotel/Hotel-standard-cho" element={<HotelStandardCho />} />
          <Route path="DichVu/Self-service-wash" element={<SelfServiceWash />} />
          <Route path="DichVu/Self-service-wash/Tam-cat" element={<TamCat />} />
          <Route path="DichVu/Self-service-wash/Tam-combo" element={<TamCombo />} />
          <Route path="DichVu/Self-service-wash/Tam-co-ban" element={<TamCoBan />} />
          <Route path="DichVu/Pet-shipping" element={<PetShipping />} />
          <Route path="DichVu/Pet-shipping/Dich-Vu-dua-don-thu-cung-tan-noi-Kon-Tum" element={<DichVuDuaDonThuCungTanNoiKonTum />} />
          <Route path="GioiThieu" element={<GioiThieu />} />
          <Route path="LienHe" element={<LienHe />} />
          <Route path="DatLich" element={<DatLich />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="DangNhap" element={<DangNhap />} />
          <Route path="DangKy" element={<DangKy />} />
          <Route path="QuenMatKhau" element={<QuenMatKhau />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App