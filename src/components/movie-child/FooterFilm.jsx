  import { FaFacebook, FaInstagram, FaTiktok,FaYoutube  } from "react-icons/fa";
import { Link } from "react-router-dom"
  const FooterFilm = () => {
    return (
      <div className="bg-white text-black m-10 p-6 rounded-lg shadow-md">
        {/* --- Grid chia 2 cột nội dung --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-6">
          {/* Cột trái */}
          <div>
            <a href="#" className="text-xl font-semibold text-[#DB976E]">
              Blog_Phim
            </a>
            <p>
              Là tổ chức giải trí trực tuyến đẳng cấp với kho phim đa dạng, chất lượng Full HD, tốc độ mượt mà.
            </p>

            <br />
            <p>
              <strong>Tên Công Ty:</strong> Công ty TNHH XTTech
            </p>
            <p>
              <strong>Chủ sở hữu:</strong> Peanut-11
            </p>
            <p>
              <strong>Website:</strong>{" "}
              
            </p>
            <p>
              <strong>Địa chỉ:</strong> 46 Tây Khê, Hải An, Hải Phòng
            </p>
            <p>
              <strong>Số điện thoại:</strong> 086585327
            </p>
            <p>
              <strong>Hashtag:</strong> #peanut #HanWangHo #XiaoHuaSheng
            </p>
          </div>

          {/* Cột phải */}
          <div className="text-center">
            <h1 className=" hidden text-5xl text-[#DB976E] font-serif italic tracking-wide mb-6">
              BLOG_FILM
            </h1>

           <div className="space-y-2">
  <p className="hover:text-[#DB976E] transition-colors">
    <Link to="/gioi-thieu">Giới Thiệu</Link>
  </p>
  <p className="hover:text-[#DB976E] transition-colors">
    <Link to="/dieu-khoan-su-dung">Điều Khoản Sử Dụng</Link>
  </p>
  <p className="hover:text-[#DB976E] transition-colors">
    <Link to="/chinh-sach-bao-mat">Chính Sách Bảo Mật</Link>
  </p>
  <p className="hover:text-[#DB976E] transition-colors">
    <Link to="/lien-he">Thông Tin Liên Hệ</Link>
  </p>
  <p className="hover:text-[#DB976E] transition-colors">
    <Link to="/cau-hoi-thuong-gap">Câu Hỏi Thường Gặp</Link>
  </p>
</div>
          </div>
        </div>

        {/* --- Icon mạng xã hội --- */}
        <div className="flex justify-center items-center gap-8 mt-10">
          <a
            href="https://www.facebook.com/vu.quyen.547476"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook className="text-[#0866FF] text-3xl hover:text-black transition-colors duration-200" />
          </a>

          <a
            href="https://www.instagram.com/xhs2705/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="text-[#FF1458] text-3xl hover:text-black transition-colors duration-200" />
          </a>

          <a
            href="https://tiktok.com/@ten_tiktok_cua_ban"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTiktok className="text-black text-3xl hover:text-[#333333] transition-colors duration-200" />
          </a>
            <a
            href="https://www.youtube.com/@ten_youtube_cua_ban"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube className="text-[#FF0033] text-3xl hover:text-black transition-colors duration-200" />
          </a>
        </div>

        {/* --- Dòng bản quyền nhỏ --- */}
        <p className="text-center text-gray-500 mt-6 text-sm">
          © 2025 Blog_Phim. All rights reserved.
        </p>
      </div>
    );
  };

  export default FooterFilm;
