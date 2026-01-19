import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { getCurrentUser } from "../../utils/Auth";

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    teachers: { total: 0, active: 0 },
    students: { total: 0, active: 0, blocked: 0 },
    lessons: { total: 0 },
    revenue: { total: 0, pending: 0 },
    teacherRating: 0,
  });
  const [loading, setLoading] = useState(true);
  const user = getCurrentUser();
  const fetchStats = async () => {
    try {
      setLoading(true);

      const teachersRes = await api.get("/teacher");
      const teachers = teachersRes.data.data.items || [];
      const activeTeachers = teachers.filter((t: any) => t.isActive).length;

      const studentsRes = await api.get("/student");
      const students = studentsRes.data.data.items || [];
      const blockedStudents = students.filter((s: any) => s.isBlocked).length;

      const lessonsRes = await api.get("/lesson");
      const lessonsCount =
        lessonsRes.data.data.total || lessonsRes.data.data.items?.length || 0;

      const totalRevenue = 0;
      const pendingRevenue = 0;

      const avgRating = 4.5;

      setStats({
        teachers: { total: teachers.length, active: activeTeachers },
        students: {
          total: students.length,
          active: students.length - blockedStudents,
          blocked: blockedStudents,
        },
        lessons: { total: lessonsCount },
        revenue: { total: totalRevenue, pending: pendingRevenue },
        teacherRating: avgRating,
      });
    } catch (err) {
      console.error("Statistika yuklanmadi:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const quickActions = [
    { emoji: "👨‍🏫", title: "Ustozlar", link: "/teachers", color: "blue" },
    { emoji: "👥", title: "Talabalar", link: "/students", color: "green" },
    { emoji: "📚", title: "Darslar", link: "/lessons", color: "purple" },
    { emoji: "💰", title: "To'lovlar", link: "/payments", color: "yellow" },
  ];

  const colorClasses = {
    blue: "bg-blue-50 hover:bg-blue-100",
    green: "bg-green-50 hover:bg-green-100",
    purple: "bg-purple-50 hover:bg-purple-100",
    yellow: "bg-yellow-50 hover:bg-yellow-100",
  };

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl p-8 mb-8">
        <h3 className="text-3xl font-bold mb-2">
          Xush kelibsiz, {user?.role === "superadmin" ? "superadmin" : "admin"}!
          👋
        </h3>
        <p className="text-lg opacity-90">Bugungi platformangiz statistikasi</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">👨‍🏫</div>
          <h4 className="text-gray-600 text-lg">Ustozlar</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">
            {loading ? "-" : stats.teachers.total}
          </p>
          <p className="text-sm text-gray-500">
            {loading ? "-" : `${stats.teachers.active} faol`}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">👥</div>
          <h4 className="text-gray-600 text-lg">Talabalar</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">
            {loading ? "-" : stats.students.total}
          </p>
          <p className="text-sm text-gray-500">
            {loading ? "-" : `${stats.students.active} faol`}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">📚</div>
          <h4 className="text-gray-600 text-lg">Darslar</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">
            {loading ? "-" : stats.lessons.total}
          </p>
          <p className="text-sm text-gray-500">Jami darslar</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <div className="text-5xl mb-4">💰</div>
          <h4 className="text-gray-600 text-lg">Daromad</h4>
          <p className="text-5xl font-bold text-gray-800 mt-4">
            {loading ? "-" : stats.revenue.total.toLocaleString() + " so'm"}
          </p>
          <p className="text-sm text-gray-500">Jami daromad</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-xl text-gray-700 mb-6 flex items-center">
            <span className="text-3xl mr-3">👥</span> Talabalar
          </h4>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Faol</span>
            <span className="bg-green-100 text-green-700 px-6 py-2 rounded-full font-bold text-xl">
              {loading ? "-" : stats.students.active}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-red-600">Bloklangan</span>
            <span className="bg-red-100 text-red-700 px-6 py-2 rounded-full font-bold text-xl">
              {loading ? "-" : stats.students.blocked}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-xl text-gray-700 mb-6 flex items-center">
            <span className="text-3xl mr-3">👨‍🏫</span> Ustozlar
          </h4>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Jami</span>
            <span className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full font-bold text-xl">
              {loading ? "-" : stats.teachers.total}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">O'rtacha reyting</span>
            <span className="text-yellow-500 text-2xl">
              ⭐ {stats.teacherRating}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h4 className="text-xl text-gray-700 mb-6 flex items-center">
            <span className="text-3xl mr-3">💰</span> To'lovlar
          </h4>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Jami</span>
            <span className="bg-yellow-100 text-yellow-700 px-6 py-2 rounded-full font-bold text-xl">
              {loading ? "-" : stats.revenue.total.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-red-600">Kutilmoqda</span>
            <span className="bg-red-100 text-red-700 px-6 py-2 rounded-full font-bold text-xl">
              {loading ? "-" : stats.revenue.pending.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-8">
          Tezkor harakatlar
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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

export default Dashboard;
