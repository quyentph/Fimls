import React, { useState } from "react";
import movies from "../data/DataTopFilm";
import { Link } from "react-router-dom";

const Share_Nation_And_Category = ({ title, categoryName, routePrefix = "" }) => {
    const [activeBtn, setActiveBtn] = useState("1");
    const [activeBtn2, setActiveBtn2] = useState("update");

    const btn = [
        { id: "1", name: "1" },
        { id: "2", name: "2" },
        { id: "3", name: "..." },
        { id: "6", name: "6" }
    ];

    const btn2 = [
        { id: "update", title: "Cập Nhật" },
        { id: "trend", title: "Xu Hướng" },
        { id: "view_more", title: "Xem Nhiều" }
    ];


    let filteredMovies =
        activeBtn2 === "trend" ? movies.slice(0, 2) :
        activeBtn2 === "view_more" ? movies.slice(2, 4) :
        movies;

    // Filter page
    let filterNext_BackFilm =
        activeBtn === "1" ? filteredMovies.slice(0, 2) :
        activeBtn === "2" ? filteredMovies.slice(2, 4) :
        activeBtn === "6" ? filteredMovies : movies
        

    return (
        <div className="
            grid 
            grid-cols-1          
            lg:grid-cols-4      
            gap-6 
            bg-[#02080F] 
            mt-[150px]
            px-4 lg:px-0
        ">
            
     
            <div className="lg:col-span-3">

                <div className="px-4 py-3 lg:pl-7">
                    <p className="flex items-center gap-1 text-[#838383] text-sm sm:text-base">
                        <a href="http://localhost:5173/home-movie">🏠 BlogPhim /</a>
                        <strong className="text-[#BDBDBD] hover:text-[#DB976E] cursor-pointer">
                            {categoryName}
                        </strong>
                    </p>
                    <h1 className="font-bold text-xl sm:text-2xl lg:text-3xl text-white p-4">
                        {title}
                    </h1>
                </div>

                <div className="flex gap-4 sm:gap-6 px-4 mb-6 justify-center flex-wrap">
                    {btn2.map(b => {
                        const isActive = activeBtn2 === b.id;
                        return (
                            <button
                                key={b.id}
                                onClick={() => setActiveBtn2(b.id)}
                                className={`uppercase font-bold text-base sm:text-xl transition-all border-b-4 pb-1
                                    ${isActive
                                        ? "text-[#DB976E] border-b-[#DB976E]"
                                        : "text-white border-b-transparent hover:border-b-[#DB976E]"}`}
                            >
                                {b.title}
                            </button>
                        );
                    })}
                </div>

                <div className="
                    grid
                    grid-cols-2
                    sm:grid-cols-3
                    lg:grid-cols-4
                    gap-4 sm:gap-6
                    p-4 sm:p-8
                    bg-[#0B0E13]
                    rounded-xl
                ">
                    {filterNext_BackFilm.map((movie, index) => (
                        <Link to={`${routePrefix}/movie/${index + 1}`} key={index}>
                            <div className="
                                bg-[#0E141B] 
                                rounded-xl 
                                overflow-hidden 
                                border 
                                border-transparent 
                                shadow-lg 
                                hover:border-[#DB976E] 
                                hover:scale-[1.04] 
                                transition-all 
                                duration-300 
                                cursor-pointer
                            ">
                                <div className="relative">
                                    <img
                                        src={movie.image}
                                        alt={movie.title}
                                        className="w-full h-48 sm:h-64 object-cover"
                                    />

                                    <span className="absolute top-2 left-2 py-1 px-2 bg-black/80 text-white text-[10px] sm:text-[12px] font-bold uppercase rounded-md">
                                        {movie.quality}
                                    </span>

                                    <span className="absolute bottom-2 left-2 py-1 px-2 bg-black/80 text-white text-[10px] sm:text-[12px] rounded-md">
                                        {movie.views} {movie.views === 1 ? "view" : "views"}
                                    </span>

                                    <span className="absolute bottom-2 right-2 py-1 px-2 bg-[#DB976E] text-white text-[10px] font-bold rounded-md">
                                        {movie.episodes}
                                    </span>
                                </div>

                                <div className="p-3 text-center">
                                    <h2 className="text-white font-semibold text-sm sm:text-md line-clamp-2">
                                        {movie.title}
                                    </h2>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Pagination */}
                <div className="text-white flex items-center justify-center p-6 flex-wrap gap-2">
                    {btn.map(b => (
                        <button
                            key={b.id}
                            onClick={() => setActiveBtn(b.id)}
                            className={`px-4 py-2 rounded-full transition-all
                                ${activeBtn === b.id
                                ? "bg-[#DB976E] text-white font-bold border border-[#DB976E]"
                                : "border border-gray-300 hover:bg-[#DB976E] hover:text-white"}`}
                        >
                            {b.name}
                        </button>
                    ))}
                </div>
            </div>

         
            <div className="lg:col-span-1 p-6 sm:p-10 bg-[#0B0E13] rounded-xl">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase text-[#DB976E] border-b-2 border-white pb-2 mb-6">
                    Top Phim Lẻ
                </h1>

                <div className="flex flex-col gap-4">
                    {movies.map((movie, index) => (
                        <Link to={`${routePrefix}/movie/${index + 1}`} key={index}>
                            <div className="w-full rounded-lg shadow-md hover:scale-[1.03] transition-transform duration-300 cursor-pointer flex items-center gap-4 bg-[#0E141B] p-3">
                                <img
                                    src={movie.image}
                                    alt={movie.title}
                                    className="w-14 h-20 sm:w-16 sm:h-24 object-cover rounded-lg"
                                />

                                <div className="flex-1">
                                    <div className="text-white font-bold text-sm sm:text-base line-clamp-1">
                                        {movie.title}
                                    </div>

                                    <div className="flex items-center text-xs sm:text-sm text-gray-300 mt-2 gap-2">
                                        <span className="flex items-center gap-1 text-yellow-400 border border-yellow-400 rounded-xl px-2 py-0.5">
                                            ⭐ {movie.ratting}
                                        </span>

                                        <span className="px-2 py-0.5 bg-red-600 text-white rounded text-[10px] sm:text-[12px]">
                                            {movie.episodes}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Share_Nation_And_Category;
