import React from 'react'
import { useState } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import movies from '../data/DataNewFilm'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules"
import "swiper/css";
import "swiper/css/navigation";
import ShareComman from '../components-child/components-child-child/ShareComman';
import Share_Share from '../components-child/components-child-child/Share_Share';
import Share_FilmHot from '../components-child/components-child-child/Share_FilmHot';
import trailerVideo from "../video_mp4/hle25.mp4";



const MainMovie = () => {
    const { id } = useParams();
    const location = useLocation();

  
    const currentMovie = movies[id - 1] || movies[0];


    const getWatchPath = () => {
        const path = location.pathname;
        if (path.includes('/ngon-tinh/')) {
            return `/ngon-tinh/movie/${id}/watch`;
        } else if (path.includes('/dam_my/')) {
            return `/dam_my/movie/${id}/watch`;
        } else if (path.includes('/hanh_dong/')) {
            return `/hanh_dong/movie/${id}/watch`;
        } else if (path.includes('/chinh_kich/')) {
            return `/chinh_kich/movie/${id}/watch`;
        } else if (path.includes('/car-toon-film/')) {
            return `/car-toon-film/movie/${id}/watch`;
        } else {
            return `/movie/${id}/watch`;
        }
    };

    const getMovieDetailPath = (movieIndex) => {
        const path = location.pathname;
        if (path.includes('/ngon-tinh/')) {
            return `/ngon-tinh/movie/${movieIndex + 1}`;
        } else if (path.includes('/dam_my/')) {
            return `/dam_my/movie/${movieIndex + 1}`;
        } else if (path.includes('/hanh_dong/')) {
            return `/hanh_dong/movie/${movieIndex + 1}`;
        } else if (path.includes('/chinh_kich/')) {
            return `/chinh_kich/movie/${movieIndex + 1}`;
        } else if (path.includes('/car-toon-film/')) {
            return `/car-toon-film/movie/${movieIndex + 1}`;
        } else {
            return `/movie/${movieIndex + 1}`;
        }
    };

    const [activeBtn, setActiveBtn] = useState("watch_film")
    const [overlay, setOverlay] = useState("true")
    const [overlayContents, setOverlayContents] = useState("")
    const episodes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const buttons = [
        { id: "watch_film", label: "Xem Phim" },
        { id: "infor", label: "Thông Tin" },
        { id: "trailer", label: "Trailer" },
        { id: "perfor", label: "Diễn Viên" }
    ]
    const [activeStateBtn, setActiveStateBtn] = useState(0)

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 m-0 md:m-10 bg-[#212121] mt-[100px] md:mt-[151px]'>
            <div className='col-span-1 md:col-span-2 border-r-0 md:border-r-2 border-r-[#515050]'>
                <div className='flex items-center bg-[#1C1C1C] px-4 py-3'>
                    <p className='pr-1 pb-1'><a href="http://localhost:5173/home-movie">🏠</a> </p>
                    <p className='text-[#838383] text-sm md:text-base'><a href="http://localhost:5173/home-movie">BlogPhim / Phim Bộ / </a><strong className='text-[#BDBDBD]'>{currentMovie.title}</strong></p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-4 pt-8 border-b-4 border-b-[#515050] px-4'>
  
                    <div className='col-span-1 flex flex-col items-center md:items-start md:pl-5'>
                        <img src={currentMovie.image}
                            alt={currentMovie.title} className='w-64 md:w-[80%] h-80 md:h-56 rounded-md m-2 object-cover' />
                    </div>

                    <div className='col-span-3 text-center md:text-left'>
                        <div className='mb-2'>
                            <h1 className='text-3xl md:text-4xl text-[#FFFFFF] font-bold mb-2'>{currentMovie.title}</h1>
                            <p className='text-[#C98565] mb-4'>{currentMovie.country || 'Hàn Quốc'}</p>

                            <div className='border-b-2 border-b-[#515050] pb-2 flex justify-center md:justify-start'>
                                <p className='flex items-center justify-center bg-[#C98565] w-[100px] h-[40px] text-white rounded-md'>
                                    {currentMovie.quality || 'Hoàn Tất'}
                                </p>
                            </div>

                            <div className='flex items-center justify-center md:justify-start pt-3 border-b-2 border-b-[#515050] pb-2'>
                                <p className='text-[#FFFFFF] rounded-md text-[2rem] font-bold py-1 px-3 bg-[#323232]'>{currentMovie.ratting || '10'}</p>
                                <div className='flex flex-col pl-5'>
                                    <span>⭐⭐⭐⭐⭐</span>
                                    <span className='text-[#81858F] pl-1'>29 vote</span>
                                </div>
                            </div>

                            <div className='flex items-center justify-center md:justify-start text-[#FFFFFF] font-bold cursor-pointer'>
                                <p className='m-2 hover:text-[#C98565] px-2 border-r-[1px] border-r-[#515050]'>{currentMovie.genre || 'Cổ Trang'}</p>
                                <p className='hover:text-[#C98565]'>Chính Kịch</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex items-center m-4'>
                    {buttons.map((btn) => (
                        <button
                            key={btn.id}
                            onClick={() => {
                                setActiveBtn(btn.id);
                            }}
                            className={
                                activeBtn === btn.id
                                    ? "bg-[#C98565] px-4 py-2 text-[#FFFFFF] font-bold rounded-md cursor-pointer hover:bg-[#C95856] mr-4"
                                    : "text-white font-bold mr-4 hover:text-[#C98565]"
                            }
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>

                <div className="text-white m-4">
                    {activeBtn === "infor" && (
                        <>
                            <h1 className='text-2xl uppercase font-bold mb-2'>Tóm tắt</h1>
                            <p>{currentMovie.title} là 1 bộ phim hay nói về .......</p>
                        </>
                    )}

                    {activeBtn === "perfor" && (
                       <>
                        <p className='text-xl uppercase font-bold mb-2'>Đạo diễn: ...</p>
                        <p className='text-xl uppercase font-bold mb-2'>Diễn viên: ...</p>
                       </>
                    )}

                    {activeBtn === "trailer" && (
                        <div className="w-full mt-4">
                            <video
                                src={trailerVideo}
                                controls
                                className="w-full rounded-lg"
                            />
                        </div>
                    )}

                </div>


                <div className="border-t-4 border-t-[#515050] p-4 md:p-8">
                    <h1 className='text-lg md:text-xl text-white font-bold mb-3'>Chọn Tập Phim</h1>
                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2">
                        {episodes.map((ep) => (
                            <Link
                                key={ep}
                                to={`${getWatchPath()}?episode=${ep}`}
                            >
                                <button
                                    className="w-full px-3 py-2 rounded-lg text-sm md:text-base transition-all bg-[#666666] text-white hover:bg-[#C98565] hover:text-white"
                                >
                                    Tập {ep}
                                </button>
                            </Link>
                        ))}
                    </div>
                </div>

                <Share_Share />

                <div className="bg-[#1E1E1E] px-4 md:px-10 py-6">
                    <h2 className="text-white text-xl font-bold mb-5">Phim Đề Xuất</h2>

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        slidesPerView={3}
                        spaceBetween={10}
                        loop={true}
                        navigation
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 0,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 0,
                            },
                        }}
                        grabCursor={true}
                        className="cursor-pointer"
                    >
                        {movies.map((movie, index) => (
                            <SwiperSlide key={index}>
                                <Link to={getMovieDetailPath(index)}>
                                    <img
                                        src={movie.image}
                                        alt={movie.title}
                                        className="w-[80%] h-32 md:h-48 rounded-md m-10 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                                    />
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>


                <ShareComman />

            </div>
            <div className="hidden md:block col-span-1 bg-[#1B1B1B] pa-single-movie">
                <Share_FilmHot />
            </div>

        </div>
    )
}

export default MainMovie
