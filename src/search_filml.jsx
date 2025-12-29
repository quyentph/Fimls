import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import movies from './data/DataNewFilm';

const SearchFilm = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query.trim()) {
      // Tìm kiếm phim theo tên (không phân biệt hoa thường)
      const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-[#0B0E13] pt-[150px] px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Kết quả tìm kiếm cho: <span className="text-[#DB976E]">"{query}"</span>
          </h1>
          <p className="text-gray-400">
            Tìm thấy {results.length} kết quả
          </p>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {results.map((movie, index) => (
              <Link to={`/movie-detail/${index + 1}`} key={index}>
                <div className="bg-[#0E141B] rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:border border-[#DB976E] transition-transform duration-300 cursor-pointer">
                  <div className="relative">
                    <img
                      src={movie.image}
                      alt={movie.title}
                      className="w-full h-64 object-cover"
                    />
                    <span className="absolute top-2 left-2 py-1 px-2 bg-black bg-opacity-70 text-white font-bold uppercase text-[12px] rounded-xl">
                      {movie.quality}
                    </span>
                    <span className="absolute bottom-2 left-2 py-1 px-2 bg-black bg-opacity-70 text-white rounded-md text-[12px]">
                      {movie.views} views
                    </span>
                    <span className="absolute bottom-2 right-2 py-1 px-2 bg-[#DB976E] text-white text-[10px] font-bold rounded-sm">
                      {movie.episodes}
                    </span>
                  </div>
                  <div className="p-3 text-center">
                    <h2 className="text-white font-semibold text-md line-clamp-2 hover:text-[#DB976E] transition-colors">
                      {movie.title}
                    </h2>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < movie.ratting ? 'text-yellow-400' : 'text-gray-600'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg
              className="mx-auto h-24 w-24 text-gray-600 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <p className="text-gray-400 text-xl mb-2">
              {query ? 'Không tìm thấy phim nào phù hợp' : 'Nhập từ khóa để tìm kiếm'}
            </p>
            {query && (
              <p className="text-gray-500 text-sm">
                Thử tìm kiếm với từ khóa khác hoặc kiểm tra lại chính tả
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchFilm;