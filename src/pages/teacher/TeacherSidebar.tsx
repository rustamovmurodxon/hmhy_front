import React from "react";
import { NavLink } from "react-router-dom";

const TeacherSidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-3xl font-bold">HMHY</h1>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          <li>
            <NavLink
              to="/teacher/dashboard"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg ${isActive ? "bg-gray-800" : "hover:bg-gray-800"}`
              }
            >
              🏠 Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/teacher/lessons"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg ${isActive ? "bg-gray-800" : "hover:bg-gray-800"}`
              }
            >
              📚 Lessons
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/teacher/payments"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg ${isActive ? "bg-gray-800" : "hover:bg-gray-800"}`
              }
            >
              💳 Payments
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/teacher/profile"
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg ${isActive ? "bg-gray-800" : "hover:bg-gray-800"}`
              }
            >
              👤 Profile
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/auth/teacher/login";
          }}
          className="w-full py-3 bg-red-600 rounded-lg hover:bg-red-700"
        >
          Chiqish
        </button>
      </div>
    </aside>
  );
};

export default TeacherSidebar;
