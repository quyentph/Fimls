import React from 'react';

const Question = () => {
  return (
    <div className="bg-[#1B1B1B] text-white p-6 rounded-md max-w-3xl mx-auto my-6 ">
      <h1 className="text-[#C98565] text-2xl font-bold mb-4">Câu Hỏi Thường Gặp (FAQ)</h1>
      
      <div className="mb-4">
        <h2 className="font-semibold text-lg">1. Blog_Film có miễn phí không?</h2>
        <p>Có, tất cả các nội dung trên Blog_Film đều miễn phí cho người dùng.</p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-lg">2. Tôi có cần đăng ký để xem phim không?</h2>
        <p>Hiện tại không cần đăng ký, bạn có thể xem trực tiếp mà không tạo tài khoản.</p>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold text-lg">3. Blog_Film có bản quyền không?</h2>
        <p>Tất cả phim trên website đều có bản quyền, không sử dụng nội dung lậu.</p>
      </div>

      <div>
        <h2 className="font-semibold text-lg">4. Làm sao để liên hệ?</h2>
        <p>Bạn có thể liên hệ qua email hoặc mạng xã hội mà website cung cấp.</p>
      </div>
    </div>
  );
}

export default Question;
