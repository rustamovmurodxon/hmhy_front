import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCurrentUser } from "../../utils/Auth";
import api from "../../lib/api";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

interface Lesson {
  id: string;
  startTime: string;
  endTime: string;
  studentId: string;
  studentName: string;
  price: number;
  status: string;
  paymentStatus: string;
}

const TeacherMyLessons: React.FC = () => {
  const user = getCurrentUser();
  const teacherId = user?.id;

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const [createStartTime, setCreateStartTime] = useState("");
  const [createStudentId, setCreateStudentId] = useState("");
  const [createPrice, setCreatePrice] = useState("");

  const [editStartTime, setEditStartTime] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const saveLessonsCount = (count: number) => {
    localStorage.setItem("teacher_lessons_count", String(count));
    window.dispatchEvent(new Event("teacher_lessons_count_updated"));
  };

  const fetchData = async () => {
    if (!teacherId) return;

    try {
      setLoading(true);

      const lessonsRes = await api.get(`/lesson/teacher/${teacherId}`);
      const lessonsData = lessonsRes.data.data || [];
      setLessons(lessonsData);

      saveLessonsCount(lessonsData.length);

      const studentsRes = await api.get("/student");
      setStudents(studentsRes.data.data.items || studentsRes.data.data || []);
    } catch (err) {
      toast.error("Ma'lumot yuklanmadi");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [teacherId]);

  const handleCreateLesson = async () => {
    if (!createStartTime || !createStudentId || !createPrice) {
      toast.error("Barcha maydonlarni to'ldiring!");
      return;
    }

    const start = new Date(createStartTime);
    const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 soat

    try {
      const res = await api.post("/lesson", {
        name: `Dars - ${start.toLocaleString("uz-UZ")}`,
        teacherId,
        studentId: createStudentId,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        price: Number(createPrice),
      });

      const newLessons = [...lessons, res.data.data];
      setLessons(newLessons);

      saveLessonsCount(newLessons.length);

      toast.success("Yangi dars qo'shildi!");
      setIsCreateOpen(false);
      setCreateStartTime("");
      setCreateStudentId("");
      setCreatePrice("");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Xato");
    }
  };

  const openEdit = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setEditStartTime(lesson.startTime.slice(0, 16));
    setEditPrice(lesson.price.toString());
    setIsEditOpen(true);
  };

  const handleEditLesson = async () => {
    if (!selectedLesson) return;

    const start = new Date(editStartTime);
    const end = new Date(start.getTime() + 60 * 60 * 1000);

    try {
      const res = await api.put(`/lesson/${selectedLesson.id}`, {
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        price: Number(editPrice),
      });

      setLessons(
        lessons.map((l) =>
          l.id === selectedLesson.id ? { ...l, ...res.data.data } : l
        )
      );
      saveLessonsCount(lessons.length);

      toast.success("Dars yangilandi!");
      setIsEditOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Yangilashda xato");
    }
  };

  const openDelete = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsDeleteOpen(true);
  };

  const handleCancelLesson = async () => {
    if (!selectedLesson) return;

    try {
      await api.post(`/lesson/${selectedLesson.id}/cancel`, {
        reason: "O'qituvchi tomonidan bekor qilindi",
      });

      toast.success("Dars bekor qilindi!");
      await fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Bekor qilishda xato");
    }

    setIsDeleteOpen(false);
    setSelectedLesson(null);
  };

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Mening darslarim</h1>
          <p className="text-gray-600">
            Darslarni boshqarish va yangi dars qo'shish
          </p>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg flex items-center gap-2"
        >
          <span className="text-xl">+</span> Yangi dars qo'shish
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-semibold mb-4">
          Darslar ({lessons.length})
        </h3>

        {loading ? (
          <div className="text-center py-12">Yuklanmoqda...</div>
        ) : lessons.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-6xl mb-4">📅</div>
            <div className="text-lg">Hozircha dars yo'q</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b text-gray-600">
                <tr>
                  <th className="py-3">Sana va vaqt</th>
                  <th className="py-3">O'quvchi</th>
                  <th className="py-3">Holati</th>
                  <th className="py-3">Narx</th>
                  <th className="py-3">To'lov</th>
                  <th className="py-3">Harakatlar</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((lesson) => (
                  <tr key={lesson.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      {new Date(lesson.startTime).toLocaleString("uz-UZ")}
                    </td>
                    <td className="py-4">{lesson.studentName}</td>
                    <td className="py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          lesson.status === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : lesson.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {lesson.status || "Rejalashtirilgan"}
                      </span>
                    </td>
                    <td className="py-4">{lesson.price} so'm</td>
                    <td className="py-4">
                      {lesson.paymentStatus || "Kutilmoqda"}
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => openEdit(lesson)}
                        className="text-blue-600 hover:underline mr-3"
                      >
                        Tahrirlash
                      </button>
                      <button
                        onClick={() => openDelete(lesson)}
                        className="text-red-600 hover:underline"
                      >
                        Bekor qilish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isCreateOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Yangi Dars Qo'shish</h2>
            <div className="space-y-4">
              <input
                type="datetime-local"
                value={createStartTime}
                onChange={(e) => setCreateStartTime(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              />
              <select
                value={createStudentId}
                onChange={(e) => setCreateStudentId(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              >
                <option value="">O'quvchi tanlang</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.firstName} {s.lastName} ({s.phoneNumber})
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={createPrice}
                onChange={(e) => setCreatePrice(e.target.value)}
                placeholder="Narx (so'm)"
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setIsCreateOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleCreateLesson}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              >
                Qo'shish
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditOpen && selectedLesson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Darsni Tahrirlash</h2>
            <div className="space-y-4">
              <input
                type="datetime-local"
                value={editStartTime}
                onChange={(e) => setEditStartTime(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                placeholder="Narx"
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setIsEditOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleEditLesson}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteOpen && selectedLesson && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl text-center">
            <h2 className="text-2xl font-bold mb-4 text-red-600">
              Darsni bekor qilish
            </h2>
            <p className="text-gray-600 mb-8">
              {new Date(selectedLesson.startTime).toLocaleString("uz-UZ")} dagi
              darsni bekor qilmoqchimisiz?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="px-8 py-3 border rounded-lg hover:bg-gray-100"
              >
                Yo'q
              </button>
              <button
                onClick={handleCancelLesson}
                className="px-8 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Ha, bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherMyLessons;
