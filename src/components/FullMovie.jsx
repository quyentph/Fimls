// import React from 'react'
// import movies from '../data/DataTopFilm'
// import { Link } from 'react-router-dom'

// const FullMovie = () => {
//     return (
//         <div className="pt-[150px] bg-[#1a1a1a] min-h-screen">
//             <div className="container mx-auto px-4">
//                 <h1 className="text-white text-3xl font-bold mb-8">Phim Bộ</h1>
                
//                 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//                     {movies.map((movie, index) => (
//                         <Link to={`/movie/${index + 1}`} key={index}>
//                             <div className="bg-[#2a2a2a] rounded-lg overflow-hidden hover:scale-105 transition-transform">
//                                 <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover" />
//                                 <div className="p-3">
//                                     <h3 className="text-white font-bold">{movie.title}</h3>
//                                     <p className="text-gray-400 text-sm">{movie.episodes}</p>
//                                 </div>
//                             </div>
//                         </Link>
//                     ))}
//                 </div>
//             {/* </div> */}
//         </div>
//     )
// }

// export default FullMovie