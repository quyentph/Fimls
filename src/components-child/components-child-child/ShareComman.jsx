import React from 'react'

const ShareComman = () => {
  return (
   <div className="m-2 md:m-4 p-2 md:p-4 bg-[#1C1C1C] rounded-md">
                    <h1 className="text-lg md:text-xl text-white mb-2 font-bold">Để Lại Bình Luận</h1>

                    <textarea
                        placeholder="Viết Bình Luận"
                        className="w-full p-2 mb-3 rounded-md bg-[#2F2F2F] text-white resize-none focus:outline-none focus:ring-2 focus:ring-[#C98565] text-sm md:text-base"
                        rows={4}
                    ></textarea>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                            type="text"
                            placeholder="Nhập tên hiển thị"
                            className="flex-1 p-2 rounded-md bg-[#2F2F2F] text-white focus:outline-none focus:ring-2 focus:ring-[#C98565] text-sm md:text-base"
                        />
                        <button className="px-3 md:px-4 py-2 bg-[#C98565] text-white font-bold rounded-md hover:bg-[#C95856] transition text-sm md:text-base whitespace-nowrap">
                            Bình Luận
                        </button>
                    </div>
                </div>
  )
}

export default ShareComman