import React from 'react'
import movies from '../../data/DataTopFilm'
import { Link } from "react-router-dom";


const Share_FilmHot = () => {
    return (
        <div>
            <div>
                <h1 className="px-4 mb-11 text-[#FCFCFC] text-[1.5rem] pt-4">Phim đề xuất</h1>
            </div>

            <div className='flex flex-wrap gap-6'>
                {movies.map((movie) => (
                    <Link
                        key={movie.id}
                        to={`/movie/${movie.id}/watch`}
                        className='w-full relative rounded-lg shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer flex flex-col items-center gap-3 p-2'
                    >
                        <img
                            src={movie.image}
                            alt={movie.title}
                            className='w-[calc(100%-10%)] relative h-32 object-cover rounded-lg'
                        />

                        <span className="absolute bottom-6 left-10 text-white font-sans px-2 py-1 rounded">
                            {movie.title}
                        </span>

                        <span className="absolute font-bold bottom-1 left-10 text-[#ECECEE] font-sans px-2 py-1 rounded">
                            View : {movie.views}
                        </span>
                    </Link>
                ))}
            </div>

        </div>
    )
}

export default Share_FilmHot