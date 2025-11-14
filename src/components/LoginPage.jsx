import React, { useState } from "react";
import Dashboard from "./Dashboard"; // Dashboard sahifani import qilamiz

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Biz belgilagan admin ma'lumotlari
  const adminData = {
    username: "admin",
    email: "admin@example.com",
    password: "123456",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.username === adminData.username &&
      formData.email === adminData.email &&
      formData.password === adminData.password
    ) {
      setIsAuthenticated(true);
    } else {
      alert("❌ Login ma'lumotlari noto‘g‘ri!");
    }
  };

  if (isAuthenticated) {
    return <Dashboard />; // Agar login to‘g‘ri bo‘lsa Dashboard sahifaga o‘tkazamiz
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f0f0f] text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1f1f1f] p-8 rounded-lg shadow-lg w-[350px] space-y-5"
      >
        <h2 className="text-2xl font-bold text-center">Admin Panel Login</h2>

        <div>
          <label className="block mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-[#2a2a2a] text-white focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-[#2a2a2a] text-white focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-3 py-2 rounded bg-[#2a2a2a] text-white focus:outline-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 py-2 rounded font-semibold transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
