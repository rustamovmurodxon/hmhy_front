import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Dashboard from "../pages/admin/Dashboard";
import Admins from "../pages/admin/Admins";
import Teachers from "../pages/admin/Teachers";
import Students from "../pages/admin/Students";
import Lessons from "../pages/admin/Lessons";
import TeacherLessons from "../components/TeacherLessons";
import Payments from "../pages/admin/Payments";
import Earnings from "../pages/admin/Earnings";
import Profile from "../pages/admin/Profile";
import { getCurrentUser } from "../utils/Auth";

const DashboardLayout: React.FC = () => {
  const user = getCurrentUser();
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            {user?.role === "superadmin" ? "Superadmin" : "Admin"} Panel
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">
              {user?.role === "superadmin" ? "superadmin" : "admin"}
            </span>
            <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm">
              {user?.role === "superadmin" ? "SUPERADMIN" : "ADMIN"}
            </span>
          </div>
        </header>

        <div className="p-8">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admins" element={<Admins />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/students" element={<Students />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/:teacherId" element={<TeacherLessons />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/earnings" element={<Earnings />} />
            <Route path="/profile" element={<Profile />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
