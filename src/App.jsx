import React, { useState } from "react";
import Header from "./components/Header.jsx";
import CategoriesBar from "./components/CategoriesBar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import VideoGrid from "./components/VideoGrid.jsx";
import LoginPage from "./components/LoginPage.jsx";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="bg-[#0f0f0f] min-h-screen text-white">
      <Header toggleSidebar={toggleSidebar} />
      <Sidebar open={sidebarOpen} toggleSidebar={toggleSidebar} />
      <CategoriesBar sidebarOpen={sidebarOpen} />
      <main
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-0"
        }`}
      >
        <VideoGrid />
      </main>
    </div>
  );
};

export default App;
