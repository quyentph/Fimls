import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"

const Share_Share = () => {
    return (
        <div className="flex flex-wrap items-center m-2 md:m-4 gap-2">
            <p className='text-[#A6A6A6] font-bold border-r-2 border-r-[#515050] pr-2 md:pr-4 text-sm md:text-base'>
                Chia sẻ
            </p>
            <a
                href="https://www.facebook.com/vu.quyen.547476"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-2 md:px-4 py-1 rounded-md bg-[#4861A3] text-white transition text-sm md:text-base"
            >
                <FaFacebook className="mr-1 md:mr-2" />
                <span className="hidden sm:inline">Facebook</span>
                <span className="sm:hidden">FB</span>
            </a>
            <a
                href="https://www.instagram.com/hle.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-2 md:px-4 py-1 rounded-md bg-pink-500 text-white transition text-sm md:text-base"
            >
                <FaInstagram className="mr-1 md:mr-2" />
                <span className="hidden sm:inline">Instagram</span>
                <span className="sm:hidden">IG</span>
            </a>


            <a
                href="https://x.com/xcom/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-2 md:px-4 py-1 rounded-md bg-sky-400 text-white transition text-sm md:text-base"
            >
                <FaTwitter className="mr-1 md:mr-2" />
                <span className="hidden sm:inline">Twitter</span>
                <span className="sm:hidden">TW</span>
            </a>
        </div>
    )
}

export default Share_Share