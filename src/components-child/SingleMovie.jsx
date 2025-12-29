import Componetsshared from "./components-child-child/componetsshared"
const SingleMovie = () => {
    return (
        <>

            <Componetsshared
                routePrefix="/full-movie"
                pageTitle="Phim Lẻ"
                sectionTitle="Phim Lẻ HOT"
                sidebarTitle="Phim Chiếu Rạp Đề Xuất" />
        </>



    )
}
export default SingleMovie