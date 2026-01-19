import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import LessonsSkeleton from "../../ui/loading/LessonsSkeleton";

interface Teacher {
  id: string;
  fullName: string;
  specification: string | null;
  level: string | null;
  hourPrice: number;
  rating: number;
  experience: string;
}

const Lessons: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/teacher");
      const items = res.data.data.items || [];
      const withExtras = items.map((t: any) => ({
        ...t,
        rating: 0.0,
        experience: "1 Year experience",
      }));
      setTeachers(withExtras);
      setFilteredTeachers(withExtras);
    } catch (err) {
      console.error("Teachers yuklanmadi");
      setTeachers([]);
      setFilteredTeachers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  useEffect(() => {
    let filtered = teachers;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((t) => t.fullName.toLowerCase().includes(q));
    }

    if (levelFilter !== "all") {
      filtered = filtered.filter((t) => t.level === levelFilter);
    }

    setFilteredTeachers(filtered);
  }, [searchQuery, levelFilter, teachers]);

  const uniqueLevels = Array.from(
    new Set(
      teachers
        .map((t) => t.level)
        .filter((level): level is string => level !== null)
    )
  );

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          📚 Lessons Management
        </h1>
        <p className="text-gray-600">View and manage all teacher lessons</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">🔽 Filters</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by teacher name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="all">All Levels</option>
            {uniqueLevels.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        // <div className="text-center py-12">
        //   <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-purple-500"></div>
        // </div>
        <LessonsSkeleton />
      ) : filteredTeachers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-500 text-lg">
            Hech qanday o'qituvchi topilmadi
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {teacher.fullName[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    {teacher.fullName}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <span>🏆 {teacher.level || "—"}</span>
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-gray-600">
                <div className="flex justify-between">
                  <span className="text-yellow-500">⭐ {teacher.rating}</span>
                  <span>{teacher.hourPrice} so'm/h</span>
                </div>
                <div>{teacher.experience}</div>
              </div>

              <Link
                to={`/lessons/${teacher.id}`}
                className="mt-6 block w-full text-center bg-gray-100 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-200 transition"
              >
                View Lessons →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Lessons;
