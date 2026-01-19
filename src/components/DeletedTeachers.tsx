import React from "react";
import { Link } from "react-router-dom";

const DeletedTeachers: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Link to="/teachers" className="text-gray-600 hover:text-gray-800">
          ← Orqaga
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            O`chirilgan Ustozlar
          </h1>
          <p className="text-gray-600">
            O`chirilgan ustozlarni ko`rish va boshqarish
          </p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Ism, email yoki telefon bo`yicha qidirish"
        className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="bg-white rounded-xl shadow-sm p-8 text-center">
        <div className="text-6xl mb-4 text-gray-300">⚠️</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          O`chirilgan ustozlar topilmadi
        </h3>
        <p className="text-gray-500">
          Hozircha o`chirilgan ustozlar mavjud emas
        </p>
      </div>
    </div>
  );
};

export default DeletedTeachers;
