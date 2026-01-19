import React from "react";
import { Link, NavLink } from "react-router-dom";
import { isSuperAdmin } from "../utils/Auth";

interface MenuItem {
  path: string;
  label: string;
  icon: string;
}

{
  isSuperAdmin() && (
    <Link to="/admins" className="...">
      <span>👤</span> Admins
    </Link>
  );
}

const Sidebar: React.FC = () => {
  const menuItems: MenuItem[] = [
    { path: "/Dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/admins", label: "Admins", icon: "👤" },
    { path: "/teachers", label: "Teachers", icon: "👨‍🏫" },
    { path: "/students", label: "Students", icon: "👨‍🎓" },
    { path: "/lessons", label: "Lessons", icon: "📚" },
    { path: "/payments", label: "Payments", icon: "💳" },
    { path: "/earnings", label: "Earnings", icon: "📈" },
    { path: "/profile", label: "Profile", icon: "👤" },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-3xl font-bold">HMHY</h1>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `relative flex items-center px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-gray-800 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 rounded-r-lg"></span>
                    )}
                    <span className="mr-4 text-xl">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/auth/admin/login";
          }}
          className="w-full py-3 bg-red-600 rounded-lg hover:bg-red-700"
        >
          Chiqish
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
