import React from "react";
import { FaYoutube, FaSearch, FaRegBell } from "react-icons/fa";
import { PiMicrophoneBold } from "react-icons/pi";
import { BsFillGrid3X3GapFill } from "react-icons/bs";
import { FiPlus } from "react-icons/fi";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0f0f0f] text-white py-3 px-4 shadow-md">
      <div className="flex justify-between items-center w-full max-w-[1500px] mx-auto">
        {/* Left: Hamburger + Logo */}
        <div className="flex items-center gap-4 text-[23px]">
          <button
            onClick={toggleSidebar}
            className="text-white hover:text-gray-300 transition"
          >
            <GiHamburgerMenu size={24} />
          </button>
          <FaYoutube className="text-[#e7000b] text-[25px]" />
          <p className="font-sans font-semibold text-[18px]">YouTube</p>
        </div>

        {/* Center: Search & Mic */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-red-500 rounded-3xl overflow-hidden max-w-[500px] w-full">
            <input
              type="text"
              placeholder="Search"
              className="w-full px-4 py-2 bg-transparent text-white focus:outline-none placeholder:text-gray-400"
            />
            <button className="bg-[#303030] w-[60px] h-[38px] flex items-center justify-center hover:bg-[#444] transition">
              <FaSearch className="text-[20px]" />
            </button>
          </div>

          <span className="bg-[#303030] rounded-full w-[38px] h-[38px] flex items-center justify-center hover:bg-[#444] transition">
            <PiMicrophoneBold size={22} />
          </span>
        </div>

        {/* Right: Icons & Profile */}
        <div className="flex items-center gap-5 text-[20px]">
          <button className="flex items-center gap-1 hover:text-gray-300 transition">
            <FiPlus />
            <span className="text-[16px] hidden md:inline">Add</span>
          </button>
          <BsFillGrid3X3GapFill className="cursor-pointer hover:text-gray-300 transition" />
          <FaRegBell className="cursor-pointer hover:text-gray-300 transition" />
          <img
            src="user-image.jpg"
            alt="User"
            className="w-[32px] h-[32px] rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
