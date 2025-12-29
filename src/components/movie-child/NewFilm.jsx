import React from "react";
import movies from "../../data/DataNewFilm";
import { Link } from "react-router-dom";

const PhimMoiCapNhat = () => {
  return (
    <div className="p-4">
      <h1 className="title-common">Phim mới cập nhật</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10">
        {movies.map((movie, index) => (
          <Link to={`/movie/${index + 1}`} key={index}>
            <div className="bg-[#0E141B] rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:border border-white transition-transform duration-300 cursor-pointer">
              <div className="relative">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-64 object-cover"  
                />
                <span className="text-[12px] cursor-default absolute top-2 left-2 py-1 px-2 bg-black text-white font-bold uppercase rounded-xl">
                  {movie.quality}
                </span>
                <span className="cursor-default absolute rounded-md bottom-2 left-2 bg-black text-white py-1 px-2">
                  {movie.views} {movie.views === 1 ? "view" : "views"}
                </span>
                <span className="absolute text-[10px] font-bold text-[rgba(255,255,255,1.2)] py-1 px-2 cursor-default bottom-2 right-2 bg-[#DB976E] rounded-sm">
                  {movie.episodes}
                </span>
              </div>
              <div className="p-2 text-center">
                <h2 className="text-white font-semibold text-md line-clamp-2">
                  {movie.title}
                </h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PhimMoiCapNhat;
