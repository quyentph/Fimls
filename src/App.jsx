import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FooterFilm from "./components/movie-child/FooterFilm";


import Header from "./components/Header";
import Movie from "./components/Movie";
import PattyFilm from "./components/PattyFilm";
import ChineFilm from "./components/ChineFilm";


import Main_Movie_Child from "./main-movie-child/Main_Movie_Child";
import FullMovie from "./components-child/FullMovie";
import CarToonFiml from "./components-child/CarToonFiml";


import SearchFilm from "./search_filml";

import ScrollToTop from "./components/ScrollToTop";


import NgonTinh from "./nation_and_category/category/NgonTinh";
import DamMy from "./nation_and_category/category/DamMy";
import HanhDong from "./nation_and_category/category/HanhDong";
import ChinhKich from "./nation_and_category/category/ChinhKich";
import HaiHuoc from "./nation_and_category/category/HaiHuoc";
import GiaDinh from "./nation_and_category/category/GiaDinh";
import Khvt from "./nation_and_category/category/Khvt";


import VietNam from "./nation_and_category/nation/VietNam";
import Chine from "./nation_and_category/nation/Chine";
import Korea from "./nation_and_category/nation/Korea";
import ThaiLand from "./nation_and_category/nation/ThaiLand";
import Eu_European from "./nation_and_category/nation/EU_Emerican";


import SingleMovie from "./components-child/SingleMovie";
import PattyFilmchild from "./components-child/PattyFimlchild";


import MainMovie from "./main-movie/MainMovie";
import Main_Movie_Child_2 from "./main-movie-child/Main_Movie_Child_2";

import Infor from "./pages/info";
import Intro from "./pages/intro";
import Legal from "./pages/lagel";
import Private_Policy from "./pages/privacy-policy";
import Question from "./pages/question";


function HomePage() {
  return (

    <div className="pt-[150px]">
      <Movie />
      <PattyFilm />
      <ChineFilm />
    </div>
  );
}

function App() {
  return (
    <Router>
    
      <ScrollToTop />
      <div className="fixed top-0 left-0 w-full z-50">
        <Header />
      </div>

      <Routes>
       
        <Route path="/" element={<HomePage />} />

    
        <Route path="/search" element={<SearchFilm />} />


        <Route path="/full-movie" element={<FullMovie />} />
        <Route path="/full-movie/movie/:id" element={<MainMovie />} />
        <Route path="/full-movie/movie/:id/watch" element={<Main_Movie_Child />} />


        <Route path="/single-movie" element={<SingleMovie />} />
        <Route path="/single-movie/movie/:id" element={<MainMovie />} />
        <Route path="/single-movie/movie/:id/watch" element={<Main_Movie_Child_2 />} />

        <Route path="/patty-film" element={<SingleMovie />} />
        <Route path="/patty-film/movie/:id" element={<MainMovie />} />
        <Route path="/patty-film/movie/:id/watch" element={<Main_Movie_Child />} />



        <Route path="/movie/:id" element={<MainMovie />} />
        <Route path="/movie/:id/watch" element={<Main_Movie_Child />} />

        <Route path="/ngon-tinh" element={<NgonTinh />} />
        <Route path="/ngon-tinh/movie/:id" element={<MainMovie />} />
        <Route path="/ngon-tinh/movie/:id/watch" element={<Main_Movie_Child_2 />} />

        <Route path="/hai_huoc" element={<HaiHuoc />} />
        <Route path="/hai_huoc/movie/:id" element={<MainMovie />} />
        <Route path="/hai_huoc/movie/:id/watch" element={<Main_Movie_Child_2 />} />

        <Route path="/gia_dinh" element={<GiaDinh />} />
        <Route path="/gia_dinh/movie/:id" element={<MainMovie />} />
        <Route path="/gia_dinh/movie/:id/watch" element={<Main_Movie_Child_2 />} />

        <Route path="/khoa_hoc_vien_tuong" element={<Khvt />} />
        <Route path="/khoa_hoc_vien_tuong/movie/:id" element={<MainMovie />} />
        <Route path="/khoa_hoc_vien_tuong/movie/:id/watch" element={<Main_Movie_Child_2 />} />

        <Route path="/dam_my" element={<DamMy />} />
        <Route path="/dam_my/movie/:id" element={<MainMovie />} />
        <Route path="/dam_my/movie/:id/watch" element={<Main_Movie_Child />} />

        <Route path="/hanh_dong" element={<HanhDong />} />
        <Route path="/hanh_dong/movie/:id" element={<MainMovie />} />
        <Route path="/hanh_dong/movie/:id/watch" element={<Main_Movie_Child />} />

        <Route path="/chinh_kich" element={<ChinhKich />} />
        <Route path="/chinh_kich/movie/:id" element={<MainMovie />} />
        <Route path="/chinh_kich/movie/:id/watch" element={<Main_Movie_Child />} />

        <Route path="/car-toon-film" element={<CarToonFiml />} />
        <Route path="/car-toon-film/movie/:id" element={<MainMovie />} />
        <Route path="/car-toon-film/movie/:id/watch" element={<Main_Movie_Child />} />


        <Route path="/viet_nam" element={<VietNam />} />
        <Route path="/trung_quoc" element={<Chine />} />
        <Route path="/han_quoc" element={<Korea />} />
        <Route path="/thai_lan" element={<ThaiLand />} />
        <Route path="/au_my" element={<Eu_European />} />

        <Route path="/gioi-thieu" element={<Intro />} />
        <Route path="/dieu-khoan-su-dung" element={<Legal />} />
        <Route path="/chinh-sach-bao-mat" element={<Private_Policy />} />
        <Route path="/lien-he" element={<Infor />} />
        <Route path="/cau-hoi-thuong-gap" element={<Question />} />



        <Route path="/single-movie" element={<SingleMovie />} />
        <Route path="/patty-film" element={<PattyFilmchild />} />
        <Route path="/home-movie" element={<HomePage />} />
      </Routes>
      <FooterFilm />
    </Router>
  );
}

export default App;


