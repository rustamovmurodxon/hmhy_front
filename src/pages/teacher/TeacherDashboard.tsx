import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../../utils/Auth";

const TeacherDashboard: React.FC = () => {
  const user = getCurrentUser();

  const [lessonsCount, setLessonsCount] = useState<number>(() => {
    return Number(localStorage.getItem("teacher_lessons_count") || 0);
  });

  useEffect(() => {
    const read = () =>
      setLessonsCount(
        Number(localStorage.getItem("teacher_lessons_count") || 0)
      );

    read();

    const onCustom = () => read();
    window.addEventListener("teacher_lessons_count_updated", onCustom);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "teacher_lessons_count") read();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("teacher_lessons_count_updated", onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const quickActions = [
    {
      emoji: "📚",
      title: "Mening darslarim",
      link: "/teacher/lessons",
      color: "purple",
    },
    {
      emoji: "💰",
      title: "To'lovlarim",
      link: "/teacher/payments",
      color: "yellow",
    },
    { emoji: "👤", title: "Profil", link: "/teacher/profile", color: "blue" },
  ];

  const colorClasses = {
    purple: "bg-purple-50 hover:bg-purple-100",
    green: "bg-green-50 hover:bg-green-100",
    yellow: "bg-yellow-50 hover:bg-yellow-100",
    blue: "bg-blue-50 hover:bg-blue-100",
  };

  if (user?.role === "teacher" && user?.isActive === false) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-yellow-600 mb-6">
          Tasdiqlanishini kuting!
        </h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Admin sizning hisobingizni tasdiqlaguncha bu panel faol emas. Tez
          orada tasdiqlanadi, sabr qiling! 🙏
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold mb-2">
          Xush kelibsiz, {user?.fullName || "O'qituvchi"}! 👋
        </h3>
        <p className="text-lg opacity-90">
          Bugungi darslaringiz va statistikangiz
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">📚</div>
          <h4 className="text-gray-600 text-lg">Darslar</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">
            {lessonsCount}
          </p>
          <p className="text-sm text-gray-500">Mening darslarim</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">💰</div>
          <h4 className="text-gray-600 text-lg">Daromad</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">—</p>
          <p className="text-sm text-gray-500">Backend stats yo'q</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">⭐</div>
          <h4 className="text-gray-600 text-lg">Reyting</h4>
          <p className="text-5xl font-bold text-yellow-600 mt-4">—</p>
          <p className="text-sm text-gray-500">Backend stats yo'q</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-8">
          Tezkor harakatlar
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              to={action.link}
              className={`${colorClasses[action.color as keyof typeof colorClasses]} rounded-2xl p-10 text-center transition hover:shadow-lg cursor-pointer`}
            >
              <div className="text-6xl mb-4">{action.emoji}</div>
              <p className="text-xl text-gray-700 font-medium">
                {action.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
