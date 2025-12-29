import React, { useEffect, useState, useRef } from 'react';
import { FaPlay, FaArrowLeft, FaArrowRight, FaBars } from 'react-icons/fa';
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { FaExpand, FaCompress } from "react-icons/fa";
import Share_FilmHot from '../components-child/components-child-child/Share_FilmHot';
import Share_Share from '../components-child/components-child-child/Share_Share';
import ShareComman from '../components-child/components-child-child/ShareComman';
import { useParams, useSearchParams } from 'react-router-dom';
import Ep1 from '../Episodes_2/ep1';
import Ep2 from '../Episodes_2/ep2';
import Ep3 from '../Episodes_2/ep3';
import peanutVideo from "../video_mp4_2/Dora_1.mp4";
import dora2 from "../video_mp4_2/Dora2.mp4";
import dora3 from "../video_mp4_2/Dora3.mp4";

const Main_Movie_Child2 = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const episodeQuery = searchParams.get("episode");

    const [activeEpisode, setActiveEpisode] = useState(episodeQuery ? Number(episodeQuery) : 1);
    const [isPlayVideo, setIsPlayVideo] = useState(false);
    const [progress, setProgress] = useState(0);
    const videoPlay = useRef(null);
    const [volume, setVolume] = useState(1);
    const [showVolumeBar, setShowVolumeBar] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);

    const handleVolume = (e) => {
        const video = videoPlay.current;
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const newVolume = Math.min(Math.max(x / rect.width, 0), 1);
        video.volume = newVolume;
        setVolume(newVolume);
    };

    const handleFullScreen = () => {
        const video = videoPlay.current;
        if (!document.fullscreenElement) {
            if (video.requestFullscreen) video.requestFullscreen();
            setIsFullScreen(true);
        } else {
            if (document.exitFullscreen) document.exitFullscreen();
            setIsFullScreen(false);
        }
    };

    const videos = {
        1: peanutVideo,
        2: dora2,
        3: dora3,
    };

    const episodes = [1, 2, 3];

    const renderEpisode = () => {
        switch (activeEpisode) {
            case 1: return <Ep1 />;
            case 2: return <Ep2 />;
            case 3: return <Ep3 />;
            default: return null;
        }
    };

    const handleClickPlay = () => {
        if (videoPlay.current) {
            videoPlay.current.play();
            setIsPlayVideo(true);
        }
    };

    // Khi đổi phim hoặc query episode → set activeEpisode
    useEffect(() => {
        setActiveEpisode(episodeQuery ? Number(episodeQuery) : 1);
    }, [id, episodeQuery]);

    // Cập nhật progress bar
    useEffect(() => {
        const video = videoPlay.current;
        const updateProgress = () => {
            if (video?.duration) setProgress((video.currentTime / video.duration) * 100);
        };
        video?.addEventListener('timeupdate', updateProgress);
        return () => video?.removeEventListener('timeupdate', updateProgress);
    }, []);

    // Khi đổi tập → reset video
    useEffect(() => {
        if (videoPlay.current) {
            videoPlay.current.pause();
            videoPlay.current.currentTime = 0;
            setIsPlayVideo(false);
            setProgress(0);
        }
    }, [activeEpisode]);

    const handleSeek = (e) => {
        const video = videoPlay.current;
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const newTime = (x / rect.width) * video.duration;
        video.currentTime = newTime;
        setProgress((newTime / video.duration) * 100);
    };

    const handlePrevNext = (direction) => {
        setActiveEpisode(prev => {
            if (direction === "prev" && prev > 1) return prev - 1;
            if (direction === "next" && prev < episodes.length) return prev + 1;
            return prev;
        });
    };

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 m-0 md:m-10 bg-[#212121] mt-[100px] md:mt-[151px]'>
            <div className='col-span-1 md:col-span-2 border-r-0 md:border-r-2 border-r-[#323232]'>
                {/* Breadcrumb */}
                <div className='flex items-center bg-[#1C1C1C] px-2 py-3 text-xs md:text-base'>
                    <p className='pr-1 pb-1'>🏠</p>
                    <p className='text-[#838383]'>
                        BlogPhim / Phim Bộ / Đậu Phộng Ăn Liền / <strong className='text-[#BDBDBD]'> Tập {activeEpisode}</strong>
                    </p>
                </div>

                {/* Video */}
                <div className='relative border-b-4 border-b-[#515050] p-2'>
                    <video
                        ref={videoPlay}
                        src={videos[activeEpisode]}
                        className='w-full h-auto'
                        onClick={() => {
                            if (videoPlay.current.paused) {
                                videoPlay.current.play();
                                setIsPlayVideo(true);
                            } else {
                                videoPlay.current.pause();
                                setIsPlayVideo(false);
                            }
                        }}
                    />
                    {!isPlayVideo && <button onClick={handleClickPlay} className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'><FaPlay className='text-white text-4xl' /></button>}

                    {/* Progress bar */}
                    <div onClick={handleSeek} className='absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-400 w-[90%] h-2 rounded-md cursor-pointer overflow-hidden'>
                        <div className='bg-red-500 h-full transition-all duration-200' style={{ width: `${progress}%` }}></div>
                    </div>

                    {/* Volume */}
                    {showVolumeBar && <div onClick={handleVolume} className='absolute top-32 right-8 bg-gray-400 w-2 h-24 rounded-md cursor-pointer overflow-hidden flex flex-col-reverse'>
                        <div className='bg-red-500 w-full transition-all duration-200' style={{ height: `${volume * 100}%` }}></div>
                    </div>}

                    <div onClick={() => setShowVolumeBar(!showVolumeBar)} className='absolute top-56 right-6 text-white text-xl cursor-pointer'>{volume > 0 ? <FaVolumeUp /> : <FaVolumeMute />}</div>

                    {/* Fullscreen */}
                    <div onClick={handleFullScreen} className='absolute bottom-9 right-5 text-white text-xl cursor-pointer'>{isFullScreen ? <FaCompress /> : <FaExpand />}</div>
                </div>

                {/* Prev / Next */}
                <div className="border-b-4 border-b-[#515050] flex items-center w-full text-gray-300 divide-x divide-gray-700">
                    <button onClick={() => handlePrevNext("prev")} disabled={activeEpisode === 1} className={`flex-1 flex items-center justify-center gap-2 bg-[#101010] py-4 transition ${activeEpisode === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}><FaArrowLeft /> PREV</button>
                    {/* <button className="flex-1 flex items-center justify-center gap-2 bg-[#101010] py-4 hover:bg-gray-800 transition"><FaBars /> ALL</button> */}
                    <button onClick={() => handlePrevNext("next")} disabled={activeEpisode === episodes.length} className={`flex-1 flex items-center justify-center gap-2 bg-[#101010] py-4 transition ${activeEpisode === episodes.length ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}>NEXT <FaArrowRight /></button>
                </div>

                {/* Chọn tập */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 mx-2 my-4">
                    {episodes.map(ep => (
                        <button key={ep} onClick={() => setActiveEpisode(ep)} className={`px-3 py-2 rounded-lg text-sm md:text-base transition-all ${activeEpisode === ep ? 'bg-[#2F2F2F] text-[#C98565]' : 'bg-[#666666] text-white hover:text-[#C98565]'}`}>Tập {ep}</button>
                    ))}
                </div>

                {/* Nội dung tập */}
                <div className="mt-6">{renderEpisode()}</div>

                {/* Mô tả */}
                <div className='p-4 md:p-8'>
                    <h1 className='text-white text-2xl md:text-3xl font-bold'>Doraemon - Tập {activeEpisode}</h1>
                    <p className='text-[#989898] pt-4'>Doraemon là bộ phim kể về câu chuyện của 1 nhóm học sinh cùng chú mèo máy đến từ tương lai...</p>
                </div>

                <div className='border-t-4 border-t-[#505151]'><Share_Share /></div>
                <div className='border-t-4 border-t-[#505151]'><ShareComman /></div>
            </div>

            {/* Sidebar */}
            <div className='hidden md:block col-span-1 bg-[#212121] pa-single-movie'>
                <Share_FilmHot />
                </div>
        </div>
    );
};

export default Main_Movie_Child2;
