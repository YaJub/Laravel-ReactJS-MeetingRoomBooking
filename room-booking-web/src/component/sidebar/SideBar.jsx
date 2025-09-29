import React, { useState } from 'react'
import Home from '../other/Home';
import User from '../other/User';
import Room from '../other/Room';
import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`flex ${isOpen ? "w-64" : "w-20"} bg-gray-900 text-white min-h-screen transition-all duration-300`}>
      {/* Sidebar */}
      <div className="flex flex-col p-4 w-full">
        {/* Logo */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xl font-bold">{isOpen ? "CodeComplete" : "C"}</span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded hover:bg-gray-700"
          >
            {isOpen ? <FaAngleDoubleLeft /> : <FaAngleDoubleRight />}
          </button>
        </div>

        {/* Menu items */}
        <nav className="flex flex-col gap-2">
          <a
            href="/"
            className="flex items-center gap-3 p-2 rounded hover:bg-gray-700 no-underline text-white"
          >
            <Home size={20} />
            {isOpen && <span>Home</span>}
          </a>
          <a
            href="/admin/users"
            className="flex items-center gap-3 p-2 rounded hover:bg-gray-700 no-underline text-white"
          >
            <User size={20} />
            {isOpen && <span>Users</span>}
          </a>
          <a
            href="/admin/rooms"
            className="flex items-center gap-3 p-2 rounded hover:bg-gray-700 no-underline text-white"
          >
            <Room size={20} />
            {isOpen && <span>Rooms</span>}
          </a>

        </nav>
      </div>
    </div>
  );
}
