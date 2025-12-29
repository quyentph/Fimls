import Componetsshared from "./components-child-child/componetsshared"
const PattyFilmchild = () => {
    return (
        <Componetsshared
            routePrefix="/full-movie"
            pageTitle="Phim Chiếu Rạp"
            sectionTitle="Phim Chiếu Rạp HOT"
            sidebarTitle="Phim Lẻ Đề Xuất"
        />
    )
}
export default PattyFilmchild