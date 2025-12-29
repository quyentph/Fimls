import React from 'react';

const Private_Policy = () => {
  return (
    <div className="bg-[#1B1B1B] text-white p-6 min-h-screen mt-[100px] md:mt-[160px]">
      <h1 className="text-[#C98565] text-3xl font-bold mb-6">Chính Sách Bảo Mật</h1>

      <div className="mb-4">
        <h2 className="text-[#C98565] text-xl font-semibold mb-2">1. Thu thập thông tin</h2>
        <p>
          Chúng tôi thu thập thông tin cá nhân như email, tên người dùng khi bạn đăng ký hoặc để lại phản hồi. Mục đích là cải thiện trải nghiệm người dùng và cung cấp dịch vụ tốt hơn.
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-[#C98565] text-xl font-semibold mb-2">2. Sử dụng thông tin</h2>
        <p>
          Thông tin của bạn chỉ được sử dụng cho mục đích quản lý tài khoản, gửi thông báo quan trọng và cải thiện chất lượng website. Chúng tôi không bán hoặc chia sẻ thông tin của bạn cho bên thứ ba.
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-[#C98565] text-xl font-semibold mb-2">3. Bảo mật thông tin</h2>
        <p>
          Chúng tôi áp dụng các biện pháp bảo mật để bảo vệ thông tin cá nhân khỏi truy cập trái phép hoặc rò rỉ dữ liệu.
        </p>
      </div>

      <div className="mb-4">
        <h2 className="text-[#C98565] text-xl font-semibold mb-2">4. Quyền của người dùng</h2>
        <p>
          Bạn có quyền yêu cầu xóa hoặc chỉnh sửa thông tin cá nhân của mình bất cứ lúc nào. Mọi yêu cầu vui lòng liên hệ với chúng tôi qua email hoặc trang liên hệ.
        </p>
      </div>

      <div>
        <h2 className="text-[#C98565] text-xl font-semibold mb-2">5. Thay đổi chính sách</h2>
        <p>
          Chúng tôi có thể cập nhật chính sách bảo mật định kỳ. Khi có thay đổi quan trọng, chúng tôi sẽ thông báo trên website.
        </p>
      </div>
    </div>
  );
}

export default Private_Policy;
