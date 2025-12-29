import React, { useEffect, useState, useRef } from 'react';
import { FaPlay, FaArrowLeft, FaArrowRight, FaBars, FaVolumeUp, FaVolumeMute, FaExpand, FaCompress } from 'react-icons/fa';
import { useParams, useSearchParams } from 'react-router-dom';

import Share_FilmHot from '../components-child/components-child-child/Share_FilmHot';
import Share_Share from '../components-child/components-child-child/Share_Share';
import ShareComman from '../components-child/components-child-child/ShareComman';

import Episodes1 from '../Episodes/Episodes1';
import Episodes2 from '../Episodes/Episodes2';
import Episodes3 from '../Episodes/Episodes3';
import Episodes4 from '../Episodes/Episodes4';
import Episodes5 from '../Episodes/Episodes5';
import Episodes6 from '../Episodes/Episodes6';
import Episodes7 from '../Episodes/Episodes7';
import Episodes8 from '../Episodes/Episodes8';
import Episodes9 from '../Episodes/Episodes9';

import topMovies from '../data/DataNewFilm';
import newMovies from '../data/DataNewFilm';
import singleMovies from '../data/DataSingleFilm';

import peanutVideo from "../video_mp4_2/Dora_1.mp4";
import hle25_2 from "../video_mp4/hle25.mp4";
import hle25_3 from "../video_mp4/hle_3.mp4";
import hle25_4 from "../video_mp4/hle_4.mp4";
import hle25_5 from "../video_mp4/hle_5.mp4";
import t1_doran from "../video_mp4/t1doran.mp4";
import hle25_7 from "../video_mp4/hle_7.mp4";
import hlePeanut from "../video_mp4/hlePeanut.mp4";
import hle25_9 from "../video_mp4/hle_9.mp4";
import hle25_1 from "../video_mp4/hle25_1.mp4";

const Main_Movie_Child = () => {
    const { id } = useParams(); 
    const [searchParams] = useSearchParams();
    const episodeQuery = searchParams.get("episode");

    
    const allMovies = [...topMovies, ...newMovies, ...singleMovies];
    const currentMovie = allMovies[id - 1] || allMovies[0];

    const [activeEpisode, setActiveEpisode] = useState(episodeQuery ? Number(episodeQuery) : 1);
    const [isPlayVideo, setIsPlayVideo] = useState(false);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(1);
    const [showVolumeBar, setShowVolumeBar] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);

    const videoPlay = useRef(null);

    const videos = {
        1: peanutVideo,
        2: hle25_2,
        3: hle25_3,
        4: hle25_4,
        5: hle25_5,
        6: t1_doran,
        7: hle25_7,
        8: hlePeanut,
        9: hle25_9,
        10: hle25_1,
    };

    const episodes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const renderEpisode = () => {
        switch (activeEpisode) {
            case 1: return <Episodes1 />;
            case 2: return <Episodes2 />;
            case 3: return <Episodes3 />;
            case 4: return <Episodes4 />;
            case 5: return <Episodes5 />;
            case 6: return <Episodes6 />;
            case 7: return <Episodes7 />;
            case 8: return <Episodes8 />;
            case 9: return <Episodes9 />;
            default: return <Episodes1 />;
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

    const handleClickPlay = () => {
        videoPlay.current?.play();
        setIsPlayVideo(true);
    };

    const handleSeek = (e) => {
        const video = videoPlay.current;
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const newTime = (x / rect.width) * video.duration;
        video.currentTime = newTime;
        setProgress((newTime / video.duration) * 100);
    };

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
            video.requestFullscreen();
            setIsFullScreen(true);
        } else {
            document.exitFullscreen();
            setIsFullScreen(false);
        }
    };

    const handlePrevNext = (type) => {
        setActiveEpisode(prev => {
            if (type === "prev" && prev > 1) return prev - 1;
            if (type === "next" && prev < episodes.length) return prev + 1;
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
                       <a href="http://localhost:5173/home-movie"> BlogPhim /</a> {currentMovie.title} / <strong className='text-[#BDBDBD]'> Tập {activeEpisode}</strong>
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
                    <h1 className='text-white text-2xl md:text-3xl font-bold'>{currentMovie.title} - Tập {activeEpisode}</h1>
                    <p className='text-[#989898] pt-4'>{currentMovie.description || 'Đậu phộng ăn liền là 1 bộ phim hành động hài kể về 5 anh chàng nhà HLE...'}</p>
                </div>

                <div className='border-t-4 border-t-[#505151]'><Share_Share /></div>
                <div className='border-t-4 border-t-[#505151]'><ShareComman /></div>
            </div>

            {/* Sidebar */}
            <div className='hidden md:block col-span-1 bg-[#212121] pa-single-movie'><Share_FilmHot /></div>
        </div>
    );
};

export default Main_Movie_Child;
