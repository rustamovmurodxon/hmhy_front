import React from "react";
import { useNavigate } from "react-router-dom";

const TELEGRAM_BOT_LINK = "https://t.me/HMHY_Student_bot";


const StudentLogin: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4 relative">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-10 text-center">
          <button
            onClick={() => navigate("/")}
            className="top-6 left-6 text-gray-700 hover:text-black font-medium flex items-center gap-2"
          >
            ← Orqaga
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Student Login</h1>
          <p className="text-gray-600 mt-3">
            Talabalar Telegram bot orqali tizimga kiradi 🙂
          </p>

          <a
            href={TELEGRAM_BOT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full inline-block bg-blue-500 text-white font-semibold py-4 rounded-xl hover:bg-blue-600 transition shadow-lg"
          >
            🤖 Telegram botga o‘tish
          </a>

          <p className="text-center text-xs text-gray-500 mt-8">
            © 2026 HMHY. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
