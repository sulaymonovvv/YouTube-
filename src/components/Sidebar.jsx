import React from "react";
import {
  FaHome,
  FaYoutube,
  FaUserAlt,
  FaClock,
  FaThumbsUp,
} from "react-icons/fa";
import { MdSubscriptions, MdVideoLibrary } from "react-icons/md";

const Sidebar = ({ open, toggleSidebar }) => {
  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#0f0f0f] text-white p-4 transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6 text-xl font-semibold">
          <FaYoutube className="text-[#e7000b]" size={28} />
          <span>YouTube</span>
        </div>

        {/* Navigation */}
        <nav className="space-y-4">
          <SidebarItem icon={<FaHome />} label="Home" />
          <SidebarItem icon={<MdSubscriptions />} label="Subscriptions" />
          <SidebarItem icon={<MdVideoLibrary />} label="Library" />
          <SidebarItem icon={<FaClock />} label="Watch Later" />
          <SidebarItem icon={<FaThumbsUp />} label="Liked Videos" />
          <SidebarItem icon={<FaUserAlt />} label="You" />
        </nav>
      </div>

      {/* Overlay */}
      {open && <div onClick={toggleSidebar}></div>}
    </>
  );
};

const SidebarItem = ({ icon, label }) => (
  <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#1f1f1f] cursor-pointer transition">
    {icon}
    <span className="text-sm">{label}</span>
  </div>
);

export default Sidebar;
