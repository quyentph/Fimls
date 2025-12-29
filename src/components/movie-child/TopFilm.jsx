import React from 'react';
import movies from "../../data/DataTopFilm";
import { Link } from "react-router-dom";

const TopFilm = () => {
  return (
    <div className='p-4 hidden md:block'>
      <h1 className='title-common'>Top Phim Bộ</h1>

      <div className='flex flex-wrap gap-4'>
        {movies.map((movie, index) => (
          <Link to={`/movie/${index + 1}`} key={index} className="w-full">
            <div className='w-full rounded-lg shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex items-center gap-3 p-2'>
              <img 
                src={movie.image} 
                alt={movie.title}
                className='w-16 h-24 object-cover rounded-lg'
              />
              <div className='flex-1 flex flex-col justify-center h-full'>
                <div className='text-white font-bold' title={movie.title}>
                  {movie.title}
                </div>
                <div className='flex justify-start items-center text-xs text-gray-300 mt-1 gap-3'>
                  <span className='flex items-center gap-1 text-yellow-400 border rounded-xl py-1 px-1 border-[#facc15] cursor-default'>
                    ⭐ {movie.ratting}
                  </span>
                  <span className='px-2 py-0.5 bg-red-600 cursor-default text-white rounded'>
                    {movie.episodes}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default TopFilm;
