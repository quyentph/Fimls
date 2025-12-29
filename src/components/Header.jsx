import { useState } from 'react'
import { BiSearch } from "react-icons/bi"
import { Link, useNavigate } from "react-router-dom"
import { HiMenu, HiX } from "react-icons/hi"
import '../App.css'

const Header = () => {
    // State lưu từ khóa tìm kiếm
    const [searchQuery, setSearchQuery] = useState("")

    // State quản lý mobile menu
    const [openMenu, setOpenMenu] = useState(false)
    const [openTheLoai, setOpenTheLoai] = useState(false)
    const [openQuocGia, setOpenQuocGia] = useState(false)

    // Hook để navigate
    const navigate = useNavigate()

    // Hàm xử lý khi click nút Search
    const handleSearch = () => {
        if (searchQuery.trim()) {
            // Navigate đến trang search với query
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
        }
    }

    // Hàm xử lý khi nhấn Enter
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch()
        }
    }

    return (
        <header className="w-full">
            <div className="flex items-center justify-between bg-[#333333] w-full h-[90px] px-6 md:px-16 relative">
                {/* Logo */}
                <h1 className="text-3xl md:text-5xl font-bold text-[#DB976E]">
                    <Link to="/home-movie">BLOG_PHIM</Link>
                </h1>

                {/* Hamburger Button - Chỉ hiện trên mobile */}
                <button
                    onClick={() => setOpenMenu(!openMenu)}
                    className="md:hidden text-white text-3xl z-50"
                >
                    {openMenu ? <HiX /> : <HiMenu />}
                </button>

                {/* Search Box - Ẩn trên mobile */}
                <div className="hidden md:flex items-center">
                    <input
                        type="text"
                        placeholder="Tìm kiếm tên phim..."
                        className="px-2 py-2 w-[250px] bg-[#1B1B1B] border rounded-md border-[#1B1B1B] text-white"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <button 
                        onClick={handleSearch}
                        className="flex items-center gap-2 bg-[#F2C281] text-[#333] font-bold py-2 px-4 ml-6 rounded-lg shadow-md hover:bg-[#e6b870] transition-colors hover:scale-110 active:scale-90"
                    >
                        <BiSearch className="text-xl" />
                    </button>
                </div>
            </div>

            {/* Navigation Menu - Ẩn trên mobile */}
            <nav className="bg-[#2D2D2D] w-full h-[60px] hidden md:flex items-center justify-center">
                <ul className="flex gap-10 text-white font-bold uppercase text-[1rem]">
                    <li className="header-li">
                        <Link to={"/home-movie"}>Trang Chủ</Link>
                    </li>
                    
                    {/* Dropdown Thể Loại */}
                    <li className="relative group cursor-pointer flex items-center">
                        <span className="hover:text-[#DB976E] transition-colors duration-200">Thể Loại</span>
                        <svg
                            className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        <ul className="header-li-ul">
                            <li className="header-li-2">
                                <Link to="/ngon-tinh">Ngôn Tình</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/dam_my">Đam Mỹ</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/hanh_dong">Hành Động</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/chinh_kich">Chính Kịch</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/hai_huoc">Hài Hước</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/gia_dinh">Gia Đình</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/khoa_hoc_vien_tuong">Khoa Học Viễn Tưởng</Link>
                            </li>
                        </ul>
                    </li>
                    
                    {/* Dropdown Quốc Gia */}
                    <li className="relative group cursor-pointer flex items-center">
                        <span className="hover:text-[#DB976E] transition-colors duration-200">Quốc Gia</span>
                        <svg
                            className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:rotate-180"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                        <ul className="header-li-ul">
                            <li className="header-li-2">
                                <Link to="/viet_nam">Việt Nam</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/trung_quoc">Trung Quốc</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/han_quoc">Hàn Quốc</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/thai_lan">Thái Lan</Link>
                            </li>
                            <li className="header-li-2">
                                <Link to="/au_my">Âu Mỹ</Link>
                            </li>
                        </ul>
                    </li>

                    <li className="header-li">
                        <Link to={"/full-movie"}>Phim Bộ</Link>
                    </li>
                    <li className="header-li">
                        <Link to="/single-movie">Phim Lẻ</Link>
                    </li>
                    <li className="header-li">
                        <Link to={"/patty-film"}>Phim chiếu rạp</Link>
                    </li>
                    <li className="header-li">
                        <Link to={"/car-toon-film"}>Phim Hoạt Hình</Link>
                    </li>
                </ul>
            </nav>

            {/* Mobile Menu - Chỉ hiện khi openMenu = true */}
            {openMenu && (
                <div className="md:hidden bg-[#333333] text-white absolute top-[90px] left-0 w-full z-40 shadow-lg">

                    {/* Search Bar trong Mobile Menu */}
                    <div className="bg-[#2D2D2D] px-4 py-4 border-b border-[#515050]">
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                placeholder="Tìm kiếm"
                                className="flex-1 px-3 py-2 bg-[#1B1B1B] border border-[#515050] rounded-md text-white text-sm focus:outline-none focus:border-[#DB976E]"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={handleKeyPress}
                            />
                            <button
                                onClick={handleSearch}
                                className="bg-[#F2C281] text-[#333] p-2 rounded-md hover:bg-[#e6b870]"
                            >
                                <BiSearch className="text-xl" />
                            </button>
                        </div>
                    </div>

                    {/* Menu Items */}
                    <div className="bg-[#2D2D2D]">
                        {/* TRANG CHỦ */}
                        <Link
                            to="/home-movie"
                            onClick={() => setOpenMenu(false)}
                            className="block px-6 py-4 text-white font-bold uppercase border-b border-[#515050] hover:bg-[#3D3D3D] hover:text-[#DB976E] transition-colors"
                        >
                            TRANG CHỦ
                        </Link>

                        {/* THỂ LOẠI - Dropdown */}
                        <div className="border-b border-[#515050]">
                            <button
                                onClick={() => setOpenTheLoai(!openTheLoai)}
                                className="w-full flex items-center justify-between px-6 py-4 text-white font-bold uppercase hover:bg-[#3D3D3D] transition-colors"
                            >
                                <span>THỂ LOẠI</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-200 ${openTheLoai ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {openTheLoai && (
                                <div className="bg-[#1B1B1B] py-2">
                                    <Link to="/ngon-tinh" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Ngôn Tình
                                    </Link>
                                    <Link to="/dam_my" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Đam Mỹ
                                    </Link>
                                    <Link to="/hanh_dong" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Hành Động
                                    </Link>
                                    <Link to="/chinh_kich" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Chính Kịch
                                    </Link>
                                    <Link to="/hai_huoc" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Hài Hước
                                    </Link>
                                    <Link to="/gia_dinh" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Gia Đình
                                    </Link>
                                    <Link to="/khoa_hoc_vien_tuong" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Khoa Học Viễn Tưởng
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* QUỐC GIA - Dropdown */}
                        <div className="border-b border-[#515050]">
                            <button
                                onClick={() => setOpenQuocGia(!openQuocGia)}
                                className="w-full flex items-center justify-between px-6 py-4 text-white font-bold uppercase hover:bg-[#3D3D3D] transition-colors"
                            >
                                <span>QUỐC GIA</span>
                                <svg
                                    className={`w-5 h-5 transition-transform duration-200 ${openQuocGia ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {openQuocGia && (
                                <div className="bg-[#1B1B1B] py-2">
                                    <Link to="/viet_nam" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Việt Nam
                                    </Link>
                                    <Link to="/trung_quoc" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Trung Quốc
                                    </Link>
                                    <Link to="/han_quoc" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Hàn Quốc
                                    </Link>
                                    <Link to="/thai_lan" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Thái Lan
                                    </Link>
                                    <Link to="/au_my" onClick={() => setOpenMenu(false)} className="block px-10 py-3 text-white hover:text-[#DB976E] hover:bg-[#2D2D2D]">
                                        Âu Mỹ
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* PHIM BỘ */}
                        <Link
                            to="/full-movie"
                            onClick={() => setOpenMenu(false)}
                            className="block px-6 py-4 text-white font-bold uppercase border-b border-[#515050] hover:bg-[#3D3D3D] hover:text-[#DB976E] transition-colors"
                        >
                            PHIM BỘ
                        </Link>

                        {/* PHIM LẺ */}
                        <Link
                            to="/single-movie"
                            onClick={() => setOpenMenu(false)}
                            className="block px-6 py-4 text-white font-bold uppercase border-b border-[#515050] hover:bg-[#3D3D3D] hover:text-[#DB976E] transition-colors"
                        >
                            PHIM LẺ
                        </Link>

                        {/* PHIM CHIẾU RẠP */}
                        <Link
                            to="/patty-film"
                            onClick={() => setOpenMenu(false)}
                            className="block px-6 py-4 text-white font-bold uppercase border-b border-[#515050] hover:bg-[#3D3D3D] hover:text-[#DB976E] transition-colors"
                        >
                            PHIM CHIẾU RẠP
                        </Link>

                        {/* PHIM HOẠT HÌNH */}
                        <Link
                            to="/car-toon-film"
                            onClick={() => setOpenMenu(false)}
                            className="block px-6 py-4 text-white font-bold uppercase hover:bg-[#3D3D3D] hover:text-[#DB976E] transition-colors"
                        >
                            PHIM HOẠT HÌNH
                        </Link>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header