import React from "react";
import { useNavigate } from "react-router-dom";

const RoleSelect: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-900">HMHY</h1>
          <p className="text-gray-600 mt-2 text-lg">Tizimga kirish</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Rolni tanlang
          </h2>

          <div className="space-y-4">
            <button
              onClick={() => navigate("/auth/admin/login")}
              className="w-full bg-gray-900 text-white font-semibold py-4 rounded-xl hover:bg-black transition shadow-lg"
            >
              Admin
            </button>

            <button
              onClick={() => navigate("/auth/teacher/login")}
              className="w-full bg-teal-500 text-white font-semibold py-4 rounded-xl hover:bg-teal-600 transition shadow-lg"
            >
              Teacher
            </button>

            <button
              onClick={() => navigate("/auth/student/login")}
              className="w-full bg-indigo-500 text-white font-semibold py-4 rounded-xl hover:bg-indigo-600 transition shadow-lg"
            >
              Student
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 mt-8">
            © 2026 HMHY. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
