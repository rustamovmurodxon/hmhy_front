import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Payments from "../pages/admin/Payments";
import Profile from "../pages/admin/Profile";
import TeacherSidebar from "../pages/teacher/TeacherSidebar";
import TeacherDashboard from "../pages/teacher/TeacherDashboard";
import TeacherMyLessons from "../pages/teacher/TeacherMyLessons";

const TeacherLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <TeacherSidebar />

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Teacher Panel
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Teacher</span>
            <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm">
              TEACHER
            </span>
          </div>
        </header>

        <div className="p-8">
          <Routes>
            <Route path="/dashboard" element={<TeacherDashboard />} />
            <Route path="/lessons" element={<TeacherMyLessons />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/profile" element={<Profile />} />

            <Route
              path="*"
              element={<Navigate to="/teacher/dashboard" replace />}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default TeacherLayout;
