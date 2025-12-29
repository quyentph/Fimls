import React from 'react';

const Legal = () => {
  return (
    <div className="bg-[#1B1B1B] text-white px-4 md:px-10 py-10 max-w-4xl mx-auto space-y-8 mt-[100px] md:mt-[160px]">


      <h1 className="text-3xl md:text-4xl font-bold text-[#C98565]">
        Chính sách & Điều khoản
      </h1>


      <div>
        <h2 className="text-2xl font-semibold text-[#C98565]">Giới thiệu</h2>
        <p>
          Trang web <strong>Blog_Film</strong> cam kết cung cấp nội dung phim hợp pháp và miễn phí, 
          đồng thời tôn trọng quyền riêng tư của người dùng. Mọi hành vi sử dụng trái phép đều bị cấm.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-[#C98565]">Điều khoản sử dụng</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Người dùng cam kết không chia sẻ nội dung vi phạm bản quyền.</li>
          <li>Không sử dụng trang web cho mục đích thương mại trái phép.</li>
          <li>Tuân thủ các quy định pháp luật về internet và bản quyền.</li>
        </ul>
      </div>


      <div>
        <h2 className="text-2xl font-semibold text-[#C98565]">Chính sách quyền riêng tư</h2>
        <p>
          Chúng tôi cam kết bảo vệ dữ liệu cá nhân của người dùng. Thông tin thu thập chỉ phục vụ 
          mục đích cải thiện trải nghiệm trên website và không chia sẻ cho bên thứ ba trái phép.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-[#C98565]">Liên hệ</h2>
        <p>
          Nếu có thắc mắc về pháp lý hoặc điều khoản, vui lòng liên hệ với chúng tôi qua trang Liên hệ.
        </p>
      </div>

    </div>
  );
};

export default Legal;
