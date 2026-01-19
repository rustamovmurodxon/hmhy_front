import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import { toast } from "react-toastify";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  tgUsername: string | null;
  isBlocked: boolean;
  blockedReason: string | null;
  blockedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "blocked"
  >("all");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [blockReason, setBlockReason] = useState("");

  const [createFirstName, setCreateFirstName] = useState("");
  const [createLastName, setCreateLastName] = useState("");
  const [createPhone, setCreatePhone] = useState("");
  const [createTgUsername, setCreateTgUsername] = useState("");

  const [editFirstName, setEditFirstName] = useState("");
  const [editLastName, setEditLastName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editTgUsername, setEditTgUsername] = useState("");

  const totalStudents = students.length;
  const activeStudents = students.filter((s) => !s.isBlocked).length;
  const blockedStudents = students.filter((s) => s.isBlocked).length;

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/student");

      const items = response.data.data?.items || response.data.data || [];

      setStudents(items);
      setFilteredStudents(items);
    } catch (err: any) {
      setError(err.response?.data?.message || "O'quvchilarni yuklashda xato");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    let filtered = students;

    if (statusFilter === "active")
      filtered = filtered.filter((s) => !s.isBlocked);
    if (statusFilter === "blocked")
      filtered = filtered.filter((s) => s.isBlocked);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
          s.phoneNumber.includes(q) ||
          (s.tgUsername && s.tgUsername.toLowerCase().includes(q))
      );
    }

    setFilteredStudents(filtered);
  }, [statusFilter, searchQuery, students]);

  const handleCreateStudent = async () => {
    if (
      !createFirstName.trim() ||
      !createLastName.trim() ||
      !createPhone.trim()
    ) {
      toast.error("Ism, familiya va telefon raqami majburiy!");
      return;
    }

    try {
      await api.post("/student", {
        firstName: createFirstName.trim(),
        lastName: createLastName.trim(),
        phoneNumber: createPhone.trim(),
        tgUsername: createTgUsername.trim() || null,
      });

      toast.success("Yangi o'quvchi muvaffaqiyatli qo'shildi!");
      fetchStudents();
      setIsCreateOpen(false);

      setCreateFirstName("");
      setCreateLastName("");
      setCreatePhone("");
      setCreateTgUsername("");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Yangi o'quvchi qo'shib bo'lmadi"
      );
    }
  };

  const openEdit = (student: Student) => {
    setSelectedStudent(student);
    setEditFirstName(student.firstName);
    setEditLastName(student.lastName);
    setEditPhone(student.phoneNumber);
    setEditTgUsername(student.tgUsername || "");
    setIsEditOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedStudent) return;

    try {
      await api.put(`/student/${selectedStudent.id}`, {
        firstName: editFirstName.trim(),
        lastName: editLastName.trim(),
        phoneNumber: editPhone.trim(),
        tgUsername: editTgUsername.trim() || null,
      });
      fetchStudents();
      setIsEditOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Yangilashda xato");
    }
  };

  const openBlock = (student: Student) => {
    if (student.isBlocked) return;
    setSelectedStudent(student);
    setBlockReason("");
    setIsBlockOpen(true);
  };

  const handleBlock = async () => {
    if (!selectedStudent || !blockReason.trim()) {
      toast.success("Bloklash sababini kiriting!");
      return;
    }

    try {
      await api.post(`/student/${selectedStudent.id}/block`, {
        reason: blockReason,
      });
      fetchStudents();
      setIsBlockOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Bloklashda xato");
    }
  };

  const handleUnblock = async (student: Student) => {
    try {
      await api.post(`/student/${student.id}/unblock`);
      fetchStudents();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Blokdan chiqarishda xato");
    }
  };

  const handleDelete = () => {
    if (!selectedStudent) return;
    if (!confirm("Haqiqatan ham o'chirmoqchimisiz?")) return;

    setStudents(students.filter((s) => s.id !== selectedStudent.id));
    setFilteredStudents(
      filteredStudents.filter((s) => s.id !== selectedStudent.id)
    );
    setIsDeleteOpen(false);
    setSelectedStudent(null);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("uz-UZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Students</h1>
        <p className="text-gray-600">Manage student accounts and permissions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-4xl font-bold text-gray-800">
            {totalStudents}
          </div>
          <p className="text-gray-600 mt-2">Total Students</p>
          <p className="text-sm text-gray-500">All registered students</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-4xl font-bold text-green-600">
            {activeStudents}
          </div>
          <p className="text-gray-600 mt-2">Active Students</p>
          <p className="text-sm text-gray-500">Can access the platform</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <div className="text-4xl font-bold text-red-600">
            {blockedStudents}
          </div>
          <p className="text-gray-600 mt-2">Blocked Students</p>
          <p className="text-sm text-gray-500">Access restricted</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">
          🔽 Filters & Search
        </h3>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by name, phone, telegram ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="all">All Students</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setIsCreateOpen(true)}
          className="bg-teal-500 hover:bg-teal-600 text-white font-medium px-6 py-3 rounded-lg transition flex items-center gap-2"
        >
          <span className="text-xl">+</span> Add Student
        </button>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Students List ({filteredStudents.length})
          </h3>
          <div className="text-sm text-gray-600">Name ↑ · Date ↓</div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"></div>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <p className="text-gray-500 text-lg">
              Hech qanday o'quvchi topilmadi
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 flex items-center justify-between"
              >
                <div className="flex items-center space-x-6">
                  <div>
                    <div className="font-semibold text-lg flex items-center">
                      {student.firstName} {student.lastName}
                      <span
                        className={`ml-3 px-3 py-1 rounded-full text-xs font-medium ${
                          student.isBlocked
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {student.isBlocked ? "Blocked" : "Active"}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-2 space-x-4">
                      <span>Telegram ID: {student.tgUsername || "—"}</span>
                      <span>Username: {student.tgUsername || "—"}</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-gray-600 text-right">
                  <div>Phone: {student.phoneNumber} 📞</div>
                  <div>Joined: {formatDate(student.createdAt)}</div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setSelectedStudent(student);
                      setIsDetailsOpen(true);
                    }}
                    className="text-gray-600 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => openEdit(student)}
                    className="text-gray-700 border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      student.isBlocked
                        ? handleUnblock(student)
                        : openBlock(student)
                    }
                    className={`px-4 py-2 rounded-lg ${
                      student.isBlocked
                        ? "bg-green-500 text-white hover:bg-green-600"
                        : "border border-orange-300 text-orange-600 hover:bg-orange-50"
                    }`}
                  >
                    {student.isBlocked ? "Unblock" : "Block"}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedStudent(student);
                      setIsDeleteOpen(true);
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isCreateOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Yangi O'quvchi Qo'shish</h2>
            <div className="space-y-4">
              <input
                value={createFirstName}
                onChange={(e) => setCreateFirstName(e.target.value)}
                placeholder="Ism *"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createLastName}
                onChange={(e) => setCreateLastName(e.target.value)}
                placeholder="Familiya *"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createPhone}
                onChange={(e) => setCreatePhone(e.target.value)}
                placeholder="Telefon raqami * (+998...)"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={createTgUsername}
                onChange={(e) => setCreateTgUsername(e.target.value)}
                placeholder="Telegram username (ixtiyoriy)"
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
                onClick={handleCreateStudent}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600"
              >
                Qo'shish
              </button>
            </div>
          </div>
        </div>
      )}

      {isDetailsOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl shadow-2xl overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Student Details</h2>
              <button
                onClick={() => setIsDetailsOpen(false)}
                className="text-3xl text-gray-500"
              >
                &times;
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-700">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Ism</span>
                  <span>
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Telefon</span>
                  <span>{selectedStudent.phoneNumber}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Telegram Username</span>
                  <span>{selectedStudent.tgUsername || "—"}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Status</span>
                  <span
                    className={
                      selectedStudent.isBlocked
                        ? "text-red-600"
                        : "text-green-600"
                    }
                  >
                    {selectedStudent.isBlocked ? "Bloklangan" : "Faol"}
                  </span>
                </div>
                {selectedStudent.isBlocked && (
                  <>
                    <div className="flex justify-between py-3 border-b">
                      <span className="font-medium">Bloklangan sana</span>
                      <span>{formatDate(selectedStudent.blockedAt)}</span>
                    </div>
                    <div className="py-3">
                      <span className="font-medium">Sabab:</span>
                      <p className="mt-2 text-gray-600">
                        {selectedStudent.blockedReason || "—"}
                      </p>
                    </div>
                  </>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b">
                  <span className="font-medium">Ro'yxatdan o'tgan</span>
                  <span>{formatDate(selectedStudent.createdAt)}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="font-medium">Oxirgi yangilanish</span>
                  <span>{formatDate(selectedStudent.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isEditOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">O'quvchini tahrirlash</h2>
            <div className="space-y-4">
              <input
                value={editFirstName}
                onChange={(e) => setEditFirstName(e.target.value)}
                placeholder="Ism"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editLastName}
                onChange={(e) => setEditLastName(e.target.value)}
                placeholder="Familiya"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="Telefon"
                className="w-full px-4 py-3 border rounded-lg"
              />
              <input
                value={editTgUsername}
                onChange={(e) => setEditTgUsername(e.target.value)}
                placeholder="Telegram username"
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
                onClick={handleSaveEdit}
                className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}

      {isBlockOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-red-600">
              O'quvchini bloklash
            </h2>
            <p className="text-gray-600 mb-6">
              <strong>
                {selectedStudent.firstName} {selectedStudent.lastName}
              </strong>{" "}
              ni bloklamoqchimisiz?
            </p>
            <div className="mb-6">
              <label className="block font-medium text-gray-700 mb-2">
                Sabab *
              </label>
              <textarea
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
                placeholder="Bloklash sababini kiriting..."
                rows={4}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setIsBlockOpen(false)}
                className="px-6 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleBlock}
                disabled={!blockReason.trim()}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50"
              >
                Bloklash
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">O'chirishni tasdiqlang</h2>
            <p className="text-gray-600 mb-8">
              "
              <strong>
                {selectedStudent.firstName} {selectedStudent.lastName}
              </strong>
              " ni butunlay o'chirmoqchimisiz?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="px-8 py-3 border rounded-lg hover:bg-gray-100"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleDelete}
                className="px-8 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Ha, o'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
