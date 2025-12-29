import React from "react";

export const Intro = () => {
    return (
        <div className="bg-[#1B1B1B] text-white px-4 md:px-10 py-10 max-w-4xl mx-auto space-y-10 leading-relaxed mt-[100px] md:mt-[160px]">
          
            <h1 className="text-3xl md:text-4xl font-bold text-[#C98565] text-center">
                Giới Thiệu
            </h1>

            <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-[#C98565]">
                    Giới Thiệu về Blog_Film - Không gian xem phim miễn phí dành cho bạn
                </h2>
                <p>
                    Blog_Film không chỉ đơn giản là một web xem phim, mà còn đem đến cho bạn 
                    các trải nghiệm đa dạng với nhiều thể loại và quốc gia khác nhau.
                </p>
            </div>

            <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-[#C98565]">Chúng tôi là ai</h2>

                <p>
                    Chúng tôi ra đời với mục tiêu mang đến trải nghiệm tốt nhất cho người dùng.
                    <br />
                    Website hoàn toàn miễn phí và có mua bản quyền, không dùng phim lậu.
                </p>

                <ul className="list-disc pl-6 space-y-1">
                    <li>Phục vụ hơn <strong>3 triệu khán giả</strong> mỗi tháng trên mọi thiết bị.</li>
                    <li>Mua bản quyền hơn 10 bộ phim từ nhiều quốc gia.</li>
                    <li>Điểm đánh giá trung bình 4.5/5 – 5/5 với gần 100.000 lượt vote.</li>
                </ul>
            </div>

            <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-[#C98565]">Câu chuyện phía sau</h2>
                <p>
                    Câu chuyện đằng sau khi xây dựng trang web này… ,

                    không biết nx không có nhớ nx
                    
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[#C98565]">Tầm nhìn và cam kết</h2>
                <p>
                    Chúng tôi không chỉ muốn trở thành trang web phim lớn nhất,
                    mà còn muốn vươn xa hơn trong lĩnh vực giải trí.
                </p>

                <h3 className="text-xl font-semibold text-[#C98565]">Chúng tôi cam kết</h3>

                <div className="space-y-1">
                    <p>✔ Đây không phải web xem phim lậu.</p>
                    <p>✔ Bảo vệ quyền riêng tư của người dùng.</p>
                    <p>✔ Không ngừng nâng cấp chất lượng & công nghệ.</p>
                </div>
            </div>

            <div className="space-y-3">
                <h1 className="text-2xl md:text-3xl font-bold text-[#C98565]">
                    Kết nối - Trải nghiệm
                </h1>
                <p>
                    <strong>
                        <a href="#" className="text-[#C98565]">Blog_Film</a>
                    </strong>{" "}
                    không chỉ là nơi xem phim, mà còn là không gian giải trí sau những giờ làm mệt mỏi.
                </p>
            </div>
        </div>
    );  
};

export default Intro;
