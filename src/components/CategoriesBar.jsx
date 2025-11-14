import React, { useState } from "react";

const categories = [
  "Все",
  "Музыка",
  "Джемы",
  "Подкасты",
  "Сейчас в эфире",
  "Видеоигры",
  "Природа",
  "Недавно опубликованные",
  "Просмотрено",
  "Новое для вас",
];

const CategoryBar = ({ sidebarOpen }) => {
  const [activeCategory, setActiveCategory] = useState("Все");

  return (
    <div
      className={`overflow-x-auto whitespace-nowrap py-3 px-4 bg-[#0f0f0f] transition-all duration-300 ${
        sidebarOpen ? "ml-64" : "ml-0"
      }`}
    >
      <div className="flex gap-3">
        {categories.map((cat, index) => (
          <button
            key={index}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm shrink-0 transition ${
              activeCategory === cat
                ? "bg-white text-black"
                : "bg-[#272727] text-white hover:bg-[#3d3d3d]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
