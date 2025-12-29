import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import movies from "../../data/DataTopFilm";
import { useState } from "react";
import { Link } from "react-router-dom";

const Componetsshared = ({
  routePrefix = "",
  pageTitle = "Phim Lẻ",
  sectionTitle = "Phim bộ HOT",
  sidebarTitle = "Phim đề xuất"
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 4;

  const totalPages = Math.ceil(movies.length / moviesPerPage);

  const startIndex = (currentPage - 1) * moviesPerPage;
  const endIndex = startIndex + moviesPerPage;
  const moviesToShow = movies.slice(startIndex, endIndex);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
   <div className="grid grid-cols-1 md:grid-cols-3 bg-[#848484] gap-5 mt-[50px] md:mt-[140px]">

      {/* MAIN CONTENT */}
      <div className="order-1 md:order-none col-span-1 md:col-span-2 flex flex-col bg-[#1B1B1B] pa-single-movie">

        <div className="flex items-center w-full mx-4 my-4 mb-6">
          <h3 className="px-4 text-white uppercase font-bold">{pageTitle}</h3>
        </div>

        <div className="mt-6 flex items-center justify-between mx-6 my-6">
          <h2 className="text-white text-xl font-semibold border-l-4 pl-2 border-[#D2926B]">
            {sectionTitle}
          </h2>

          <div>
            <button onClick={handlePrev} className="btn-back-fw">
              <IoChevronBack />
            </button>
            <button onClick={handleNext} className="btn-back-fw">
              <IoChevronForward />
            </button>
          </div>
        </div>

        {/* GRID FILM */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 m-10">
          {moviesToShow.map((movie, index) => (
            <Link to={`${routePrefix}/movie/${startIndex + index + 1}`} key={index}>
              <div className="bg-[#0E141B] rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:border border-white transition-transform duration-300 cursor-pointer">

                <div className="relative">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-full h-36 sm:h-48 md:h-56 lg:h-64 object-cover"
                  />

                  <span className="text-[12px] absolute top-2 left-2 py-1 px-2 bg-black text-white font-bold uppercase rounded-xl">
                    {movie.quality}
                  </span>

                  <span className="absolute bottom-2 left-2 bg-black text-white py-1 px-2 rounded-md text-xs">
                    {movie.views} {movie.views === 1 ? "view" : "views"}
                  </span>

                  <span className="absolute bottom-2 right-2 bg-[#DB976E] text-white text-[10px] font-bold py-1 px-2 rounded-sm">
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

        {/* PAGINATION */}
        <div className="flex items-center mt-6 mx-4 my-4 mb-6">
          <p className="text-[#8C8C8C] mr-5">
            Page {currentPage} of {totalPages}
          </p>

          <div className="flex gap-3">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded ${
                  currentPage === i + 1
                    ? "bg-[#DB976E] text-white font-bold"
                    : "bg-[#333] text-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="order-2 md:order-none col-span-1 bg-[#1B1B1B] pa-single-movie">
        <h1 className="px-4 mb-6 text-[#FCFCFC] text-[1.5rem] pt-4">
          {sidebarTitle}
        </h1>

        <div className="flex flex-col gap-4 px-4">
          {movies.slice(0, 4).map((movie, index) => (
            <Link to={`${routePrefix}/movie/${index + 1}`} key={index}>
              <div className="w-full relative rounded-lg shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer overflow-hidden bg-[#0E141B]">

                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-32 object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                <span className="absolute bottom-8 left-3 right-3 text-white font-semibold text-sm line-clamp-1">
                  {movie.title}
                </span>

                <span className="absolute bottom-2 left-3 text-gray-300 text-xs font-medium">
                  View: {movie.views}
                </span>

              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Componetsshared;
