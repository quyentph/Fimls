import React from 'react';

const Infor = () => {
  return (
    <div className="bg-[#1B1B1B] text-white px-4 md:px-10 py-10 max-w-4xl mx-auto space-y-8 mt-[100px] md:mt-[160px]">
      
      {/* Tiêu đề chính */}
      <h1 className="text-3xl md:text-4xl font-bold text-[#C98565]">
        Liên hệ - Chúng tôi luôn sẵn sàng lắng nghe phản hồi từ bạn
      </h1>

      <h2 className="text-2xl font-semibold text-[#C98565]">
        Đây không phải chỉ là nơi xem phim mà còn là nơi giúp bạn giải trí sau những giờ
        làm việc và học tập mệt mỏi
      </h2>

      <h2 className="text-2xl font-semibold text-[#C98565]">
        Khi nào bạn cần liên hệ
      </h2>

      <p>
        Dưới đây là những tình huống bạn có thể liện hệ với chúng tôi:
      </p>

      <ul className="list-disc pl-6 space-y-1">
        <li>Bất cứ khi nào</li>
        <li>Khi không vào được trang web của chúng tôi</li>
      </ul>

    </div>
  );
};

export default Infor;
